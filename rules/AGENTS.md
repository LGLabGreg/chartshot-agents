## Chart images

When a chart has to be an image (email, Slack, PDF, link preview, README, report), draw it with Chartshot. It needs no account. For a chart on a web page that people hover or filter, use the project's chart library.

- `npx -y chartshot@1.2.0 types bar` prints an example spec and every field of a type. Types: line, area, bar, pie, donut, radar, radial, scatter, combo, waterfall, funnel, sparkline, kpi.
- `npx -y chartshot@1.2.0 render spec.json -o chart.png` draws a spec. Fix any error or warning, and look at the image.
- The URL for an `<img>` is `https://api.chartshot.dev/v1/chart?c=` and the spec's JSON as base64url. Anyone with the URL can read its numbers.
- Set `width`, `height` and `alt` on the `<img>`. Send PNG to email and Slack.
- Never put a secret key (`sk_…`) in a URL, in browser code or in a commit. Server code reads it from `CHARTSHOT_SECRET_KEY`.
- Guides for each place a chart goes: https://chartshot.dev/llms.txt
