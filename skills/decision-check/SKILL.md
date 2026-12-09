---
name: decision-check
description: Review a proposed decision for quality (problem framing, options considered, evidence, assumptions, reversibility, owner, risks and a pre-mortem) and give a verdict of ready or needs-work with specific fixes. Use when the person shares a proposal, a decision memo or a plan to approve, or asks "should we do this?" or "what am I missing?".
---

# Decision check

Judge how well a decision is made, not only whether you like the choice.

## Inputs

- The proposal: a memo, a message, notes, or the person's own words.
- The deadline for the decision and who decides. Ask if missing.
- The stakes: cost, people affected, time to undo. If not given, estimate them from the text and label the estimate.

If the proposal is a single line, ask up to three questions that matter most (problem, alternatives, deadline) before the review. If the person wants a quick read anyway, review what is there and mark the gaps.

## Steps

1. Restate the decision in one sentence: "We will <X> in order to <Y>, by <date>." If you cannot, the framing is unclear, and that is the first finding.
2. Check the framing. Is the problem stated apart from the solution? Is there a measurable success criterion?
3. Check the options. Were at least two real alternatives considered, including "do nothing" or "wait"? Is the reason to reject each one stated?
4. Check the evidence. For each key claim, is there data, a source, or a test? Mark claims that rest on opinion only.
5. List the 3 to 5 assumptions that must be true for the choice to work. Mark which ones are tested, and the cheapest test for the rest.
6. Classify reversibility: easy (low cost, days), costly, or one-way. A one-way decision needs stronger evidence. An easy one can move faster with less.
7. Check ownership: one named owner, the people to consult, and the people to inform.
8. Check risks: the top risks with likelihood (low, medium, high) and impact, and a mitigation or a trigger to stop.
9. Run a pre-mortem: "It is six months later and this failed. Why?" Write 3 to 5 plausible causes, and check whether the proposal handles each one.
10. Give the verdict.
    - Ready: clear framing, alternatives weighed, key assumptions tested or cheap to test, an owner and a stop trigger exist.
    - Needs work: something above is missing in a way that matters for the stakes.
    List the fixes in order of importance, each one small and specific.

## Output format

```
# Decision check: <short name>
Decision: We will <X> in order to <Y>, by <date>.
Decider: <name>   Reversibility: <easy | costly | one-way>   Stakes: <summary>

## Verdict: <Ready | Needs work>
<2 to 3 sentences on why>

## Review
| Area | Status | Finding |
| --- | --- | --- |
| Framing | <ok | gap> | <finding> |
| Options | <ok | gap> | <finding> |
| Evidence | <ok | gap> | <finding> |
| Assumptions | <ok | gap> | <finding> |
| Ownership | <ok | gap> | <finding> |
| Risks | <ok | gap> | <finding> |

## Key assumptions
1. <assumption> (tested: <yes | no>, cheapest test: <test>)

## Pre-mortem
- <failure cause> -> handled: <yes | no>

## Fixes before deciding
1. <specific fix>
```

## Checklist

- The decision is restated in one sentence.
- "Do nothing" was considered, or its absence is flagged.
- Each finding points to text in the proposal or to a missing part.
- The verdict follows from the findings and the stakes.
- The fixes are specific actions, not general advice.
- The review gives your honest view. If the decision looks wrong, it says so and why.

## Pitfalls

- A bad outcome does not prove a bad decision. Judge the process and the information that was available.
- Do not demand a full analysis for a cheap choice that is easy to undo.
- Do not invent data to support or attack the proposal.
- A decision without a stop trigger tends to continue after it stops working. Ask for one.
