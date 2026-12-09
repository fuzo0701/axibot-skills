---
name: folder-report
description: Report how many files a folder has and how much space they use, grouped by file type, with the largest files. Use when the person asks what is in a folder, what takes space, or for a quick inventory of a project.
---

# Folder report

This skill has one script, `scripts/report.mjs`. It only reads. It does not change, move or delete files, and it does not use the network.

## Steps

1. Ask which folder to report on if the person did not say. Use the current working folder when they say "here".
2. Run the script with Node.js 18 or later:

   ```
   node <this skill folder>/scripts/report.mjs <folder> [--top=10]
   ```

   The script skips `.git` and `node_modules`. It prints JSON.
3. Read the JSON and answer in plain words:
   - the number of files and the total size,
   - the 5 file types that use the most space,
   - the largest files from `largest`,
   - anything unusual, for example a very large log file or many temporary files.
4. If the person wants to free space, suggest what they could remove, but do not remove anything yourself unless they ask.

## Output fields

| Field | Meaning |
| --- | --- |
| `folder` | The folder that the script read |
| `files` | Number of files |
| `bytes` | Total size in bytes |
| `byType` | For each extension: `files` and `bytes`, largest first |
| `largest` | The largest files with their size |
| `skipped` | Folders that the script could not read |
