Run node experiments/markers/compare.cjs at this branch tip with Node 24, Playwright and Chromium installed. The script extracts Timeline.cross from three git revisions. Use a full clone. The callback and pause fixtures do not simulate rendering.

Columns are marker count, direction, main, directional and adaptive in ns per traversal. The original run used headless Chromium 158.0.8127.0 on Linux. Median of nine batches after three warmups. The 32-marker cutoff is experimental. Full forward sweeps can regress.

```
12000 comparisons per candidate passed
158.0.8127.0
{
  total: -46000000,
  rows: [
    [ 8, 'reverse', 36, 18, 13 ],
    [ 8, 'forward', 24, 23, 20 ],
    [ 8, 'full reverse', 58, 37, 40 ],
    [ 8, 'full forward', 39, 38, 42 ],
    [ 64, 'reverse', 200, 100, 17 ],
    [ 64, 'forward', 140, 136, 18 ],
    [ 64, 'full reverse', 336, 256, 268 ],
    [ 64, 'full forward', 260, 260, 280 ],
    [ 1024, 'reverse', 2908, 1483, 21 ],
    [ 1024, 'forward', 2208, 2225, 21 ],
    [ 1024, 'full reverse', 5200, 3833, 4142 ],
    [ 1024, 'full forward', 4092, 4008, 4317 ]
  ]
}

```
