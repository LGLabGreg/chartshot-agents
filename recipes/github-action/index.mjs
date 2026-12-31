import { writeFile } from "node:fs/promises";

// Replace these with what your build measures.
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const customers = [651, 680, 706, 738, 759, 800];

const spec = {
  type: "line",
  width: 800,
  height: 300,
  data: { labels: months, series: [{ name: "Customers", values: customers }] },
  options: { title: "Customers", yAxis: { format: "number" } },
};

const c = Buffer.from(JSON.stringify(spec)).toString("base64url");
const url = `https://api.chartshot.dev/v1/chart?c=${c}`;
const text = `${customers.at(-1)} customers in ${months.at(-1)}, up from ${customers[0]} in ${months[0]}`;

const comment = `${text}\n\n<img src="${url}" width="800" height="300" alt="Line chart: ${text}">\n`;

await writeFile("comment.md", comment);
console.log("Wrote comment.md.");
