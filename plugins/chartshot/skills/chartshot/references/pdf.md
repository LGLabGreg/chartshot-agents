# A chart in a PDF

Download the PNG at `scale: 3`, so it prints sharp, and put the bytes in the PDF. Then the PDF doesn't depend on a request while it's being made.

```js
const spec = {
  type: "line",
  width: 640,
  height: 320,
  scale: 3,
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr"],
    series: [{ name: "MRR", values: [38200, 41000, 44500, 48200] }],
  },
  options: { title: "MRR", yAxis: { format: "currency:USD" } },
};

const c = Buffer.from(JSON.stringify(spec)).toString("base64url");
const res = await fetch(`https://api.chartshot.dev/v1/chart?c=${c}&errors=status`);
if (!res.ok) throw new Error(`Chartshot: ${await res.text()}`);
const png = Buffer.from(await res.arrayBuffer());
```

With a key: `const { image: png } = await charts.render(spec);`

Then place it at the spec's size, not at its pixels:

- **HTML to PDF** (Puppeteer, Playwright): `<img src="data:image/png;base64,${png.toString("base64")}" width="640" height="320" alt="…">`
- **PDFKit**: `doc.image(png, { width: 468 })`
- **React PDF**: `<Image src={{ data: png, format: "png" }} style={{ width: 468 }} />`

468 points is the text width of a US Letter page with 1-inch margins. For A4 it's 451.

SVG text needs the chart's font on the machine that makes the PDF, so use PNG.
