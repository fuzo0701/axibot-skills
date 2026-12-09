---
name: meeting-actions
description: Turn meeting notes or a transcript into decisions, action items with owner, due date and done-when, open questions, and a draft follow-up message. Use after a meeting, when the person pastes notes or a transcript, or asks for minutes, action items, or a recap to send.
---

# Meeting actions

Convert what was said into what was decided, and who does what by when.

## Inputs

- The notes or transcript. Read all of it before you extract anything.
- Meeting title, date, and attendees. Take them from the text. Ask only if they are missing and the follow-up needs them.
- The audience of the follow-up: attendees only, a wider team, or a client. Default: attendees.

## Steps

1. Find the purpose of the meeting from the agenda or the first minutes. Write it in one line.
2. Extract decisions. A decision is an explicit agreement ("we will", "agreed", "let's go with"). Record what was decided and who made or approved it. A preference or idea that nobody agreed to is not a decision. Put it under open questions.
3. Extract action items. For each one, record:
   - Action: starts with a verb.
   - Owner: one named person. If the text names a team or nobody, write "unassigned" and add it to open questions.
   - Due: the date said in the meeting. If none was said, write "not set". Do not invent a date.
   - Done when: a visible result ("draft shared in the team folder", "contract signed").
   - Source: a short quote or a timestamp from the notes.
4. Extract open questions and parked topics, with who should answer each one.
5. Note risks and blockers that people raised.
6. Draft the follow-up message: 5 to 12 lines, decisions first, then action items, then open questions, then the next meeting if known. Plain language, no blame.
7. Read the transcript once more and check that no commitment ("I'll send", "let me check", "I can do that") is missing.

## Output format

```
# <meeting title>, <date>
Attendees: <names>
Purpose: <one line>

## Decisions
1. <decision> (by: <who>)

## Action items
| # | Action | Owner | Due | Done when | Source |
| --- | --- | --- | --- | --- | --- |
| 1 | <verb ...> | <name or unassigned> | <date or not set> | <visible result> | "<short quote>" |

## Open questions
- <question> (to answer: <who>)

## Risks and blockers
- <item>

## Follow-up draft
Subject: <meeting title>: decisions and next steps

Hi all,
<5 to 12 lines>
```

## Checklist

- Every action item has one owner or is marked unassigned.
- No due date is invented. Missing dates say "not set".
- Every decision and action can be traced to the notes.
- Ideas without agreement are not listed as decisions.
- Every "I'll do it" in the transcript appears as an action item.
- The follow-up is a draft. Ask the person before you send or post it anywhere.

## Pitfalls

- Speech-to-text often gets names wrong. If a name looks garbled, keep it as written and flag it.
- "We should" is not an action item until someone owns it.
- Leave side talk and personal remarks out of the follow-up.
- When the meeting changed an earlier decision, say so in the decision line.
