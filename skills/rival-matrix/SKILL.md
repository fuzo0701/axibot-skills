---
name: rival-matrix
description: Compare competitors or alternatives on chosen criteria in a matrix where every cell has evidence, then show the gaps and what the comparison means for the person's decision. Use when the person asks to compare products, vendors, tools or companies, to map a competitive landscape, or to choose between options.
---

# Rival matrix

Build a comparison that a reader can check cell by cell, and end with what it means.

## Inputs

- The subject: the person's own product or need, if there is one. It becomes the "Us" column.
- The options to compare. If the person gave none, propose 3 to 5, mark them "proposed", and ask the person to confirm before deep work.
- The criteria. If none are given, propose 5 to 8 that fit the decision (for example price model, target customer, core features, integrations, deployment, support, data location, maturity) and ask the person to confirm or edit them.
- The decision this serves (buy, build, position, price, enter a market). It decides which criteria weigh most.
- Sources: files, notes, and pages read in this session, each with its date.

## Steps

1. Fix the list of options and criteria. Define each criterion in one line, so that two people would fill it in the same way. State the unit (for example "list price per user per month, USD").
2. If it helps the decision, give each criterion a weight from 1 to 3. Show the weights. Do not hide them inside a score.
3. Fill each cell from evidence. Write the fact in short form and mark it:
   - (S#) a fact from a source.
   - (inferred) your reading of indirect evidence. Say in the notes what it rests on.
   - (unknown) no evidence found. Do not guess.
4. Record the date of facts that change over time, such as prices and plan limits.
5. Find the gaps: criteria where every option is weak (open space), criteria where the subject trails, and cells that stay unknown.
6. Write the so-what: 3 to 5 points that tie the matrix to the decision. Each point names the cells it rests on.
7. If the person asks for a score, compute it from the weights and ratings, show the arithmetic, and say that the score is only as good as the ratings.

## Output format

```
# Rival matrix: <market or decision>
Decision: <what this comparison serves>
As of: <date>

## Criteria
| Criterion | Definition and unit | Weight |
| --- | --- | --- |

## Matrix
| Criterion | <Us> | <Option A> | <Option B> | <Option C> |
| --- | --- | --- | --- | --- |
| <criterion> | <fact> (S1) | <fact> (inferred) | (unknown) | <fact> (S3) |

## Gaps
- Open space: <criterion where no option is strong>
- We trail on: <criterion> (cells: <list>)
- Unknown cells to research: <list>

## So what
1. <point> (based on: <cells>)

## Sources
- S1: <title or file>, <owner>, <date>
```

## Checklist

- Every cell has a source ID, (inferred), or (unknown).
- No price, number, or customer name is invented.
- Every criterion has a definition and a unit.
- Weights, if used, are visible, and any score shows its arithmetic.
- Every so-what point refers to specific cells.
- Proposed options and criteria are confirmed by the person or still labeled "proposed".

## Pitfalls

- A marketing page describes intent, not delivery. Label such evidence "vendor claim".
- Do not compare the free tier of one option with the paid tier of another without saying so.
- A check mark hides quality. When depth matters, add a note on limits.
- Hold the person's own product to the same standard of evidence as the rivals.
