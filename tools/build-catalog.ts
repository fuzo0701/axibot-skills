import { execFileSync } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { checkAgents, checkSkill, SKILLS_DIR, skillFolders } from "./rules.ts";

const repoRoot = process.cwd();
const option = (name: string): string | undefined =>
  process.argv.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);

const out = option("out") ?? "catalog.json";
const commit = (option("commit") ?? execFileSync("git", ["rev-parse", "HEAD"], { cwd: repoRoot, encoding: "utf8" })).trim();
const repo = option("repo") ?? process.env.GITHUB_REPOSITORY ?? "fuzo0701/axibot-skills";

if (!/^[0-9a-f]{40}$/u.test(commit)) {
  console.error(`error: commit must be a 40 character SHA, got "${commit}"`);
  process.exit(1);
}

const { folders, problems } = await skillFolders(repoRoot);
const skills = [];
for (const folder of folders) {
  const result = await checkSkill(repoRoot, folder);
  if (!result.ok) {
    problems.push(...result.problems);
    continue;
  }
  const { skill } = result;
  skills.push({
    name: skill.name,
    description: skill.description,
    version: skill.meta.version,
    license: skill.meta.license,
    author: skill.meta.author,
    tags: skill.meta.tags,
    category: skill.meta.category,
    path: `${SKILLS_DIR}/${skill.name}`,
    hasScripts: skill.hasScripts,
    files: skill.files,
    treeSha256: skill.treeSha256,
  });
}

const { agents, problems: agentProblems } = await checkAgents(repoRoot, new Set(skills.map((skill) => skill.name)));
problems.push(...agentProblems);

if (problems.length > 0) {
  for (const problem of problems) console.error(`error: ${problem}`);
  process.exit(1);
}

const catalog = { schemaVersion: 1, repo, commit, builtAt: new Date().toISOString(), skills, agents };
await writeFile(out, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`wrote ${out}: ${skills.length} skill(s) and ${agents.length} agent template(s) at ${commit}`);
