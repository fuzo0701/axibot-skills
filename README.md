# axibot-skills

Public skills for [axibot](https://github.com/fuzo0701). axibot reads the catalog of this repository and lets you install a skill and turn it on for your agents.

axibot용 공개 스킬 저장소입니다. axibot은 이 저장소의 카탈로그를 읽고, 스킬을 설치해 고른 에이전트에서 켜게 합니다.

## Install a skill / 스킬 설치

1. In axibot, open **Skills** and select the **Market** tab.
2. Select a skill. Read its `SKILL.md`, its file list and its license.
3. If the skill has scripts, read the warning and tick the box.
4. Select the agents that get the skill, then select **Install**.

axibot에서 **스킬** 창의 **마켓** 탭을 엽니다. 스킬을 골라 `SKILL.md`, 파일 목록, 라이선스를 읽습니다. 스크립트가 든 스킬은 경고를 읽고 확인란에 표시합니다. 켤 에이전트를 고르고 **설치**를 누릅니다.

## Format / 형식

```
skills/<name>/SKILL.md      instructions, with a front matter (name, description)
skills/<name>/skill.json    { "version": 1, "license": "MIT", "author": "...", "tags": [], "category": "..." }
skills/<name>/...           other files (references, templates, scripts)
```

- `<name>` is lowercase letters, digits and single hyphens, and equals the `name` in the front matter.
- `version` is an integer. Increase it each time that the files of the skill change.
- Limits (the same as in axibot): 100 files, 5 MB together, `SKILL.md` up to 256 KB, 8 folder levels, paths up to 240 characters.
- Not allowed: links, `.env` files, key files, archives, secrets.

## Catalog / 카탈로그

Each push to `main` publishes a release `catalog-<n>` with the asset `catalog.json`. axibot downloads

```
https://github.com/fuzo0701/axibot-skills/releases/latest/download/catalog.json
```

The catalog names the commit. axibot downloads each file from that commit and compares its SHA-256 with the catalog before it installs anything.

| Field | Meaning |
| --- | --- |
| `commit` | The commit that the catalog describes |
| `skills[].files` | `path`, `size` and `sha256` of each file |
| `skills[].treeSha256` | SHA-256 of the lines `<sha256>  <path>\n` of all files, sorted by path |
| `skills[].hasScripts` | `true` when a file is a script (by extension or a `#!` line) |

## Check locally / 로컬 검사

Node.js 24 or later, no dependencies:

```
node tools/validate.ts
node tools/build-catalog.ts --out=catalog.json
```

## Contribute / 기여

Read [CONTRIBUTING.md](CONTRIBUTING.md).

## License / 라이선스

The repository is under the [MIT License](LICENSE). Each skill names its own license in `skill.json`.
