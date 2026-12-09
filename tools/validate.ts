import { execFileSync } from "node:child_process";
import { checkSkill, META_FILE, SKILLS_DIR, skillFolders } from "./rules.ts";

const repoRoot = process.cwd();
const baseArg = process.argv.find((arg) => arg.startsWith("--base="));
const base = baseArg === undefined ? null : baseArg.slice("--base=".length);

const git = (...args: string[]): string => execFileSync("git", args, { cwd: repoRoot, encoding: "utf8" });

const zeroCommit = /^0+$/u;

function versionAt(ref: string, name: string): number | null {
  try {
    const parsed: unknown = JSON.parse(git("show", `${ref}:${SKILLS_DIR}/${name}/${META_FILE}`));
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

if (base !== null && base !== "" && !zeroCommit.test(base)) {
  for (const [name, version] of versions) {
    const changed = git("diff", "--name-only", base, "HEAD", "--", `${SKILLS_DIR}/${name}`).trim();
    if (changed === "") continue;
    const before = versionAt(base, name);
    if (before !== null && version <= before) {
      problems.push(`${SKILLS_DIR}/${name}: the files changed, so ${META_FILE} version must be more than ${before}`);
    }
  }
}

if (problems.length > 0) {
  for (const problem of problems) console.error(`error: ${problem}`);
  console.error(`${problems.length} problem(s) in ${folders.length} skill(s)`);
  process.exit(1);
}
console.log(`ok: ${folders.length} skill(s) pass${base === null ? "" : ` (versions checked against ${base})`}`);
