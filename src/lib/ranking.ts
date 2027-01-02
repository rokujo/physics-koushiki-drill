import { Redis } from "@upstash/redis";
import crypto from "node:crypto";

export type RankingPeriod = "week" | "all";

export interface RankingEntry {
  id: string;
  rank: number;
  name: string;
  totalMs: number;
  createdAt: string;
}

export interface LeaderboardResponse {
  period: RankingPeriod;
  weekKey: string;
  weekLabel: string;
  totalPlayers: number;
  entries: RankingEntry[];
}

export interface SubmitScoreResponse {
  entry: RankingEntry;
  weekKey: string;
  weekLabel: string;
  weekRank: number | null;
  allRank: number | null;
  weekTotal: number;
  allTotal: number;
}

const META_HASH_KEY = "pk:meta";
const MAX_STORED_PER_BOARD = 200;
const WEEK_TTL_SECONDS = 21 * 24 * 60 * 60; // 3週間保持
const MIN_TOTAL_MS = 3000; // 10問合計 3.0秒未満は弾く
const MAX_TOTAL_MS = 300000; // 10問合計 5分超は弾く
const MAX_NAME_LEN = 10;
const RATE_LIMIT_WINDOW_SEC = 60;
const RATE_LIMIT_MAX_PER_WINDOW = 6;

const NG_WORDS = [
  "死ね",
  "しね",
  "殺す",
  "ころす",
  "バカ",
  "ばか",
  "アホ",
  "あほ",
  "クソ",
  "くそ",
  "ゴミ",
  "ごみ",
  "カス",
  "かす",
  "チンコ",
  "ちんこ",
  "マンコ",
  "まんこ",
  "セックス",
  "せっくす",
  "fuck",
  "shit",
  "bitch",
  "nigger",
  "http://",
  "https://",
  "www.",
];

let cachedRedis: Redis | null = null;

function getRedis(): Redis {
  if (cachedRedis) return cachedRedis;
  const url =
    process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (!url || !token) {
    throw new Error("Upstash Redis environment variables are not configured");
  }
  cachedRedis = new Redis({ url, token });
  return cachedRedis;
}

export function isPeriod(value: unknown): value is RankingPeriod {
  return value === "week" || value === "all";
}

/**
 * JST (UTC+9) 基準の ISO 週キー（例: "2026-W53"）と表示用範囲ラベル（例: "12/28〜1/3"）を返す。
 */
export function getJstWeekInfo(now: Date = new Date()): {
  weekKey: string;
  weekLabel: string;
} {
  const jstMs = now.getTime() + 9 * 60 * 60 * 1000;
  const jst = new Date(jstMs);
  const year = jst.getUTCFullYear();
  const month = jst.getUTCMonth();
  const date = jst.getUTCDate();
  const day = jst.getUTCDay();
  const isoDay = day === 0 ? 7 : day;

  const monday = new Date(Date.UTC(year, month, date - isoDay + 1));
  const sunday = new Date(Date.UTC(year, month, date - isoDay + 7));
  const thursday = new Date(Date.UTC(year, month, date - isoDay + 4));

  const isoYear = thursday.getUTCFullYear();
  const jan4 = new Date(Date.UTC(isoYear, 0, 4));
  const jan4IsoDay = jan4.getUTCDay() === 0 ? 7 : jan4.getUTCDay();
  const week1Monday = new Date(Date.UTC(isoYear, 0, 4 - jan4IsoDay + 1));
  const weekNum =
    Math.floor((monday.getTime() - week1Monday.getTime()) / (7 * 86400000)) + 1;

  const weekKey = `${isoYear}-W${String(weekNum).padStart(2, "0")}`;
  const weekLabel = `${monday.getUTCMonth() + 1}/${monday.getUTCDate()}〜${
    sunday.getUTCMonth() + 1
  }/${sunday.getUTCDate()}`;
  return { weekKey, weekLabel };
}

function boardKey(period: RankingPeriod, weekKey: string): string {
  return period === "week" ? `pk:lb:week:${weekKey}` : "pk:lb:all";
}

export function sanitizeName(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const chars = Array.from(cleaned);
  if (chars.length < 1 || chars.length > MAX_NAME_LEN) return null;
  const lower = cleaned.toLowerCase();
  if (NG_WORDS.some((w) => lower.includes(w.toLowerCase()))) return null;
  if (/\.(com|net|jp|org|io|gg|ly)\b/i.test(lower)) return null;
  return cleaned;
}

export function validateSubmission(input: unknown):
  | { ok: true; name: string; totalMs: number }
  | { ok: false; error: string } {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "リクエスト形式が不正です。" };
  }
  const obj = input as Record<string, unknown>;
  const name = sanitizeName(obj.name);
  if (!name) {
    return {
      ok: false,
      error: "ニックネームは1〜10文字で入力してください（不適切な語句・URL不可）。",
    };
  }
  const rawMs = obj.totalMs;
  if (typeof rawMs !== "number" || !Number.isFinite(rawMs)) {
    return { ok: false, error: "タイムが不正です。" };
  }
  const totalMs = Math.round(rawMs);
  if (totalMs < MIN_TOTAL_MS) {
    return {
      ok: false,
      error: "タイムが短すぎるため登録できませんでした。",
    };
  }
  if (totalMs > MAX_TOTAL_MS) {
    return {
      ok: false,
      error: "タイムが長すぎるため登録できませんでした（5分以内）。",
    };
  }
  return { ok: true, name, totalMs };
}

