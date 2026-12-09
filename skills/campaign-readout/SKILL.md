---
name: campaign-readout
description: Analyze a marketing campaign result table and report goal vs result, the funnel by stage, a channel and segment comparison, cost per result, a caution on statistical significance, and what to keep, stop and test next. Use when the person shares campaign, ad, email or A/B test results, or asks how a campaign did and what to do next.
---

# Campaign readout

Say whether the campaign met its goal, why, and what to do next, without reading too much into small numbers.

## Inputs

- The results table (CSV, spreadsheet, or pasted): rows per channel, segment, or variant, with the columns that exist, such as impressions, clicks, sign-ups, purchases, spend, and revenue.
- The goal: the main metric (for example qualified leads, purchases, or sign-ups) and its target. Ask if missing. Without a goal, report the results and say that no goal was given.
- The period, the attribution model (last click, first click, or platform-reported), and the currency.
- The test design, if any: control group, variant split, planned sample size.

Run the data-sanity skill first if it is available. At least check that each funnel stage is not larger than the stage before it, and that the totals match the sum of the rows.

## Steps

1. State goal vs result: main metric, target, actual, and percent of target. Add a one-word verdict: met, missed, or exceeded.
2. Build the funnel by stage (for example impressions, clicks, landing page views, sign-ups, purchases). Compute the conversion rate between each pair of stages, and find the stage with the largest drop.
3. Compare channels and segments on the same metrics: volume, conversion rates, cost per click, cost per result, revenue per result, and return on ad spend. Show each formula once (for example cost per result = spend / results).
4. Find the drivers: the channels or segments that delivered most of the results, and the ones that spent without results.
5. Apply a significance caution. For each difference between variants or segments, check the sample size. With fewer than about 100 conversions per group, say that the difference may be noise. If you run a test (for example a two-proportion z-test), show its inputs and result. If you do not, say so. Never call a result "significant" without a test.
6. Note the limits: attribution model, tracking gaps, a short period, seasonality, overlapping campaigns.
7. Recommend what to keep (it works and the evidence is enough), what to stop (it spends with poor results and the evidence is enough), and what to test next (a promising signal with too little data, or the weakest funnel stage). Each test has a hypothesis, a metric, and a rough sample size.

## Output format

```
# Campaign readout: <campaign>, <period>
Goal: <metric>, target <n>   Result: <n> (<percent> of target)   Verdict: <met | missed | exceeded>
Attribution: <model>   Currency: <code>

## Funnel
| Stage | Count | Rate from previous stage |
| --- | --- | --- |
Largest drop: <stage> to <stage>

## By channel or segment
| Channel | Spend | Results | Conv. rate | Cost per result | Revenue | ROAS |
| --- | --- | --- | --- | --- | --- | --- |
| Total | <sum> | <sum> | <rate> | <cost> | <sum> | <ratio> |

## Drivers
- <finding, with numbers>

## Confidence
- <comparison>: <n per group>, <test and result, or "not tested">, read as <likely real | may be noise>

## Limits
- <limit>

## Next
| Action | Item | Reason | Evidence |
| --- | --- | --- | --- |
| Keep | <channel> | <reason> | <strong | weak> |
| Stop | <channel> | <reason> | <strong | weak> |
| Test | <hypothesis> | metric: <metric>, sample: <n> | <strong | weak> |
```

## Checklist

- The totals row matches the sum of the channel rows.
- Each rate and cost shows its formula once and uses the right denominator.
- No difference is called significant without a stated test.
- Every recommendation names the evidence it rests on.
- Budget changes, pauses, and launches are recommendations only. The person makes them.

## Pitfalls

- Platform-reported conversions often count the same customer in more than one channel. Compare with one source of truth if one exists.
- Rates on tiny bases (3 of 5) look dramatic. Show the counts next to every rate.
- A cheap cost per click can hide a poor cost per result. Judge channels by the goal metric.
