import { writeFile } from "node:fs/promises";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const signups = [142, 168, 155, 189, 204, 96, 88];
const total = signups.reduce((sum, n) => sum + n, 0);

const spec = {
  type: "bar",
  preset: "email",
  data: { labels: days, series: [{ name: "Signups", values: signups }] },
  options: { title: "Signups this week", valueLabels: true, grid: false, yAxis: { hidden: true } },
};

const c = Buffer.from(JSON.stringify(spec)).toString("base64url");
const url = `https://api.chartshot.dev/v1/chart?c=${c}`;
const alt = `Bar chart: ${total} signups this week, most on Friday with ${Math.max(...signups)}`;

const html = `<!doctype html>
<html lang="en">
  <body style="margin: 0; padding: 24px; font-family: Arial, sans-serif; color: #18181b;">
    <p>${total} people signed up this week.</p>
    <img src="${url}" width="600" height="300" alt="${alt}" style="display: block; max-width: 100%; height: auto;">
  </body>
</html>
`;

await writeFile("email.html", html);
console.log("Wrote email.html. Open it in a browser, or send its HTML with your email provider.");
