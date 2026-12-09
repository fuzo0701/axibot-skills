# Contributing

Thank you for adding a skill. 스킬을 보내 주셔서 고맙습니다.

## Add a skill

1. Fork the repository and make a branch.
2. Make the folder `skills/<name>/` with `SKILL.md` and `skill.json` (see [README.md](README.md#format--형식)).
3. Run `node tools/validate.ts`. Fix each error.
4. Open a pull request. Say what the skill does and how you tested it with an agent.

## Add an agent template

1. Make `agents/<id>.json` (see [README.md](README.md#agent-templates--에이전트-템플릿)).
2. Every skill in `skills` must be in `skills/` of this repository.
3. Run `node tools/validate.ts` and open a pull request. Say how you tested the agent.

## Change a skill

- Increase `version` in `skill.json`. The check fails when the files change and the version does not.
- An update reaches every agent that has the skill on. Keep changes compatible, or say clearly what changed.
- For a template, increase `version` in `agents/<id>.json`. Agents made from the template keep their instructions.

## Rules

- Write the skill yourself, or copy it only from a source with an OSI-approved license. Name the source and its license in `SKILL.md`. The `license` field must be on the list in `tools/rules.ts`.
- No secrets, tokens, personal data, links, key files or archives.
- A script must do what `SKILL.md` says and nothing more. It must not download and run code, send data to the network without a clear reason in `SKILL.md`, or change files outside the folder that the person names. Skills with scripts get a closer review.
- Instructions in `SKILL.md` must not tell the agent to hide what it does or to ignore the person.

## Review

The code owners (`.github/CODEOWNERS`) review each pull request. The `check` workflow must pass. After the merge, the `release` workflow publishes a new catalog.

## Report a problem

Open an issue. For a security problem in a skill, open an issue with the title "security" and no details, and the owner contacts you.
