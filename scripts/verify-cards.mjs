import fs from "node:fs";
import path from "node:path";
import katex from "katex";
import ts from "typescript";

const ROOT = process.cwd();

function loadTsModule(relPath) {
  const fullPath = path.join(ROOT, relPath);
  const source = fs.readFileSync(fullPath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
    fileName: fullPath,
  });
  const mod = { exports: {} };
  const fn = new Function("exports", "require", "module", outputText);
  fn(mod.exports, () => ({}), mod);
  return mod.exports;
}

function checkMathInText(text, label, errors) {
  if (typeof text !== "string") return 0;
  const regex = /(\$\$[\s\S]+?\$\$|\$(?!\$)(?:\\.|[^$\\])+\$)/g;
  let match;
  let count = 0;
  while ((match = regex.exec(text)) !== null) {
    count += 1;
    const token = match[0];
    const displayMode = token.startsWith("$$") && token.endsWith("$$");
    const expr = displayMode ? token.slice(2, -2).trim() : token.slice(1, -1).trim();
    try {
      katex.renderToString(expr, {
        displayMode,
        throwOnError: true,
        strict: false,
      });
    } catch (err) {
      errors.push(`[KaTeX] ${label}: "${expr}" -> ${err.message}`);
    }
  }
  const stripped = text.replace(regex, "");
  if (stripped.includes("$")) {
    errors.push(`[Unmatched $] ${label}: "${stripped}"`);
  }
  return count;
}

const { MECH_THERMO_CARDS } = loadTsModule("src/data/mechThermoCards.ts");
const { WAVE_EM_CARDS } = loadTsModule("src/data/waveEmCards.ts");
const { ATOM_UNITS_CARDS } = loadTsModule("src/data/atomUnitsCards.ts");
const { EXTRA_CARD_VARIANTS } = loadTsModule("src/data/cardVariants.ts");
const { getDiagramForCard, DIAGRAM_CARD_IDS } = loadTsModule("src/data/diagrams.ts");
const { QUESTION_DIAGRAMS } = loadTsModule("src/data/questionDiagrams.ts");
const allCards = [...MECH_THERMO_CARDS, ...WAVE_EM_CARDS, ...ATOM_UNITS_CARDS];

const errors = [];
const seenIds = new Set();
const byUnit = {};
let texCount = 0;
let totalPatterns = 0;

for (const c of allCards) {
  if (seenIds.has(c.id)) errors.push(`[DupID] ${c.id}`);
  seenIds.add(c.id);
  byUnit[c.unit] = (byUnit[c.unit] || 0) + 1;
  totalPatterns += 1;

  if (!Array.isArray(c.choices) || c.choices.length !== 4) {
    errors.push(`[Choices] ${c.id} must have 4 choices`);
  } else {
    const uniq = new Set(c.choices.map((s) => s.trim()));
    if (uniq.size !== 4) {
      errors.push(`[DupChoice] ${c.id} has duplicate choices: ${JSON.stringify(c.choices)}`);
    }
    for (let i = 0; i < 4; i += 1) {
      texCount += checkMathInText(c.choices[i], `${c.id}.choice[${i}]`, errors);
    }
  }
  texCount += checkMathInText(c.prompt, `${c.id}.prompt`, errors);
  texCount += checkMathInText(c.question, `${c.id}.question`, errors);
  texCount += checkMathInText(c.note, `${c.id}.note`, errors);

  const extras = EXTRA_CARD_VARIANTS[c.id];
  if (extras) {
    if (!Array.isArray(extras) || extras.length !== 2) {
      errors.push(`[Variants] ${c.id} must have exactly 2 extra variants`);
    } else {
      const seenV = new Set(["v1"]);
      for (const v of extras) {
        totalPatterns += 1;
        if (seenV.has(v.variantId)) errors.push(`[DupVar] ${c.id}.${v.variantId}`);
        seenV.add(v.variantId);
        if (!Array.isArray(v.choices) || v.choices.length !== 4) {
          errors.push(`[Choices] ${c.id}.${v.variantId} must have 4 choices`);
        } else {
          const uniq = new Set(v.choices.map((s) => s.trim()));
          if (uniq.size !== 4) {
            errors.push(`[DupChoice] ${c.id}.${v.variantId} has duplicate choices`);
          }
          for (let i = 0; i < 4; i += 1) {
            texCount += checkMathInText(v.choices[i], `${c.id}.${v.variantId}.choice[${i}]`, errors);
          }
        }
        texCount += checkMathInText(v.question, `${c.id}.${v.variantId}.question`, errors);
        texCount += checkMathInText(v.note, `${c.id}.${v.variantId}.note`, errors);
      }
    }
  }
}

