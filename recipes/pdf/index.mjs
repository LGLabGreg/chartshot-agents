import { createWriteStream } from "node:fs";
import { finished } from "node:stream/promises";
import { PDFDocument } from "pdfkit";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const usd = { yAxis: { format: "currency:USD" }, locale: "en-US" };

const charts = [
  {
    type: "line",
    data: {
      labels: months,
      series: [{ name: "MRR", values: [39900, 41300, 42800, 44100, 45300, 48200] }],
    },
    options: { title: "Monthly recurring revenue", ...usd },
  },
  {
    type: "bar",
    data: {
      labels: months,
      series: [
        { name: "Starter", values: [8100, 8300, 8600, 8900, 9100, 9600] },
        { name: "Pro", values: [19800, 20500, 21200, 21900, 22600, 24100] },
        { name: "Team", values: [12000, 12500, 13000, 13300, 13600, 14500] },
      ],
    },
    options: { title: "Revenue by plan", stacked: true, ...usd },
  },
  {
    type: "bar",
    data: {
      labels: ["Search", "Direct", "Social", "Referral", "Email"],
      series: [{ name: "Visitors", values: [38100, 21300, 12700, 8200, 4300] }],
    },
    options: {
      title: "Visitors by source in June",
      horizontal: true,
      xAxis: { format: "compact" },
    },
  },
];

/** The chart's PNG, with three pixels for each point so it prints sharp. */
async function draw(spec) {
  const sized = { ...spec, width: 600, height: 260, scale: 3 };
  const c = Buffer.from(JSON.stringify(sized)).toString("base64url");
  const res = await fetch(`https://api.chartshot.dev/v1/chart?c=${c}&errors=status`);
  if (!res.ok) throw new Error(`Chartshot: ${await res.text()}`);
  return Buffer.from(await res.arrayBuffer());
}

const images = await Promise.all(charts.map(draw));

const margin = 54;
const doc = new PDFDocument({ size: "A4", margin, info: { Title: "June 2026 report" } });
const file = doc.pipe(createWriteStream("report.pdf"));

doc.fontSize(20).text("June 2026 report").moveDown(0.3);
doc.fontSize(11).text("MRR reached $48,200, up 6.4% on May. Pro brought in half of it.").moveDown();
for (const image of images) doc.image(image, { width: doc.page.width - 2 * margin }).moveDown(0.8);
doc.end();

await finished(file);
console.log("Wrote report.pdf.");
