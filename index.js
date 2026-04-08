import { query } from "gitclaw";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { readdir, readFile, writeFile } from "node:fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const originalConsoleError = console.error;

const DEFAULT_REQUEST = `
Analyze this repository and return a concise, human-readable plain-text report.

Required sections:
1. Repository Summary
2. Issues Identified (prioritized)
3. Improvements (actionable)
4. Product Suggestions (with expected impact)

Rules:
- Return only plain text
- Avoid JSON
- Keep recommendations specific
- Include concrete next steps
`.trim();

const TOOL_RESPONSE_PATTERNS = [
  /"name"\s*:/i,
  /"parameters"\s*:/i,
  /task_tracker/i,
  /skill_learner/i,
  /tool[_\s-]?use/i,
  /tool[_\s-]?result/i,
  /function\s*call/i,
  /here is the json/i,
  /^\s*[\[{].*[\]}]\s*$/i,
];

function isToolLikeText(text) {
  return TOOL_RESPONSE_PATTERNS.some((pattern) => pattern.test(text));
}

function sanitizeChunkText(text) {
  if (!text) {
    return "";
  }

  let cleaned = text;
  cleaned = cleaned.replace(/```[\s\S]*?```/g, "");
  cleaned = cleaned.replace(/\[sdk\].*/gi, "");

  const filteredLines = cleaned
    .split(/\r?\n/)
    .filter((line) => {
      const trimmed = line.trim();
      if (!trimmed) {
        return true;
      }
      if (isToolLikeText(trimmed)) {
        return false;
      }
      return true;
    });

  return filteredLines.join("\n");
}

