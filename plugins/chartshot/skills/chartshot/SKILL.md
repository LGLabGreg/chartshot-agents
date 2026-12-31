---
name: chartshot
description: "Use when adding a chart image to code or a file: an email, Slack message, PDF, link preview, README or report. Has the Chartshot URL, CLI and SDK. Not for interactive web charts."
---

# Chartshot

Chartshot draws a chart image from a JSON spec. It needs no account. For a web page where people hover or filter, use the project's own chart library instead.

## Steps

1. Pick a type from the table below.
2. Run `npx -y chartshot@1.2.0 types <type>`. It prints an example spec and every field the type takes.
3. Write the spec, then run `npx -y chartshot@1.2.0 render spec.json -o chart.png`. Fix any error or warning it prints. Open the image and check that a reader can tell what each number is.
4. Read the reference for where the chart goes, and copy its example:
   - React Email: `references/react-email.md`
   - HTML email: `references/html-email.md`
   - Slack: `references/slack.md`
   - PDF: `references/pdf.md`
   - Link preview (OG image): `references/og-image.md`

Steps 2 to 4 need no Chartshot connector. If its tools are connected, `render_chart` shows a chart in the conversation.

For a README or a report, save the image next to the document and link to the file.

## Pick a type

| To show                           | Type                                           |
| --------------------------------- | ---------------------------------------------- |
| A trend over time                 | `line`, or `area` when volume matters          |
| Categories compared               | `bar`, with `horizontal: true` for long labels |
| Parts of a total over time        | `bar` or `area` with `stacked: true`           |
| Shares over time                  | `bar` or `area` with `stacked: "percent"`      |
| Shares of one total, up to 6      | `donut` or `pie`                               |
| Two measures with different units | `combo`                                        |
| One number and its change         | `kpi`                                          |
| Progress to a goal                | `radial` with `max`                            |
| How a total changed, step by step | `waterfall`                                    |
| How many get through each step    | `funnel`                                       |
| Scores on several measures        | `radar`                                        |
| How two measures relate           | `scatter`                                      |
| A trend beside text               | `sparkline`                                    |

## Write the spec

```json
{
  "type": "line",
  "preset": "email",
  "data": {
    "labels": ["Jan", "Feb", "Mar", "Apr"],
    "series": [{ "name": "MRR", "values": [38200, 41000, 44500, 48200] }]
  },
  "options": { "title": "MRR", "yAxis": { "format": "currency:USD" } }
}
```

- `preset` sets the size: `email` 600 × 300, `slack` 800 × 400, `og` 1200 × 630, `square` 1080 × 1080. Or set `width` and `height`. The PNG has twice as many pixels, because `scale` is 2.
- `null` in `values` is a gap. Don't write 0 for a missing number.
- `format` on `xAxis` and `yAxis` takes `number`, `compact` (1.2k), `percent` (send 0.124 for 12.4%) or `currency:USD`. For labels such as `2026-11-05`, set the x axis to `date:d MMM`.
- A `horizontal` bar has its values on `xAxis`, so its format and `label` go there.
- `"locale": "en-US"` in `options` writes dollars as $ and not US$, because the default is British.
- `references` draws a goal line, `[{ "y": 50000, "label": "Goal" }]`, or a shaded range, `[{ "x": ["Nov", "Jan"], "label": "Price test" }]`. `annotations` points a note at a value, `[{ "x": "Jan", "label": "Team plan launched" }]`. Both go in `options` of `line`, `area`, `bar`, `combo` and `scatter`.
- `theme`, such as `ocean`, and `"mode": "dark"` go beside `type`, not in `options`.
- For charts in the project's own colours, run `npx chartshot theme import <its globals.css>`, or call `save_theme` with the file's text as `tokens`. Use the id it returns as `theme`. With no key, add `--dry-run` and use the theme it prints. Tell the person about any colour it warns about before changing it.

## Get a URL

Without a key, the URL holds the spec:

```js
const c = Buffer.from(JSON.stringify(spec)).toString("base64url");
const url = `https://api.chartshot.dev/v1/chart?c=${c}`;
```

The image has a small Chartshot badge, and anyone with the URL can read its numbers. The spec can be about 6,000 bytes of JSON.

Use a key only when the numbers are private, the badge has to go or the spec is too long. The person creates one at https://chartshot.dev/dashboard/keys. Install `chartshot` and use it on the server:

```js
import { Charts } from "chartshot";

const charts = new Charts({
  secretKey: process.env.CHARTSHOT_SECRET_KEY,
  publicId: process.env.CHARTSHOT_PUBLIC_ID, // only signUrl needs it
});

const { url, width, height, alt } = await charts.create(spec); // stored, with a short URL
const signed = charts.signUrl(spec); // Pro and up, works for 90 days
const { image } = await charts.render(spec); // the bytes, to attach or save
```

Every chart URL opens for anyone who has it. A signed URL also holds the numbers, and a stored chart's doesn't. When nobody else may see the chart, `render` it and attach the image or save it where your own access rules apply.

## Rules

- Never put a secret key (`sk_…`) in a URL, in browser code or in a file you commit. Read it from the environment, and don't ask for it in the chat.
- Set `width`, `height` and `alt` on every `<img>`. Use the spec's size, not the PNG's pixels. The alt text says what the chart shows.
- Send PNG to email and Slack. They don't all show SVG or WebP.
- Email apps and link previews keep a copy of an image. For new numbers, use a new URL.
- On a page or a README with a dark theme, add a second image with `"mode": "dark"` in a `<picture>`. Email needs only the light one.
- A URL with a mistake in its spec draws an image of the error, with status 200. Add `&errors=status` in code that downloads the image, so it fails instead.
