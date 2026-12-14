#!/usr/bin/env node
// Validates the marketplace. `--write` regenerates agents/*.toml from agents/*.md, and each
// user-invoked skill's agents/openai.yaml from its SKILL.md frontmatter.
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), process.env.CHECK_ROOT ?? "..");
const WRITE = process.argv.includes("--write");

const ROSTER = {
  astack: [
    "work", "grill", "wayfinder", "prototype", "arena", "review", "interrogate", "council", "pr",
    "babysit", "full-send", "takeover", "how", "why", "research", "retro", "setup",
    "rephrase-last-message", "handoff", "ask", "reframe", "sharpen", "principles", "tdd", "domain-modeling", "writing", "visualize",
  ],
  "astack-web": ["web-ui", "web-review", "effect-backend"],
};
const MODEL_INVOKED_LIMIT = 300;
const SIZE_LIMITS = { work: 6000, default: 8000 };
const LEAK_BANNED = [/celevu/i, /\bCV2-/, /customfield_/];
const STYLE_BANNED = [/—/];
const VENDORED = /^plugins\/astack\/skills\/visualize\/(?:assets|references|scripts)\/|^plugins\/astack\/skills\/visualize\/(?:LICENSE\.diagram-design|THIRD_PARTY_LICENSES\.diagram-design\.md)$/;
const ROOT_DOCS = ["README.md", "PROVENANCE.md", "NOTICE.md"];

const errors = [];
const fail = (where, message) => errors.push(`${relative(ROOT, where) || "."}: ${message}`);
const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function frontmatter(path) {
  const match = readFileSync(path, "utf8").match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return null;
  return Object.fromEntries(
    match[1].split("\n").flatMap((line) => {
      const pair = line.match(/^([\w-]+):\s*(.*)$/);
      return pair ? [[pair[1], pair[2].replace(/^"|"$/g, "")]] : [];
    }),
  );
}

function checkManifests() {
  const claudeMarket = readJson(join(ROOT, ".claude-plugin/marketplace.json"));
  const codexMarket = readJson(join(ROOT, ".agents/plugins/marketplace.json"));
  const codexPlugins = new Map(codexMarket.plugins.map((plugin) => [plugin.name, plugin]));

  for (const entry of claudeMarket.plugins) {
    const dir = join(ROOT, entry.source);
    const claude = readJson(join(dir, ".claude-plugin/plugin.json"));
    const codex = readJson(join(dir, ".codex-plugin/plugin.json"));
    if (claude.name !== entry.name) fail(dir, `Claude manifest name ${claude.name} != ${entry.name}`);
    if (codex.name !== entry.name) fail(dir, `Codex manifest name ${codex.name} != ${entry.name}`);
    if (new Set([claude.version, codex.version, entry.version]).size !== 1) {
      fail(dir, `versions differ: claude ${claude.version}, codex ${codex.version}, marketplace ${entry.version}`);
    }
    const codexEntry = codexPlugins.get(entry.name);
    if (!codexEntry) fail(dir, "missing from .agents/plugins/marketplace.json");
    else if (resolve(ROOT, codexEntry.source.path) !== resolve(dir)) fail(dir, "marketplaces disagree on the plugin path");
  }
  return claudeMarket.plugins.map((entry) => ({ name: entry.name, dir: join(ROOT, entry.source) }));
}

function checkSkill(plugin, skillDir) {
  const name = skillDir.split("/").pop();
  const file = join(skillDir, "SKILL.md");
  if (!existsSync(file)) return fail(skillDir, "no SKILL.md");

  const meta = frontmatter(file);
  if (!meta) return fail(file, "no frontmatter");
  if (meta.name !== name) fail(file, `name ${meta.name} != directory ${name}`);
  if (!meta.description) fail(file, "no description");

  // Entry points set disable-model-invocation. Codex reads the same policy from agents/openai.yaml.
  const userInvoked = meta["disable-model-invocation"] === "true";
  if (!userInvoked && meta.description?.length > MODEL_INVOKED_LIMIT) {
    fail(file, `description is ${meta.description.length} chars, limit ${MODEL_INVOKED_LIMIT}`);
  }
  const yaml = join(skillDir, "agents/openai.yaml");
  if (userInvoked) {
    const expected = openaiYaml(name, meta.description ?? "");
    if (WRITE) {
      mkdirSync(dirname(yaml), { recursive: true });
      writeFileSync(yaml, expected);
    } else if (!existsSync(yaml) || readFileSync(yaml, "utf8") !== expected) fail(yaml, "out of date, run --write");
  } else if (existsSync(yaml)) fail(yaml, "only skills with disable-model-invocation: true have an openai.yaml");

  const limit = SIZE_LIMITS[name] ?? SIZE_LIMITS.default;
  const size = statSync(file).size;
  if (size > limit) fail(file, `${size} bytes, limit ${limit}`);

}

