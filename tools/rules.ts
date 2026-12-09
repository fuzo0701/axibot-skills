import { createHash } from "node:crypto";
import { type Dirent, lstat, readdir, readFile } from "node:fs/promises";
import { join, posix } from "node:path";

export const SKILLS_DIR = "skills";
export const SKILL_FILE = "SKILL.md";
export const META_FILE = "skill.json";
export const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;

export const LIMITS = {
  nameChars: 64,
  descriptionChars: 1024,
  files: 100,
  bytes: 5 * 1024 * 1024,
  skillFileBytes: 256 * 1024,
  depth: 8,
  pathChars: 240,
  tags: 8,
  tagChars: 32,
} as const;

export const CATEGORIES = ["writing", "coding", "data", "files", "research", "productivity", "other"] as const;

export const LICENSES = [
  "MIT",
  "Apache-2.0",
  "BSD-2-Clause",
  "BSD-3-Clause",
  "ISC",
  "0BSD",
  "MPL-2.0",
  "Unlicense",
  "Zlib",
  "BSL-1.0",
  "LGPL-2.1-only",
  "LGPL-3.0-only",
  "GPL-2.0-only",
  "GPL-3.0-only",
  "AGPL-3.0-only",
] as const;

export const SCRIPT_EXTENSIONS = [
  ".sh",
  ".bash",
  ".zsh",
  ".ps1",
  ".psm1",
  ".bat",
  ".cmd",
  ".py",
  ".js",
  ".mjs",
  ".cjs",
  ".ts",
  ".rb",
  ".pl",
  ".php",
  ".exe",
  ".dll",
] as const;

const BLOCKED_NAMES = [/^\.env(\..*)?$/iu, /^id_(rsa|dsa|ecdsa|ed25519)(\.pub)?$/iu, /^\.npmrc$/iu, /^\.netrc$/iu];
const BLOCKED_EXTENSIONS = [".pem", ".key", ".p12", ".pfx", ".jks", ".keystore", ".asc", ".gpg", ".kdbx"];
const ARCHIVE_EXTENSIONS = [".zip", ".tar", ".gz", ".tgz", ".bz2", ".xz", ".7z", ".rar", ".jar", ".war", ".apk"];

const SECRET_PATTERNS: readonly (readonly [string, RegExp])[] = [
  ["private key block", /-----BEGIN [A-Z ]*PRIVATE KEY-----/u],
  ["AWS access key", /\b(AKIA|ASIA)[0-9A-Z]{16}\b/u],
  ["GitHub token", /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36,}\b/u],
  ["GitHub fine-grained token", /\bgithub_pat_[A-Za-z0-9_]{60,}\b/u],
  ["Anthropic key", /\bsk-ant-[A-Za-z0-9_-]{20,}/u],
  ["OpenAI key", /\bsk-(proj-)?[A-Za-z0-9_-]{32,}/u],
  ["Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/u],
  ["Slack token", /\bxox[abprs]-[A-Za-z0-9-]{10,}/u],
  ["Stripe key", /\b(sk|rk)_live_[A-Za-z0-9]{20,}/u],
  ["JSON web token", /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/u],
];

export interface SkillFile {
  readonly path: string;
  readonly size: number;
  readonly sha256: string;
}

export interface SkillMeta {
  readonly version: number;
  readonly license: string;
  readonly author: string;
  readonly tags: readonly string[];
  readonly category: string;
}

export interface CheckedSkill {
  readonly name: string;
  readonly description: string;
  readonly meta: SkillMeta;
  readonly files: readonly SkillFile[];
  readonly treeSha256: string;
  readonly hasScripts: boolean;
}

export type SkillCheck =
  | { readonly ok: true; readonly skill: CheckedSkill }
  | { readonly ok: false; readonly problems: readonly string[] };

export const sha256 = (data: Buffer | string): string => createHash("sha256").update(data).digest("hex");

export const treeSha256 = (files: readonly SkillFile[]): string =>
  sha256(
    [...files]
      .sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))
      .map((entry) => `${entry.sha256}  ${entry.path}\n`)
      .join(""),
  );

const extensionOf = (path: string): string => {
  const base = posix.basename(path).toLowerCase();
  const dot = base.lastIndexOf(".");
  return dot <= 0 ? "" : base.slice(dot);
};

