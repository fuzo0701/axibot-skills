---
name: data-sanity
description: Check a dataset before analysis for schema, row counts, missing values, duplicates, value ranges, units, dates and time zones, and join keys, and report the findings in a table with severity and fix. Use before any analysis, dashboard or report on a CSV, spreadsheet, export or query result, or when numbers look wrong.
---

# Data sanity

Find the problems in the data before they turn into wrong conclusions.

## Inputs

- The dataset (file, table, or query result) and where it came from: system, export date, filters used.
- What the analysis will do with it. This decides which checks matter most.
- A data dictionary or an expected schema, if one exists.
- For joins: the other tables and the expected key.

If the file is too large to read in full, read the header and samples from the start, middle and end, and compute counts over the whole file with a tool if you can run one. Say which checks covered the whole file and which used a sample.

## Steps

1. Schema: list each column with its inferred type, example values, and the share of empty values. Compare with the expected schema if there is one. Flag columns with mixed types, such as numbers stored as text or several date formats.
2. Row count: report it, and compare it with an expected count or a source total if known. Look for header rows repeated inside the data, blank rows, and summary rows ("Total") at the end.
3. Keys and duplicates: find the column or columns that should be unique. Count exact duplicate rows and duplicate keys, and show 3 examples.
4. Missing values: per column, count empty cells, null-like strings ("N/A", "-", "null", "0000-00-00"), and zeros where zero is unlikely.
5. Ranges: for numbers, report min, max, and median. Flag negatives where they are impossible, extreme values, and placeholders such as 999 or -1. For categories, list the distinct values and look for typos and case variants.
6. Units and currency: check that each column has one unit (cents or dollars, kg or g, a percent as 0.15 or 15). Look for a unit column, or a jump in magnitude between rows.
7. Dates and time zones: check the format, the range (no future dates, no dates before the system existed), the time zone or UTC offset, and daylight-saving gaps. Check that the period is complete, with no missing days or months.
8. Joins: check the key match rate in both directions, the format of the keys (leading zeros, spaces, case), and one-to-many matches that would multiply rows.
9. Rate each finding. High: it would change the conclusion. Medium: it would distort some numbers. Low: cosmetic. Propose a fix, and say whether the fix needs the data owner.
10. Give a go or no-go for the planned analysis.

## Output format

```
# Data sanity: <dataset>
Source: <system, export date, filters>   Rows: <n>   Columns: <n>
Coverage: <full file | sample of <n> rows> for <checks>

## Verdict: <Go | Go with fixes | No-go>
<1 to 2 sentences>

## Schema
| Column | Type | Empty % | Examples | Note |
| --- | --- | --- | --- | --- |

## Findings
| # | Severity | Check | Finding | Evidence | Fix | Needs owner |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | High | Duplicates | <n> duplicate order IDs | rows <a>, <b>, <c> | keep latest by <column> | no |

## Not checked
- <check and reason>
```

## Checklist

- Every finding has evidence: counts, row numbers, or examples.
- Severity is tied to the planned analysis.
- The coverage, full file or sample, is stated for each check.
- The source data is unchanged. Fixed data goes to a new file, and only after the person agrees.
- Nothing is called clean that was not checked.

## Pitfalls

- Spreadsheet programs change data silently: they drop leading zeros, turn long IDs into scientific notation, and swap day and month. Check for these.
- An empty cell and a zero mean different things. Do not fill one with the other.
- Personal data stays in the workspace. Show only the examples you need, and mask them.