function openaiYaml(name, description) {
  const title = name.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");
  const short = description.split(/\.(?:\s|$)/)[0];
  return `interface:\n  display_name: ${JSON.stringify(title)}\n  short_description: ${JSON.stringify(short)}\npolicy:\n  allow_implicit_invocation: false\n`;
}

function checkReferences(file, skillDir) {
  const text = readFileSync(file, "utf8");
  for (const [, ref] of text.matchAll(/(?<![\w/.])((?:\.\.\/|references\/)[^\s`)"']*\.md|assets\/[a-zA-Z0-9_/-]+\.html\b)/g)) {
    if (ref.includes("<")) continue;
    const base = skillDir && !ref.startsWith("../") ? skillDir : dirname(file);
    if (!existsSync(resolve(base, ref))) fail(file, `broken reference ${ref}`);
  }
}

function agentToml(markdown) {
  const match = markdown.match(/^---\n([\s\S]*?)\n---\n\n([\s\S]*)$/);
  const meta = Object.fromEntries(match[1].split("\n").map((line) => line.match(/^(\w+):\s*(.*)$/).slice(1)));
  return `name = ${JSON.stringify(meta.name)}\ndescription = ${JSON.stringify(meta.description)}\ndeveloper_instructions = '''\n${match[2]}'''\n`;
}

function checkAgents(dir) {
  const agentsDir = join(dir, "agents");
  const names = existsSync(agentsDir) ? readdirSync(agentsDir).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3)).sort() : [];
  const manifest = readJson(join(dir, ".claude-plugin/plugin.json")).agents ?? [];
  if (manifest.map((path) => path.replace(/^\.\/agents\/|\.md$/g, "")).sort().join() !== names.join()) {
    fail(dir, "plugin.json agents do not match the agents directory");
  }
  for (const name of names) {
    const markdown = readFileSync(join(agentsDir, `${name}.md`), "utf8");
    const tools = markdown.match(/^tools:\s*(.*)$/m)?.[1];
    if (!tools || /\b(Write|Edit)\b/.test(tools)) fail(join(agentsDir, `${name}.md`), "reviewer needs a tools line without Write or Edit");
    const expected = agentToml(markdown);
    const toml = join(agentsDir, `${name}.toml`);
    if (WRITE) writeFileSync(toml, expected);
    else if (!existsSync(toml) || readFileSync(toml, "utf8") !== expected) fail(toml, "out of date, run --write");
  }
}

function checkPlugin({ name, dir }) {
  for (const skill of ROSTER[name] ?? []) {
    if (!existsSync(join(dir, "skills", skill))) fail(dir, `roster skill ${skill} is missing`);
  }
  const skillsDir = join(dir, "skills");
  const skillDirs = existsSync(skillsDir)
    ? readdirSync(skillsDir).map((entry) => join(skillsDir, entry)).filter((path) => statSync(path).isDirectory())
    : [];
  for (const skillDir of skillDirs) checkSkill(name, skillDir);

  for (const file of walk(dir)) {
    const text = readFileSync(file, "utf8");
    const rel = relative(ROOT, file);
    const patterns = VENDORED.test(rel) ? LEAK_BANNED : [...STYLE_BANNED, ...LEAK_BANNED];
    for (const pattern of patterns) if (pattern.test(text)) fail(file, `banned text ${pattern}`);
    if (file.endsWith(".md")) {
      checkReferences(file, skillDirs.find((skillDir) => file.startsWith(`${skillDir}/`)));
    }
  }

  checkAgents(dir);
  checkRoles(dir);
}

// The setup sheet example must name exactly the roles in the dispatch table.
function checkRoles(dir) {
  const dispatch = join(dir, "references", "dispatch.md");
  const setup = join(dir, "skills", "setup", "SKILL.md");
  if (!existsSync(dispatch) || !existsSync(setup)) return;
  const table = [...readFileSync(dispatch, "utf8").matchAll(/^\| `([^`]+)`/gm)].map((m) => m[1]);
  const sheet = readFileSync(setup, "utf8").match(/```markdown\n(# astack models[\s\S]*?)```/)?.[1] ?? "";
  const keys = sheet.split("\n").filter((line) => line && !line.startsWith("#")).map((line) => line.split(":")[0]);
  if (table.join("|") !== keys.join("|")) fail(setup, `sheet example roles [${keys}] differ from dispatch table [${table}]`);
}

for (const plugin of checkManifests()) checkPlugin(plugin);
for (const doc of ROOT_DOCS) {
  const file = join(ROOT, doc);
  const text = readFileSync(file, "utf8");
  for (const pattern of [...STYLE_BANNED, ...LEAK_BANNED]) if (pattern.test(text)) fail(file, `banned text ${pattern}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("check passed");