export const isScript = (path: string, head: Buffer): boolean =>
  (SCRIPT_EXTENSIONS as readonly string[]).includes(extensionOf(path)) || head.subarray(0, 2).toString("latin1") === "#!";

export function parseFrontMatter(text: string): { name: string; description: string } | string {
  const lines = text.replace(/^\uFEFF/u, "").split(/\r?\n/u);
  if (lines[0]?.trim() !== "---") return `${SKILL_FILE} must start with a front matter between two --- lines`;
  const end = lines.findIndex((line, index) => index > 0 && line.trim() === "---");
  if (end < 0) return `${SKILL_FILE} front matter has no closing --- line`;
  const fields = new Map<string, string>();
  for (const line of lines.slice(1, end)) {
    const match = /^([A-Za-z_][\w-]*):\s*(.*)$/u.exec(line);
    if (match === null) continue;
    const raw = (match[2] ?? "").trim();
    const value =
      raw.startsWith('"') && raw.endsWith('"') && raw.length >= 2
        ? raw.slice(1, -1).replaceAll('\\"', '"')
        : raw.startsWith("'") && raw.endsWith("'") && raw.length >= 2
          ? raw.slice(1, -1).replaceAll("''", "'")
          : raw;
    fields.set(match[1] ?? "", value);
  }
  const name = fields.get("name") ?? "";
  const description = (fields.get("description") ?? "").replace(/\s+/gu, " ").trim();
  if (name.length > LIMITS.nameChars || !SKILL_NAME.test(name)) {
    return "front matter name must be 1 to 64 lowercase letters, digits and single hyphens";
  }
  if (description === "" || description.length > LIMITS.descriptionChars) {
    return "front matter description must be one line of 1 to 1024 characters";
  }
  return { name, description };
}

function checkMeta(value: unknown, problems: string[]): SkillMeta | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    problems.push(`${META_FILE} must be a JSON object`);
    return null;
  }
  const record = value as Record<string, unknown>;
  const allowed = new Set(["version", "license", "author", "tags", "category"]);
  for (const key of Object.keys(record)) if (!allowed.has(key)) problems.push(`${META_FILE} has an unknown field "${key}"`);
  const { version, license, author, tags, category } = record;
  if (typeof version !== "number" || !Number.isSafeInteger(version) || version < 1) {
    problems.push(`${META_FILE} version must be an integer of 1 or more`);
  }
  if (typeof license !== "string" || !(LICENSES as readonly string[]).includes(license)) {
    problems.push(`${META_FILE} license must be one of: ${LICENSES.join(", ")}`);
  }
  if (typeof author !== "string" || author.trim() === "" || author.length > 100) {
    problems.push(`${META_FILE} author must be a name of 1 to 100 characters`);
  }
  const tagsOk =
    Array.isArray(tags) &&
    tags.length <= LIMITS.tags &&
    tags.every((tag) => typeof tag === "string" && tag.length <= LIMITS.tagChars && SKILL_NAME.test(tag));
  if (!tagsOk) problems.push(`${META_FILE} tags must be up to ${LIMITS.tags} lowercase words with hyphens`);
  if (typeof category !== "string" || !(CATEGORIES as readonly string[]).includes(category)) {
    problems.push(`${META_FILE} category must be one of: ${CATEGORIES.join(", ")}`);
  }
  if (problems.length > 0) return null;
  return {
    version: version as number,
    license: license as string,
    author: (author as string).trim(),
    tags: tags as string[],
    category: category as string,
  };
}

async function walk(root: string, relative: string, depth: number, found: string[], problems: string[]): Promise<void> {
  const entries = await readdir(join(root, relative), { withFileTypes: true });
  for (const entry of entries) {
    const path = relative === "" ? entry.name : `${relative}/${entry.name}`;
    const stat = await lstat(join(root, path));
    if (stat.isSymbolicLink()) {
      problems.push(`${path}: links are not allowed`);
      continue;
    }
    if (stat.isDirectory()) {
      if (depth + 1 >= LIMITS.depth) {
        problems.push(`${path}: folders may be at most ${LIMITS.depth} levels deep`);
        continue;
      }
      await walk(root, path, depth + 1, found, problems);
      continue;
    }
    if (!stat.isFile()) {
      problems.push(`${path}: only plain files are allowed`);
      continue;
    }
    found.push(path);
  }
}

