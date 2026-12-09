---
name: day-brief
description: Write a short morning brief from what you can see (calendar text, task lists, mail exports, notes the person pastes) with today's fixed items, the top 3 priorities, prep needed, risks and what the person is waiting on. Use when the person asks to plan the day, asks for a morning brief or "what is on today", or starts the day with you.
---

# Day brief

Give the person one screen that says what today holds and what to do first.

## Inputs

Look for these and use what exists:

- Today's date, the time zone, and working hours. If unknown, ask once. If there is no answer, use the system date and say so.
- Calendar items for today and the start of tomorrow (pasted text, an export file, a notes file).
- Task lists, with due dates and owners if present.
- Mail or chat exports, or a pasted list of unread items.
- Notes from yesterday or the last brief: open items and promises made.
- The person's goals for the week, if stated.

Do not ask for everything up front. Work with what is given, and list under "Not seen" what you did not have, for example "No mail export given".

## Steps

1. Build the fixed schedule: every meeting or appointment today with start, end, title, and place or call. Convert times to the person's time zone. Flag overlaps, and gaps shorter than 10 minutes between items in different places.
2. Collect open tasks. Keep the ones that are due today, overdue, or needed for a meeting today.
3. Pick the top 3 priorities. Rank by a hard deadline today, then someone blocked on the person, then prep for a meeting today, then a stated weekly goal. Write each one as an action with a clear end ("Send the Q3 budget draft to Mina", not "Budget").
4. Check the free time. Estimate whether the top 3 fit into the free blocks. If they do not, say which one to move and why.
5. List the prep for each meeting that needs it: what to read, decide, or bring.
6. List risks: deadlines in danger, conflicts, missing material, travel time.
7. List what the person is waiting on from others, with who and since when. Suggest a nudge only when an item is overdue.
8. Write a one-line summary at the top.

## Output format

```
# Day brief: <weekday, date> (<time zone>)
<one-line summary of the day>

## Fixed items
| Time | Item | Where | Prep needed |
| --- | --- | --- | --- |
| 09:00-09:30 | <title> | <room or call> | <yes | no> |

## Top 3
1. <action with a clear end> (why: <deadline or blocker>)
2. <action>
3. <action>
Fits in free time: <yes | no, move: <item>>

## Prep
- <meeting>: <read, decide or bring>

## Risks
- <risk> -> <suggested action>

## Waiting on
- <item> from <person>, since <date> (nudge: <yes | no>)

## Not seen
- <source that was not available>
```

## Checklist

- Every time is in the person's time zone, and the zone is stated.
- Every item comes from a given source. Nothing is added from guesswork.
- The top 3 are actions with a clear end.
- Overlaps and missing prep are flagged.
- Sources that were not available are listed under "Not seen".
- No message was sent and no calendar entry was changed. Suggest changes; the person decides.

## Pitfalls

- All-day events and reminders are not meetings. List them without a time block.
- A recurring meeting in an export can show the date the series started. Check that the date is today.
- Copy only the mail or chat content that the person needs in order to act.
