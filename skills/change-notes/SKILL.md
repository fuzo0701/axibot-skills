---
name: change-notes
description: Write release notes from a list of changes, commits or pull request titles, grouped by user impact (new, improved, fixed, breaking), in plain language, with upgrade steps and known issues. Use when the person prepares a release, a changelog entry or a product update, or asks to turn commits into notes for users.
---

# Change notes

Tell users what changed for them, in their words, and what they must do.

## Inputs

- The changes: commit messages, pull request titles and descriptions, tickets, or a pasted list. If you can run git, read `git log <previous tag>..HEAD --oneline`. Ask which range to use if no tag is clear.
- The version number and release date. Ask if missing, and use "<version>" as a placeholder until then.
- The audience: end users, administrators, or developers who use an API. Default: end users.
- Known issues and upgrade steps that the team already knows.
- Earlier release notes. Match their style.

## Steps

1. Drop changes that users cannot notice: refactoring, tests, CI, internal tools, dependency updates with no effect. Keep a dependency change when it fixes a security issue or changes requirements.
2. Group the rest by impact:
   - Breaking: users must change something, or behavior they rely on changes.
   - New: a capability that did not exist before.
   - Improved: an existing feature works better or faster.
   - Fixed: a defect is gone.
   - Security: a vulnerability is fixed. Do not publish exploit details.
3. Rewrite each item for the audience. Start with what the user can now do, or no longer suffers from. Name the screen, command, or setting. Leave out internal code names and ticket jargon.
4. Merge items that are parts of one change that users see as one.
5. For each breaking change, write the upgrade step: what to change, where, and how to check that it worked. Put breaking changes first.
6. Add known issues, with a workaround when there is one.
7. Credit outside contributors if the project does that.
8. When the source does not make the user impact clear, do not guess. Put the item under "Questions for the team".

## Output format

```
# <Product> <version> (<date>)

<one or two sentences that sum up the release>

## Breaking changes
- <what changed>. To upgrade: <step>. Check: <how to verify>.

## New
- <capability, in user terms>

## Improved
- <improvement>

## Fixed
- <what no longer goes wrong>

## Security
- <fixed issue, no exploit detail>

## Known issues
- <issue>. Workaround: <step or none>.

## Questions for the team (remove before publishing)
- <item whose user impact is unclear>
```

Leave out sections that have no items.

## Checklist

- Every item comes from a given change. No feature is invented or promised.
- Breaking changes come first, and each one has an upgrade step and a check.
- No internal names, secrets, or ticket numbers (unless the house style uses ticket numbers).
- Each item says what changes for the user, not which code moved.
- The questions section is marked for removal.
- The notes are a draft. Do not publish, tag, or post them without the person's approval.

## Pitfalls

- A fix can be a breaking change when users relied on the old behavior. Check for this.
- Commit titles often understate impact. Read the pull request description when a title is vague.
- Do not write "various bug fixes" when you can name the fixes.