interface StoredMeta {
  name: string;
  totalMs: number;
  createdAt: string;
}

function parseMeta(raw: unknown): StoredMeta | null {
  if (!raw) return null;
  if (typeof raw === "object") {
    const o = raw as Record<string, unknown>;
    if (
      typeof o.name === "string" &&
      typeof o.totalMs === "number" &&
      typeof o.createdAt === "string"
    ) {
      return { name: o.name, totalMs: o.totalMs, createdAt: o.createdAt };
    }
    return null;
  }
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw) as unknown;
      return parseMeta(parsed);
    } catch {
      return null;
    }
  }
  return null;
}

export async function getLeaderboard(
  period: RankingPeriod,
  limit = 20
): Promise<LeaderboardResponse> {
  const redis = getRedis();
  const { weekKey, weekLabel } = getJstWeekInfo();
  const key = boardKey(period, weekKey);

  const [rawRange, totalPlayers] = await Promise.all([
    redis.zrange(key, 0, Math.max(0, limit - 1), { withScores: true }),
    redis.zcard(key),
  ]);

  const pairs: Array<{ id: string; score: number }> = [];
  if (Array.isArray(rawRange)) {
    for (let i = 0; i < rawRange.length; i += 2) {
      const member = rawRange[i];
      const score = Number(rawRange[i + 1]);
      if (member !== undefined && Number.isFinite(score)) {
        pairs.push({ id: String(member), score });
      }
    }
  }

  if (pairs.length === 0) {
    return { period, weekKey, weekLabel, totalPlayers: 0, entries: [] };
  }

  const ids = pairs.map((p) => p.id);
  const metaMap = await redis.hmget<Record<string, unknown>>(
    META_HASH_KEY,
    ...ids
  );

  const entries: RankingEntry[] = pairs.map((p, idx) => {
    const meta = parseMeta(metaMap?.[p.id]);
    return {
      id: p.id,
      rank: idx + 1,
      name: meta?.name ?? "名無し",
      totalMs: meta?.totalMs ?? p.score,
      createdAt: meta?.createdAt ?? new Date().toISOString(),
    };
  });

  return {
    period,
    weekKey,
    weekLabel,
    totalPlayers: Number(totalPlayers ?? entries.length),
    entries,
  };
}

export async function submitScore(
  name: string,
  totalMs: number,
  ipAddress: string
): Promise<SubmitScoreResponse> {
  const redis = getRedis();

  const ipHash = crypto
    .createHash("sha256")
    .update(ipAddress || "unknown")
    .digest("hex")
    .slice(0, 16);
  const rlKey = `pk:rl:${ipHash}`;
  const count = await redis.incr(rlKey);
  if (count === 1) {
    await redis.expire(rlKey, RATE_LIMIT_WINDOW_SEC);
  }
  if (count > RATE_LIMIT_MAX_PER_WINDOW) {
    const err = new Error("少し時間をおいてから再試行してください。");
    (err as Error & { status?: number }).status = 429;
    throw err;
  }

  const { weekKey, weekLabel } = getJstWeekInfo();
  const id = crypto.randomBytes(6).toString("hex");
  const createdAt = new Date().toISOString();
  const meta: StoredMeta = { name, totalMs, createdAt };

  const allKey = boardKey("all", weekKey);
  const weekBoardKey = boardKey("week", weekKey);

  await redis.hset(META_HASH_KEY, { [id]: JSON.stringify(meta) });
  await Promise.all([
    redis.zadd(allKey, { score: totalMs, member: id }),
    redis.zadd(weekBoardKey, { score: totalMs, member: id }),
  ]);
  await Promise.all([
    redis.zremrangebyrank(allKey, MAX_STORED_PER_BOARD, -1),
    redis.zremrangebyrank(weekBoardKey, MAX_STORED_PER_BOARD, -1),
    redis.expire(weekBoardKey, WEEK_TTL_SECONDS),
  ]);

  const [weekRankRaw, allRankRaw, weekTotalRaw, allTotalRaw] =
    await Promise.all([
      redis.zrank(weekBoardKey, id),
      redis.zrank(allKey, id),
      redis.zcard(weekBoardKey),
      redis.zcard(allKey),
    ]);

  const weekRank = typeof weekRankRaw === "number" ? weekRankRaw + 1 : null;
  const allRank = typeof allRankRaw === "number" ? allRankRaw + 1 : null;

  return {
    entry: {
      id,
      rank: weekRank ?? allRank ?? 1,
      name,
      totalMs,
      createdAt,
    },
    weekKey,
    weekLabel,
    weekRank,
    allRank,
    weekTotal: Number(weekTotalRaw ?? 0),
    allTotal: Number(allTotalRaw ?? 0),
  };
}