export async function checkSkill(repoRoot: string, folder: string): Promise<SkillCheck> {
  const problems: string[] = [];
  const root = join(repoRoot, SKILLS_DIR, folder);
  const where = `${SKILLS_DIR}/${folder}`;
  if (!SKILL_NAME.test(folder) || folder.length > LIMITS.nameChars) {
    problems.push(`${where}: the folder name must be lowercase letters, digits and single hyphens`);
  }
  const paths: string[] = [];
  await walk(root, "", 0, paths, problems);
  paths.sort();
  if (!paths.includes(SKILL_FILE)) problems.push(`${where}: ${SKILL_FILE} is missing`);
  if (!paths.includes(META_FILE)) problems.push(`${where}: ${META_FILE} is missing`);
  if (paths.length > LIMITS.files) problems.push(`${where}: more than ${LIMITS.files} files`);
  const files: SkillFile[] = [];
  let total = 0;
  let hasScripts = false;
  let frontMatter: { name: string; description: string } | null = null;
  let meta: SkillMeta | null = null;
  for (const path of paths) {
    const label = `${where}/${path}`;
    if (`${where}/${path}`.length > LIMITS.pathChars || path.length > LIMITS.pathChars) {
      problems.push(`${label}: the path is longer than ${LIMITS.pathChars} characters`);
    }
    if (path.split("/").some((part) => part === "." || part === ".." || part.includes("\\"))) {
      problems.push(`${label}: unsafe path`);
    }
    const base = posix.basename(path);
    const extension = extensionOf(path);
    if (BLOCKED_NAMES.some((pattern) => pattern.test(base)) || BLOCKED_EXTENSIONS.includes(extension)) {
      problems.push(`${label}: secret and key files are not allowed`);
    }
    if (ARCHIVE_EXTENSIONS.includes(extension)) problems.push(`${label}: archives are not allowed`);
    const data = await readFile(join(root, path));
    total += data.length;
    if (path === SKILL_FILE && data.length > LIMITS.skillFileBytes) {
      problems.push(`${label}: larger than ${LIMITS.skillFileBytes} bytes`);
    }
    const text = data.toString("utf8");
    for (const [kind, pattern] of SECRET_PATTERNS) {
      if (pattern.test(text)) problems.push(`${label}: looks like it holds a secret (${kind})`);
    }
    if (isScript(path, data)) hasScripts = true;
    files.push({ path, size: data.length, sha256: sha256(data) });
    if (path === SKILL_FILE) {
      const parsed = parseFrontMatter(text);
      if (typeof parsed === "string") problems.push(`${label}: ${parsed}`);
      else frontMatter = parsed;
    }
    if (path === META_FILE) {
      try {
        meta = checkMeta(JSON.parse(text), problems);
      } catch {
        problems.push(`${label}: not valid JSON`);
      }
    }
  }
  if (total > LIMITS.bytes) problems.push(`${where}: the files together are larger than ${LIMITS.bytes} bytes`);
  if (frontMatter !== null && frontMatter.name !== folder) {
    problems.push(`${where}: the front matter name "${frontMatter.name}" must equal the folder name`);
  }
  if (problems.length > 0 || frontMatter === null || meta === null) return { ok: false, problems };
  return {
    ok: true,
    skill: {
      name: frontMatter.name,
      description: frontMatter.description,
      meta,
      files,
      treeSha256: treeSha256(files),
      hasScripts,
    },
  };
}

export async function skillFolders(repoRoot: string): Promise<{ folders: string[]; problems: string[] }> {
  const problems: string[] = [];
  const entries = await readdir(join(repoRoot, SKILLS_DIR), { withFileTypes: true });
  const folders: string[] = [];
  for (const entry of entries) {
    if (entry.isDirectory()) folders.push(entry.name);
    else problems.push(`${SKILLS_DIR}/${entry.name}: only skill folders belong in ${SKILLS_DIR}/`);
  }
  return { folders: folders.sort(), problems };
}

export const AGENTS_DIR = "agents";
export const AGENT_ID = SKILL_NAME;

export const AGENT_LIMITS = {
  idChars: 64,
  fileBytes: 64 * 1024,
  nameChars: 40,
  titleChars: 60,
  descriptionChars: 300,
  instructionsChars: 20_000,
  skills: 16,
} as const;

