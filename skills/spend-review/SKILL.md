---
name: spend-review
description: Review expense or spending data (CSV or table) and report totals by category, vendor and month, outliers, duplicates, recurring charges, policy flags and savings ideas, with the arithmetic shown. Use when the person shares a card statement, an expense export, a ledger or a subscription list, or asks where the money goes or how to cut costs.
---

# Spend review

Show where the money went, what looks wrong, and where to save, with numbers that add up.

## Inputs

- The data: a CSV, a spreadsheet, or a pasted table. Needed columns: date, amount, and vendor or description. Helpful: category, currency, card or account, employee, project, status.
- The period and the currency to report in. If the data has several currencies and no rate is given, report each currency on its own. Do not convert with a guessed rate.
- The spending policy, if any: limits per item, banned categories, approval rules.
- The goal: tidy up, cut costs, prepare a budget, or check for errors.

Before the analysis, run the data-sanity skill if it is available. At least check the row count, empty amounts, and date formats.

## Steps

1. Load the data and state what you have: rows, date range, columns, currencies, and the sum of all amounts. Separate refunds and credits (negative amounts) from charges.
2. Normalize vendor names (for example "AMZN Mktp" and "Amazon" become "Amazon"). List the mapping you used.
3. If there is no category column, assign categories from vendor names and mark them "assigned". Keep an "Uncategorized" group. Do not force a fit.
4. Compute totals by category, by vendor (top 10), and by month, with each one's share of the total.
5. Reconcile: the sum of the category totals must equal the grand total. Show both numbers.
6. Find outliers: single charges far above the usual amount for that vendor or category (for example more than 3 times the median), and months far above the average. State the rule you used.
7. Find possible duplicates: same vendor and same amount within 3 days. Call them "possible", because some are real repeat purchases.
8. Find recurring charges: the same vendor at regular intervals. Compute the yearly cost (monthly amount x 12, or weekly amount x 52) and flag recent price changes.
9. Check the charges against the policy. Without a policy, skip this step and say so.
10. List savings ideas, each with an estimated yearly amount and its arithmetic. Mark an idea "check with the person" when it depends on use that you cannot see.

## Output format

```
# Spend review: <period>
Data: <n> rows, <first date> to <last date>, currency <code>
Total charges: <amount>   Refunds: <amount>   Net: <amount>

## By category
| Category | Amount | Share | Note |
| --- | --- | --- | --- |
| Total | <sum> | 100% | equals net: <yes | no> |

## Top vendors
| Vendor | Amount | Count | Share |
| --- | --- | --- | --- |

## By month
| Month | Amount | vs average |
| --- | --- | --- |

## Findings
| # | Type | Detail | Amount | Action |
| --- | --- | --- | --- | --- |
| 1 | Possible duplicate | <vendor>, <dates> | <amount> | confirm |

## Recurring charges
| Vendor | Interval | Amount | Yearly cost |
| --- | --- | --- | --- |

## Savings ideas
1. <idea>: <amount> x <n> = <yearly saving> (check with the person: <yes | no>)

## Method notes
- Vendor mapping: <list>
- Outlier rule: <rule>
- Assumptions: <list>
```

## Checklist

- The category totals add up to the grand total, and both numbers are shown.
- Every yearly cost and saving shows its arithmetic.
- Duplicates are called "possible" until the person confirms them.
- No currency was converted with a guessed rate.
- Categories that you assigned are marked "assigned".
- No payment, cancellation, refund, or dispute was started. Recommend; the person acts.

## Pitfalls

- A pending charge and its posted version look like a duplicate. Check the status column if there is one.
- An annual plan makes one month look like an outlier. Check the vendor before you call it unusual.
- Show at most the last 4 digits of any card or account number.
