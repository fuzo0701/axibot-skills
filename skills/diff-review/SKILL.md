---
name: diff-review
description: Review a code change (a git diff, a branch or changed files) for correctness, edge cases, error handling, tests and readability, and report findings with file and line, severity and a suggested fix, with real defects before style. Use when the person asks for a code review, asks you to check a diff or pull request, or asks "is this change safe to merge?".
---

# Diff review

Find what would break in production first. Style comes last, if at all.

## Inputs

- The change: `git diff`, `git diff --staged`, `git diff <base>...HEAD`, a patch, or files that the person names. If nothing is given and you can run git, review the uncommitted changes and say which diff you used.
- The intent: a pull request description, a ticket, or the person's words. If it is missing, infer it from the diff and state your reading. The findings depend on it.
- Project rules: a contribution guide, lint config, and the patterns in nearby code.

Read the code around each changed function, not only the changed lines. A change is often wrong because of what it does not touch.

## Steps

1. Sum up the change in 2 to 3 sentences: what behavior changes, and where.
2. Check correctness against the intent. Trace the main path with a concrete input. Look for wrong or inverted conditions, off-by-one errors, the wrong variable, a missing return, and mixed units.
3. Check edge cases: empty, null, or missing values; zero, negative, and very large inputs; unicode; time zones; concurrency and re-entry; retries; partial failure.
4. Check error handling. Are failures caught at the right level, reported with enough context, and never silently swallowed? Are files, connections, and locks released on every path?
5. Check callers and contracts: changed signatures, return values, API responses, database schemas, config keys. Find the callers that the diff did not update.
6. Check data safety: migrations that lose data, operations that cannot be undone, missing transactions.
7. Check tests. Do they cover the new behavior and the edge cases above? Would a test fail if the change were reverted? Name each missing test case.
8. Check readability only where it hides a defect or will mislead the next reader: unclear names, dead code, duplicated logic.
9. Glance at security: input handling, secrets, authorization. If anything looks risky, run the secure-coding skill.
10. Rank the findings and give a verdict.

Severity:
- Blocker: wrong behavior, data loss, a security hole, or a crash on a normal path.
- Major: a bug on an edge case that will happen, missing error handling, or no test for core behavior.
- Minor: a small risk, or unclear code that can cause a later bug.
- Nit: style or taste. Report at most 3, after everything else.

## Output format

```
# Diff review: <branch, pull request, or change>
Change: <2 to 3 sentence summary>
Intent as understood: <one line>

## Verdict: <Approve | Approve with fixes | Request changes>

## Findings
### 1. [Blocker] <title>
File: <path>:<line>
Problem: <what goes wrong, with a concrete input>
Fix: <suggested change, with a short code snippet if useful>

### 2. [Major] <title>
File: <path>:<line>
Problem: <...>
Fix: <...>

## Missing tests
- <test case>

## Questions
- <what you cannot decide from the code>
```

## Checklist

- Every finding has a file and line, a concrete failure, and a fix.
- Findings are in order of severity. Nits are last, and there are at most 3.
- Claims about callers or behavior were checked in the code, or are marked "not verified".
- No finding is about formatting that a linter or formatter handles.
- You did not edit, commit, or push code. Offer fixes, and apply them only when the person asks.

## Pitfalls

- Do not pad the review. If the change is good, say so in one line.
- Do not report a pattern as a bug because you would write it another way.
- For generated files and lockfiles, check that they match the source change. Do not review them line by line.
