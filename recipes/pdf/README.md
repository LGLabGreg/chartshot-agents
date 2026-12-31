# Charts in a PDF report

Makes a one-page A4 report with three charts, using [PDFKit](https://pdfkit.org). It needs Node 20 or later.

![A PDF page with three charts: monthly recurring revenue, revenue by plan and visitors by source](report.png)

## Run it

```bash
git clone https://github.com/LGLabGreg/chartshot-agents
cd chartshot-agents/recipes/pdf
npm install && npm start
```

It writes `report.pdf`. The charts are PNGs with three pixels for each point, so they print sharp, and the PDF holds them, so it works offline.

## Use your key

Charts drawn without a key have a small Chartshot badge. A paid plan's key removes it. Run `npm install chartshot`, set `CHARTSHOT_SECRET_KEY` from your [dashboard](https://chartshot.dev/dashboard/keys), and change `draw`:

```js
import { Charts } from "chartshot";

const charts = new Charts();

async function draw(spec) {
  const { image } = await charts.render({ ...spec, width: 600, height: 260, scale: 3 });
  return Buffer.from(image);
}
```

## Read more

[Charts in a PDF](https://chartshot.dev/docs/pdf) has the same steps for HTML to PDF, React PDF and Python.
