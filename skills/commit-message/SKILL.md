---
name: commit-message
description: Write a clear git commit message for the staged changes. Use when the person asks for a commit message, asks you to commit, or asks you to describe a diff in one summary.
---

# Commit message

Write a commit message that a reviewer understands without opening the diff.

## Steps

1. Read the staged change with `git diff --staged`. If nothing is staged, read `git diff` and say that the change is not staged yet.
2. Read the last commits with `git log --oneline -10` and follow the style that the project already uses (tense, prefixes such as `fix:`, issue keys).
3. Find the one main reason for the change. If the diff holds two unrelated changes, say so and propose two commits.
4. Write the message in the format below.

## Format

```
<subject line>

<body>
```

- Subject line: 72 characters or fewer, imperative mood ("Add", "Fix", "Remove"), no period at the end.
- Say what changes for the user of the code, not which lines moved.
- Body: wrap at 72 characters. Say why the change is necessary and what the reader must know (a changed default, a migration, a risk). Leave the body out when the subject line says everything.
- Name the issue or ticket when the person gave one.
- Do not list every file. Do not repeat the subject line in the body.

## Examples

Good:

```
Retry the upload when the server returns 503

The storage service drops connections during its nightly restart.
Three retries with a 2 second wait cover the restart window.
```

Not good:

```
Updated upload.ts and config.ts.
```

## Before you commit

- Show the message to the person first, unless they asked you to commit directly.
- Never add secrets, tokens or personal data to a commit message.