export const AGENT_CATEGORIES = [
  "research",
  "productivity",
  "sales",
  "management",
  "finance",
  "engineering",
  "marketing",
  "other",
] as const;

export const AGENT_ACCESS = ["workspace", "ask"] as const;

export const LANGUAGES = ["ko", "en"] as const;

export const ANIMALS = [
  "cat-white",
  "puppy",
  "rabbit",
  "penguin",
  "turtle",
  "sheep",
  "hedgehog",
  "budgie",
  "hamster",
  "cat-black",
  "corgi",
  "frog",
  "pig",
  "alpaca",
  "otter",
  "panda",
  "cat-gray",
  "chameleon",
  "cow",
  "seal",
  "owl",
  "cat-calico",
  "mouse",
  "axolotl",
  "lion-cub",
  "yak",
  "bluebird",
  "fennec",
  "guinea-pig",
  "poodle-white",
] as const;

export type Localized = Readonly<Record<(typeof LANGUAGES)[number], string>>;

export interface CheckedAgent {
  readonly id: string;
  readonly version: number;
  readonly name: Localized;
  readonly title: Localized;
  readonly description: Localized;
  readonly category: string;
  readonly instructions: string;
  readonly skills: readonly string[];
  readonly suggestedAccess: string;
  readonly animal: string | null;
  readonly license: string;
  readonly author: string;
  readonly path: string;
  readonly size: number;
  readonly sha256: string;
}

export type AgentCheck =
  | { readonly ok: true; readonly agent: CheckedAgent }
  | { readonly ok: false; readonly problems: readonly string[] };

const AGENT_FIELDS = [
  "id",
  "version",
  "name",
  "title",
  "description",
  "category",
  "instructions",
  "skills",
  "suggestedAccess",
  "animal",
  "license",
  "author",
] as const;

function localized(value: unknown, field: string, limit: number, problems: string[]): Localized | null {
  const record = typeof value === "object" && value !== null && !Array.isArray(value) ? value : null;
  const entries = record === null ? [] : Object.entries(record);
  const good =
    record !== null &&
    entries.length === LANGUAGES.length &&
    LANGUAGES.every((language) => {
      const text = (record as Record<string, unknown>)[language];
      return typeof text === "string" && text.trim() !== "" && text.trim() === text && text.length <= limit;
    });
  if (!good) {
    problems.push(`${field} must be { "ko": "...", "en": "..." }, each 1 to ${limit} characters with no outer spaces`);
    return null;
  }
  return record as Localized;
}