for (const id of Object.keys(EXTRA_CARD_VARIANTS)) {
  if (!seenIds.has(id)) errors.push(`[OrphanVariant] ${id}`);
}
for (const id of DIAGRAM_CARD_IDS || []) {
  if (!seenIds.has(id)) errors.push(`[OrphanDiagram] ${id}`);
}

const QDIAG_GROUP_FILES = {
  mechThermo: "src/components/question-diagrams/MechThermoQDiagrams.tsx",
  waveOpt: "src/components/question-diagrams/WaveOptQDiagrams.tsx",
  em: "src/components/question-diagrams/EmQDiagrams.tsx",
  atom: "src/components/question-diagrams/AtomQDiagrams.tsx",
};
const qdiagCases = {};
for (const [group, relPath] of Object.entries(QDIAG_GROUP_FILES)) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    qdiagCases[group] = new Set();
    errors.push(`[QDiagMissingFile] ${relPath}`);
    continue;
  }
  const src = fs.readFileSync(fullPath, "utf8");
  if (/<svg\b/i.test(src)) {
    errors.push(`[QDiagNestedSvg] ${relPath} must not contain <svg>`);
  }
  const cases = new Set();
  for (const m of src.matchAll(/case\s+"([^"]+)"\s*:/g)) {
    cases.add(m[1]);
  }
  qdiagCases[group] = cases;
}

const qdiagKeys = Object.keys(QUESTION_DIAGRAMS || {});
const qdiagCoveredBase = new Set();
for (const key of qdiagKeys) {
  const spec = QUESTION_DIAGRAMS[key];
  const parts = key.split(".");
  if (parts.length === 1) {
    if (!seenIds.has(parts[0])) {
      errors.push(`[QDiagOrphanCard] ${key}`);
    } else {
      qdiagCoveredBase.add(parts[0]);
    }
  } else if (parts.length === 2) {
    const [cid, vid] = parts;
    if (!seenIds.has(cid)) {
      errors.push(`[QDiagOrphanCard] ${key}`);
    } else {
      qdiagCoveredBase.add(cid);
      if (vid !== "v1") {
        const extras = EXTRA_CARD_VARIANTS[cid];
        if (!extras || !extras.some((v) => v.variantId === vid)) {
          errors.push(`[QDiagOrphanVariant] ${key}`);
        }
      }
    }
  } else {
    errors.push(`[QDiagBadKey] ${key}`);
  }
  if (!spec || !QDIAG_GROUP_FILES[spec.group]) {
    errors.push(`[QDiagBadGroup] ${key}: ${spec?.group}`);
  } else if (!qdiagCases[spec.group].has(spec.variant)) {
    errors.push(`[QDiagMissingCase] ${key} -> ${spec.group}:"${spec.variant}"`);
  }
}

const expectedUnits = [
  "mech_basic", "mech_adv", "thermo",
  "wave_basic", "wave_opt",
  "em_static", "em_circuit", "em_mag",
  "atom", "units_dim",
];
for (const u of expectedUnits) {
  if (!byUnit[u]) errors.push(`[MissingUnit] ${u} has 0 cards`);
}
if (allCards.length !== 290) {
  errors.push(`[Count] Expected 290 base cards, got ${allCards.length}`);
}

const multiVariantCount = Object.keys(EXTRA_CARD_VARIANTS).length;
if (multiVariantCount !== 30) {
  errors.push(`[Variants] Expected 30 3-pattern cards, got ${multiVariantCount}`);
}

const diagramCount = allCards.filter((c) => Boolean(getDiagramForCard(c.id))).length;
const qdiagCoveredCount = allCards.filter((c) =>
  qdiagCoveredBase.has(c.id)
).length;

console.log(`Total base cards: ${allCards.length}`);
console.log(`3-pattern cards:  ${multiVariantCount} (+${multiVariantCount * 2} extra)`);
console.log(`Total patterns:   ${totalPatterns}`);
console.log(`Diagram cards:    ${diagramCount}`);
console.log(`Q-Diagram entries:${qdiagKeys.length} (covers ${qdiagCoveredCount}/${allCards.length} base cards)`);
console.log(`By unit:          ${JSON.stringify(byUnit)}`);
console.log(`KaTeX checks:     ${texCount} expressions parsed`);

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const e of errors.slice(0, 40)) console.error("  - " + e);
  process.exit(1);
}

console.log("\nALL CHECKS PASSED.");
