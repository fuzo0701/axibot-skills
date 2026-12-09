---
name: source-digest
description: Turn a set of sources (links, files, notes, pasted text) into a short evidence summary that lists each claim with its supporting source, evidence strength, conflicts and open questions. Use when the person asks to summarize research, compare what sources say, check how well a claim is supported, or build a fact base before writing.
---

# Source digest

Reduce a pile of sources to the claims that matter, and show how well each claim is supported.

## Inputs

- The question or topic the digest must answer. If the person did not say, ask one question: "What decision or question is this for?" If there is no answer, use the most common theme across the sources and say that you chose it.
- The sources: files, pasted text, notes, or pages that you read in this session. Give each source an ID (S1, S2, ...).
- Optional: a date cutoff, sources to trust more or less, a length limit.

If the person gives a link that you cannot open, list it under "Not read". Do not summarize a source from its title or address.

## Steps

1. Make a source list. For each source, record the ID, title, author or owner, date, type (primary data, peer-reviewed, official document, news, vendor material, opinion, personal notes), and whether you read it in full or in part.
2. Read each source and pull out the claims that bear on the question. Write each claim as one plain sentence. Keep numbers with their unit, date and scope exactly as the source states them.
3. Merge claims that say the same thing. Keep every source ID that supports the merged claim.
4. Rate the strength of each claim:
   - Strong: two or more independent sources agree, and at least one is primary or official.
   - Moderate: one reliable primary source, or several secondary sources that do not depend on each other.
   - Weak: one secondary source, an opinion, vendor material, or a source that gives no method.
   - Unverified: stated somewhere, but no source in the set supports it.
5. Find conflicts. When sources disagree, write both positions with their IDs and a likely reason (different dates, definitions, samples, or incentives). Do not pick a winner unless the evidence on one side is clearly stronger, and then say why.
6. List open questions: what the question needs that no source answers, and what kind of source could answer it.
7. Write a bottom line of 3 to 5 sentences that uses only Strong and Moderate claims. Mention a Weak claim only with its label.

## Output format

```
# Source digest: <topic>
Question: <question>
Sources read: <n> (full: <n>, partial: <n>)   Not read: <n>

## Bottom line
<3 to 5 sentences>

## Claims
| # | Claim | Sources | Strength | Notes |
| --- | --- | --- | --- | --- |
| 1 | <one sentence> | S1, S3 | Strong | <scope, date, caveat> |

## Conflicts
- <topic>: S2 says <x>; S4 says <y>. Likely reason: <reason>.

## Open questions
- <question> (could be answered by: <kind of source>)

## Sources
- S1: <title>, <author or owner>, <date>, <type>, read <full | partial>
- Not read: <link or file> (<reason>)
```

## Checklist

- Every claim has at least one source ID, or is labeled Unverified.
- Every number matches its source in value, unit, date and scope.
- Quotes are short, unchanged, in quotation marks, and carry a source ID.
- Every conflict shows both sides.
- The bottom line uses no Unverified claim.
- Sources that you did not open are listed as Not read.

## Pitfalls

- Two articles that repeat the same press release are one source, not two independent ones.
- Do not fill a gap with general knowledge without a label. Mark such context "(background, not from the sources)".
- Do not invent authors, dates, or page numbers. Write "unknown" instead.
- An old source can be right and still out of date. Note the date when the topic changes fast.