export async function checkAgent(
  repoRoot: string,
  fileName: string,
  skillNames: ReadonlySet<string>,
): Promise<AgentCheck> {
  const where = `${AGENTS_DIR}/${fileName}`;
  const problems: string[] = [];
  const say = (problem: string) => problems.push(`${where}: ${problem}`);
  const id = fileName.endsWith(".json") ? fileName.slice(0, -".json".length) : "";
  if (id === "" || id.length > AGENT_LIMITS.idChars || !AGENT_ID.test(id)) {
    say("the file name must be <id>.json, the id lowercase letters, digits and single hyphens");
  }
  const path = join(repoRoot, AGENTS_DIR, fileName);
  const stat = await lstat(path);
  if (!stat.isFile() || stat.isSymbolicLink()) return { ok: false, problems: [`${where}: only plain files are allowed`] };
  const data = await readFile(path);
  if (data.length > AGENT_LIMITS.fileBytes) say(`larger than ${AGENT_LIMITS.fileBytes} bytes`);
  const text = data.toString("utf8");
  for (const [kind, pattern] of SECRET_PATTERNS) {
    if (pattern.test(text)) say(`looks like it holds a secret (${kind})`);
  }
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, problems: [...problems, `${where}: not valid JSON`] };
  }
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    return { ok: false, problems: [...problems, `${where}: must be a JSON object`] };
  }
  const record = raw as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    if (!(AGENT_FIELDS as readonly string[]).includes(key)) say(`unknown field "${key}"`);
  }
  const fieldProblems: string[] = [];
  if (record.id !== id) fieldProblems.push(`id must be "${id}", the file name`);
  const version = record.version;
  if (typeof version !== "number" || !Number.isSafeInteger(version) || version < 1) {
    fieldProblems.push("version must be an integer of 1 or more");
  }
  const name = localized(record.name, "name", AGENT_LIMITS.nameChars, fieldProblems);
  const title = localized(record.title, "title", AGENT_LIMITS.titleChars, fieldProblems);
  const description = localized(record.description, "description", AGENT_LIMITS.descriptionChars, fieldProblems);
  const { category, instructions, skills, suggestedAccess, animal, license, author } = record;
  if (typeof category !== "string" || !(AGENT_CATEGORIES as readonly string[]).includes(category)) {
    fieldProblems.push(`category must be one of: ${AGENT_CATEGORIES.join(", ")}`);
  }
  if (
    typeof instructions !== "string" ||
    instructions.trim() === "" ||
    instructions.length > AGENT_LIMITS.instructionsChars
  ) {
    fieldProblems.push(`instructions must be text of 1 to ${AGENT_LIMITS.instructionsChars} characters`);
  }
  const skillList =
    Array.isArray(skills) &&
    skills.length >= 1 &&
    skills.length <= AGENT_LIMITS.skills &&
    skills.every((skill) => typeof skill === "string" && SKILL_NAME.test(skill))
      ? (skills as string[])
      : null;
  if (skillList === null) fieldProblems.push(`skills must list 1 to ${AGENT_LIMITS.skills} skill names`);
  else {
    if (new Set(skillList).size !== skillList.length) fieldProblems.push("skills must not list a skill twice");
    for (const skill of skillList) {
      if (!skillNames.has(skill)) fieldProblems.push(`skills names "${skill}", which is not a skill of ${SKILLS_DIR}/`);
    }
  }
  if (typeof suggestedAccess !== "string" || !(AGENT_ACCESS as readonly string[]).includes(suggestedAccess)) {
    fieldProblems.push(`suggestedAccess must be one of: ${AGENT_ACCESS.join(", ")}`);
  }
  if (animal !== undefined && (typeof animal !== "string" || !(ANIMALS as readonly string[]).includes(animal))) {
    fieldProblems.push(`animal must be left out or one of: ${ANIMALS.join(", ")}`);
  }
  if (typeof license !== "string" || !(LICENSES as readonly string[]).includes(license)) {
    fieldProblems.push(`license must be one of: ${LICENSES.join(", ")}`);
  }
  if (typeof author !== "string" || author.trim() === "" || author.length > 100) {
    fieldProblems.push("author must be a name of 1 to 100 characters");
  }
  for (const problem of fieldProblems) say(problem);
  if (problems.length > 0 || name === null || title === null || description === null || skillList === null) {
    return { ok: false, problems };
  }
  return {
    ok: true,
    agent: {
      id,
      version: version as number,
      name,
      title,
      description,
      category: category as string,
      instructions: instructions as string,
      skills: skillList,
      suggestedAccess: suggestedAccess as string,
      animal: typeof animal === "string" ? animal : null,
      license: license as string,
      author: (author as string).trim(),
      path: where,
      size: data.length,
      sha256: sha256(data),
    },
  };
}

export async function agentFiles(repoRoot: string): Promise<{ files: string[]; problems: string[] }> {
  const problems: string[] = [];
  let entries: Dirent[];
  try {
    entries = await readdir(join(repoRoot, AGENTS_DIR), { withFileTypes: true });
  } catch {
    return { files: [], problems };
  }
  const files: string[] = [];
  for (const entry of entries) {
    if (entry.isFile() && entry.name.endsWith(".json")) files.push(entry.name);
    else problems.push(`${AGENTS_DIR}/${entry.name}: only <id>.json files belong in ${AGENTS_DIR}/`);
  }
  return { files: files.sort(), problems };
}

export async function checkAgents(
  repoRoot: string,
  skillNames: ReadonlySet<string>,
): Promise<{ agents: CheckedAgent[]; problems: string[] }> {
  const { files, problems } = await agentFiles(repoRoot);
  const agents: CheckedAgent[] = [];
  for (const fileName of files) {
    const result = await checkAgent(repoRoot, fileName, skillNames);
    if (result.ok) agents.push(result.agent);
    else problems.push(...result.problems);
  }
  return { agents, problems };
}
