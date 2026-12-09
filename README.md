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

## Agent templates / 에이전트 템플릿

An agent template is a ready-made agent: a role, standing instructions and the skills that it uses. In axibot, open **Market** and select the **Agents** tab. Select a template, then **Create this agent**. axibot installs the skills that the template names (or uses the copies that you already have), turns them on for the new agent and saves the instructions.

에이전트 템플릿은 미리 만든 에이전트입니다. 역할, 지시, 쓰는 스킬이 들어 있습니다. axibot의 **마켓**에서 **에이전트** 탭을 열고 템플릿을 고른 뒤 **이 에이전트 만들기**를 누릅니다. axibot이 템플릿의 스킬을 설치하거나(이미 있으면 그대로 씀) 새 에이전트에 켜고 지시를 저장합니다.

```
agents/<id>.json
```

| Field | Meaning |
| --- | --- |
| `id` | Lowercase letters, digits and single hyphens. Equals the file name |
| `version` | An integer. Increase it each time that the file changes |
| `name` | `{ "ko", "en" }` default agent name, up to 40 characters. The person can change it |
| `title` | `{ "ko", "en" }` the role, up to 60 characters |
| `description` | `{ "ko", "en" }` what the agent does, up to 300 characters |
| `category` | `research`, `productivity`, `sales`, `management`, `finance`, `engineering`, `marketing` or `other` |
| `instructions` | The agent's instructions in English, up to 20,000 characters |
| `skills` | 1 to 16 names of skills in `skills/` |
| `suggestedAccess` | `workspace` (writes only in its folder) or `ask` (asks before each command and edit). Templates never suggest full access |
| `animal` | Optional. One of the 30 axibot animals; without it axibot picks one |
| `license`, `author` | As in `skill.json` |

An update of a template does not change the agents that were made from it. axibot shows that a newer version is available.

템플릿을 고쳐도 그 템플릿으로 만든 에이전트는 바뀌지 않습니다. axibot은 새 버전이 있다고 알려 줍니다.

| Template | Role | Skills |
| --- | --- | --- |
| `research-scout` | Research analyst | `rival-matrix`, `source-digest` |
| `day-planner` | Chief of staff | `day-brief`, `meeting-actions` |
| `deal-desk` | Sales representative | `account-dossier`, `outreach-draft`, `source-digest` |
| `project-pilot` | Project manager | `decision-check`, `delivery-plan` |
| `ledger-keeper` | Finance and operations analyst | `spend-review`, `data-sanity` |
| `launch-captain` | Release manager | `change-notes`, `delivery-plan`, `commit-message` |
| `code-warden` | Code reviewer | `diff-review`, `secure-coding` |
| `signal-reader` | Marketing analyst | `campaign-readout`, `data-sanity` |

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
| `agents[]` | Each template with all its fields, `path`, `size` and `sha256` of its file. `animal` is `null` when the template names none |

`schemaVersion` stays `1`: `agents` is a new field, and an older axibot reads the skills and skips it.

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
