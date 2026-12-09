---
name: delivery-plan
description: Build a project plan from a goal with scope in and out, milestones, a work breakdown, owners, dependencies, risks and checkpoints, delivered as tables. Use when the person starts a project, asks for a plan, a roadmap, a timeline or a work breakdown, or needs to show how a goal gets done by a date.
---

# Delivery plan

Turn a goal into a plan that a team can start on tomorrow.

## Inputs

- The goal and why it matters. Required.
- The target date or time box, and whether it is fixed.
- The team: people or roles, and how much time each can give. If unknown, plan by role and mark owners "TBD".
- Constraints: budget, tools, approvals, other projects, holidays.
- Existing material: briefs, tickets, earlier plans.

Ask for the goal and the date if they are missing. For the rest, make reasonable assumptions, list them, and continue.

## Steps

1. Write the outcome as a measurable result ("200 customers moved to the new billing system with no failed invoices"), not as an activity.
2. Set the scope: what is in, what is out, and what is undecided. Each undecided item goes to open decisions with an owner.
3. Define 3 to 7 milestones. Each one is a visible state that can be checked ("Pilot live with 10 customers") and has a target date.
4. Break each milestone into work items of 1 to 5 days. Each item has an owner (person or role), an estimate in days, and a done-when.
5. Map dependencies: which items wait for which, and external dependencies (other teams, vendors, approvals). Mark the critical path, the chain of items with no slack.
6. Check capacity. Add up the estimates per owner and compare them with the days each owner has. If the plan does not fit, show the gap and give options: cut scope, add people, or move the date. Do not hide the gap.
7. Add a buffer of 15 to 25 percent on the critical path for unknowns, and say where it sits.
8. List the top risks with likelihood, impact, mitigation, and an early warning sign.
9. Set checkpoints: how often the plan is reviewed (for example weekly), and the go or no-go points before costly steps.
10. Write the next 3 actions for this week.

## Output format

```
# Delivery plan: <project>
Outcome: <measurable result>   Target: <date> (<fixed | flexible>)
Assumptions: <list>

## Scope
| In | Out | Undecided (owner) |
| --- | --- | --- |

## Milestones
| # | Milestone (checkable state) | Target date | Owner |
| --- | --- | --- | --- |

## Work breakdown
| ID | Work item | Milestone | Owner | Estimate (days) | Depends on | Done when |
| --- | --- | --- | --- | --- | --- | --- |

Critical path: <IDs>   Buffer: <days, where>

## Capacity
| Owner | Planned days | Available days | Gap |
| --- | --- | --- | --- |

## Risks
| Risk | Likelihood | Impact | Mitigation | Warning sign |
| --- | --- | --- | --- | --- |

## Checkpoints
- <date or cadence>: <review or go/no-go, and what is decided>

## Next 3 actions
1. <action> (<owner>, <date>)
```

## Checklist

- The outcome is measurable.
- Every work item has an owner or "TBD", an estimate, and a done-when.
- Dependencies and the critical path are shown.
- Capacity is checked, and any gap is visible with options.
- Assumptions are listed.
- Dates agree: no work item ends after the milestone it belongs to.

## Pitfalls

- Plans fail at hand-offs. Make every external dependency explicit and give it an owner.
- The planner's estimates are guesses. Mark them as such until the owner confirms them.
- Do not assign work to real people as final. Mark owners as proposed until they agree.
- A plan with no review date goes stale. Always set the first checkpoint.
