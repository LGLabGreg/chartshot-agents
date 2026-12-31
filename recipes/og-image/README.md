# A chart as a link preview

A Next.js page whose `og:image` is a chart of its own numbers. It needs Node 20.9 or later.

![Area chart: MRR from Jan to Jun](chart.png)

## Run it

```bash
git clone https://github.com/LGLabGreg/chartshot-agents
cd chartshot-agents/recipes/og-image
npm install && npm start
```

Open http://localhost:3000 and look for `og:image` in the page's source. When someone shares the page on X, LinkedIn or Slack, that chart is the preview.

The spec is in `generateMetadata` in [`app/page.tsx`](app/page.tsx). Replace `getMrr` with your own query.

## Use your key

Charts drawn without a key have a small Chartshot badge. A paid plan's key removes it. Run `npm install chartshot`, set `CHARTSHOT_SECRET_KEY` and `CHARTSHOT_PUBLIC_ID` from your [dashboard](https://chartshot.dev/dashboard/keys), and change the line that makes the URL:

```js
import { Charts } from "chartshot";

const charts = new Charts();
const url = charts.signUrl(spec, { expiresIn: null });
```

`expiresIn: null` keeps the chart working for as long as the page does. Leave it out and the URL stops after 90 days.

## Read more

[Next.js OG images](https://chartshot.dev/docs/og-images) covers the preset and how to test a preview.
