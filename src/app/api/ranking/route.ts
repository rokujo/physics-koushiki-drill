import { NextRequest, NextResponse } from "next/server";
import {
  getLeaderboard,
  isPeriod,
  submitScore,
  validateSubmission,
} from "@/lib/ranking";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawPeriod = searchParams.get("period");
  const period = isPeriod(rawPeriod) ? rawPeriod : "week";

  try {
    const data = await getLeaderboard(period, 20);
    return NextResponse.json(data, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("[GET /api/ranking]", err);
    return NextResponse.json(
      { error: "ランキングを読み込めませんでした。" },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "リクエスト形式が不正です。" },
      { status: 400 }
    );
  }

  const parsed = validateSubmission(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown";

  try {
    const result = await submitScore(parsed.name, parsed.totalMs, ip);
    return NextResponse.json(result, {
      status: 201,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    const status = (err as { status?: number })?.status;
    if (status === 429) {
      return NextResponse.json(
        { error: (err as Error).message },
        { status: 429 }
      );
    }
    console.error("[POST /api/ranking]", err);
    return NextResponse.json(
      { error: "記録の登録に失敗しました。しばらくしてからお試しください。" },
      { status: 503 }
    );
  }
}
