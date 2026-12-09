import { execFileSync } from "node:child_process";
import { AGENTS_DIR, checkAgents, checkSkill, META_FILE, SKILLS_DIR, skillFolders } from "./rules.ts";

const repoRoot = process.cwd();
const baseArg = process.argv.find((arg) => arg.startsWith("--base="));
const base = baseArg === undefined ? null : baseArg.slice("--base=".length);

const git = (...args: string[]): string => execFileSync("git", args, { cwd: repoRoot, encoding: "utf8" });

const zeroCommit = /^0+$/u;

function versionAt(ref: string, file: string): number | null {
  try {
    const parsed: unknown = JSON.parse(git("show", `${ref}:${file}`));
    if (typeof parsed === "object" && parsed !== null && "version" in parsed && typeof parsed.version === "number") {
      return parsed.version;
    }
    return null;
  } catch {
    return null;
  }
}

const { folders, problems } = await skillFolders(repoRoot);
const versions = new Map<string, number>();
for (const folder of folders) {
  const result = await checkSkill(repoRoot, folder);
  if (result.ok) versions.set(folder, result.skill.meta.version);
  else problems.push(...result.problems);
}
const checked = await checkAgents(repoRoot, new Set(versions.keys()));
problems.push(...checked.problems);

const versioned = [
  ...[...versions].map(([name, version]) => ({
    folder: `${SKILLS_DIR}/${name}`,
    file: `${SKILLS_DIR}/${name}/${META_FILE}`,
    version,
  })),
  ...checked.agents.map((agent) => ({ folder: agent.path, file: agent.path, version: agent.version })),
];

if (base !== null && base !== "" && !zeroCommit.test(base)) {
  for (const entry of versioned) {
    const changed = git("diff", "--name-only", base, "HEAD", "--", entry.folder).trim();
    if (changed === "") continue;
    const before = versionAt(base, entry.file);
    if (before !== null && entry.version <= before) {
      problems.push(`${entry.folder}: the files changed, so the version in ${entry.file} must be more than ${before}`);
    }
  }
}

if (problems.length > 0) {
  for (const problem of problems) console.error(`error: ${problem}`);
  console.error(`${problems.length} problem(s) in ${folders.length} skill(s) and the ${AGENTS_DIR}/ templates`);
  process.exit(1);
}
console.log(
  `ok: ${folders.length} skill(s) and ${checked.agents.length} agent template(s) pass${base === null ? "" : ` (versions checked against ${base})`}`,
);