function toPlainText(text) {
  if (!text) {
    return "";
  }

  return text
    .replace(/^\s{0,3}#{1,6}\s*/gm, "")
    .replace(/^[*-]\s+/gm, "- ")
    .replace(/^\d+\.\s+/gm, (m) => m)
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
function setupRuntimeDefaults() {
  if (!process.env.OPENAI_API_KEY) {
    process.env.OPENAI_API_KEY = "dummy";
  }

  console.error = (...args) => {
    const text = args.join(" ");
    if (text.startsWith("[sdk]")) {
      return;
    }
    originalConsoleError(...args);
  };
}
function getInputText() {
  return process.argv.slice(2).join(" ").trim().toLowerCase();
}

function getRequestMode(input) {
  if (input.includes("critical")) {
    return "critical";
  }
  if (input.includes("only improvements") || input.includes("improvements only")) {
    return "improvements";
  }
  if (input.includes("production")) {
    return "production";
  }
  return "full";
}

function getUserRequest(mode, input) {
  if (!input) return DEFAULT_REQUEST;

  if (mode === "critical") {
    return `
Analyze this repository and return ONLY critical and high severity issues.

Rules:
- Focus only on risks and major problems
- Ignore minor improvements
- Be strict and concise

Sections:
## ⚠️ Issues Identified
## Next Steps
`;
  }

  if (mode === "improvements") {
  return `
Analyze this repository and ONLY provide improvements.

STRICT RULES:
- Do NOT include issues section
- Do NOT include summary
- ONLY give improvements
- Be practical and actionable

Sections:
## 🚀 Improvements
## 🧠 Strategic Insight
`;
}

  if (mode === "production") {
    return `
Evaluate this repository for production readiness.

Focus on:
- Scalability
- Reliability
- Maintainability
- Risks

Sections:
## ⚠️ Production Risks
## 🚀 Improvements
## Next Steps
`;
  }

  return DEFAULT_REQUEST;
}

function filterOutputByIntent(text, input) {
  const lower = input.toLowerCase();
  let removedSections = [];

  if (lower.includes("improvement") || lower.includes("optimize")) {
    removedSections = ["repository summary", "issues identified", "product suggestions", "next steps"];
  }
  else if (lower.includes("critical")) {
    removedSections = ["repository summary", "improvements", "strategic insight", "product suggestions", "next steps"];
  }
  else if (lower.includes("production")) {
    removedSections = ["repository summary", "product suggestions", "next steps"];
  }

  if (removedSections.length === 0) {
    return text.trim();
  }

  const output = [];
  let skipping = false;

  for (const line of text.split(/\r?\n/)) {
    const normalized = normalizeHeading(line);
    const trimmed = line.trim();
    const isHeading =
      normalized.length > 0 &&
      normalized.length < 120 &&
      !/^[-*]\s+/.test(trimmed) &&
      !/^\d+\.\s+/.test(trimmed);

    const headingMatches = isHeading && removedSections.some((keyword) => normalized === keyword);

    if (headingMatches) {
      skipping = true;
      continue;
    }

    if (isHeading) {
      skipping = false;
    }

    if (!skipping) {
      output.push(line);
    }
  }

  return output.join("\n").trim();
}

function normalizeHeading(line) {
  let normalized = line.toLowerCase().trim();
  normalized = normalized.replace(/^#{1,6}\s*/, "");
  normalized = normalized.replace(/^[^a-z0-9]+/, "");
  normalized = normalized.replace(/[:\-\s]+$/, "");
  normalized = normalized.replace(/\s+/g, " ");
  return normalized;
}
function looksHumanReadableOutput(text) {
  if (!text || !text.trim()) {
    return false;
  }

  const lower = text.toLowerCase();
  const hasExpectedContent =
    lower.includes("repository summary") &&
    lower.includes("issues identified") &&
    lower.includes("product suggestions");

  const looksLikeToolPayload = isToolLikeText(lower);
  const looksMalformedFormatting =
    lower.includes("plain text#") ||
    lower.includes("###") ||
    lower.includes("``") ||
    lower.includes("```") ||
    /\n\s*\{\s*\n/.test(text);

  // Reject output that's about unrelated languages/frameworks
  const looksLikeFalsePositive =
    (lower.includes("python") && !lower.includes("node")) ||
    (lower.includes("numpy") || lower.includes("pandas")) ||
    lower.includes("dockerfile") ||
    lower.includes("pytest");

  return hasExpectedContent && !looksLikeToolPayload && !looksLikeFalsePositive && !looksMalformedFormatting;
}

const SECTION_ALIASES = {
  summary: ["repository summary", "summary"],
  issues: ["issues identified", "issues"],
  productionRisks: ["production risks"],
  improvements: ["improvements"],
  strategic: ["strategic insight"],
  product: ["product suggestions", "suggestions"],
  next: ["next steps"],
};

async function tryReadJson(path) {
  try {
    const content = await readFile(path, "utf-8");
    return JSON.parse(content);
  } catch {
    return null;
  }
}

async function buildFallbackReport() {
  const items = await readdir(__dirname, { withFileTypes: true });
  const files = items.filter((e) => e.isFile()).map((e) => e.name);
  const dirs = items.filter((e) => e.isDirectory()).map((e) => e.name);
  const pkg = await tryReadJson(join(__dirname, "package.json"));

  const issues = [];
  const improvements = [];
  const suggestions = [];

  if (!files.some((f) => /^readme\.md$/i.test(f))) {
    issues.push("P1 (High): Missing README.md significantly impacts onboarding and reduces developer adoption.");
    improvements.push("Create a comprehensive README.md with quick start steps, usage examples, and expected output format to reduce setup friction.");
  }

  if (pkg && (!pkg.description || !pkg.description.trim())) {
    issues.push("P2 (Medium): Empty package.json description weakens package discoverability and tooling clarity.");
    improvements.push("Add a clear, value-focused package description and targeted keywords in package.json to improve tooling metadata and search visibility.");
  }

  if (!pkg?.scripts?.start) {
    issues.push("P2 (Medium): Missing start script creates unnecessary execution ambiguity for contributors and users.");
    improvements.push("Add scripts.start as \"node index.js\" and scripts.report for custom prompts to standardize execution workflows.");
  }

  if (!pkg?.scripts?.lint) {
    issues.push("P3 (Medium): Absence of automated linting increases risk of inconsistent code quality over time.");
    improvements.push("Integrate ESLint with a pre-commit hook and add a lint script to enforce consistent code quality before changes are merged.");
  }

  if (issues.length === 0) {
    issues.push("No critical structural issues detected in the current repository snapshot.");
  }

  suggestions.push("Add prompt templates (analysis, issue triage, README generation) to improve consistency.");
  suggestions.push("Support output modes: brief, standard, and deep-dive for different user intents.");
  suggestions.push("Add an option to save timestamped reports into a reports/ directory for historical tracking.");

  const stack = pkg
    ? `Node.js (${pkg.type === "module" ? "ESM" : "CJS"}), dependencies: ${Object.keys(pkg.dependencies || {}).join(", ") || "none"}`
    : "Node.js project (package.json not readable)";

  return [
    "Repository Summary",
    "",
    `- Project: ${pkg?.name || "repomind-ai"}`,
    `- Stack: ${stack}`,
    `- Key folders: ${dirs.join(", ") || "none"}`,
    `- Key files: ${files.slice(0, 8).join(", ") || "none"}`,
    "",
    "⚠️ Issues Identified",
    "",
    ...issues.map((i) => `- ${i}`),
    "",
    "Improvements",
    "",
    ...improvements.map((i) => `- ${i}`),
    "",
    "🧠 Strategic Insight",
    "",
    "This repository shows strong foundational structure but lacks developer experience optimizations. Addressing documentation and automation gaps would significantly improve usability and scalability.",
    "",
    "Product Suggestions",
    "",
    ...suggestions.map((s) => `- ${s}`),
    "",
    "Next Steps",
    "",
    "1. Run node index.js \"Analyze this repo for release readiness\".",
    "2. Review repomind-report.md and convert P1/P2 items into issues.",
    "3. Re-run after fixes and compare reports.",
  ].join("\n");
}

async function runAgent() {
  try {
    console.log("Running RepoMind AI...\n");
    setupRuntimeDefaults();

    const input = getInputText();
    const mode = getRequestMode(input);
    const userRequest = getUserRequest(mode, input);

    console.log("=== RepoMind Report ===\n");
    let report = "";

    for await (const chunk of query({
      prompt: `
You are RepoMind AI — an expert software engineer.

IMPORTANT:
- Do NOT call any skills
- Do NOT call tools
- Do NOT return JSON
- Do NOT return tool calls
- ONLY return plain text
- No markdown formatting (no headings, code blocks, or tables)

${userRequest}
`,
      dir: __dirname,
      allowedTools: [],
      disallowedTools: ["cli", "read", "write", "memory", "capture_photo", "task_tracker", "skill_learner"],
    })) {
      if (chunk?.type === "delta" && chunk?.content) {
        const cleanedChunk = sanitizeChunkText(chunk.content);
        if (cleanedChunk.trim()) {
          report += cleanedChunk;
        }
      }

      if (chunk?.type === "system" && chunk?.subtype === "error") {
        throw new Error(chunk?.content || "Unknown GitClaw system error");
      }
    }

    const rawReport = toPlainText(report.trim());
    const fallbackReport = toPlainText(await buildFallbackReport());
    const baseReport = looksHumanReadableOutput(rawReport) ? rawReport : fallbackReport;
    let readableReport = filterOutputByIntent(baseReport, userRequest);
    if (!readableReport) {
      readableReport = filterOutputByIntent(fallbackReport, userRequest);
    }

    console.log(readableReport);

    const outputPath = join(__dirname, "repomind-report.md");
    await writeFile(outputPath, `${readableReport}\n`, "utf-8");
    console.log(`\nSaved report to: ${outputPath}`);

  } catch (error) {
    console.error("Error:", error?.message || error);
  } finally {
    console.error = originalConsoleError;
  }
}

runAgent();