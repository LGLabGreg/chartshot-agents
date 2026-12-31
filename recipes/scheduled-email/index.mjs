import { writeFile } from "node:fs/promises";

// Replace this with a query for your own numbers.
const mrr = [39900, 41300, 42800, 44100, 45300, 48200];

const value = mrr.at(-1);
const change = value / mrr.at(-2) - 1;

const spec = {
  type: "kpi",
  data: { label: "Monthly recurring revenue", value, delta: change, trend: mrr },
  options: { valueFormat: "currency:USD", deltaFormat: "percent", locale: "en-US" },
};

const c = Buffer.from(JSON.stringify(spec)).toString("base64url");
const url = `https://api.chartshot.dev/v1/chart?c=${c}`;

const usd = value.toLocaleString("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const subject = `MRR is ${usd}`;
const alt = `${subject}, ${(change * 100).toFixed(1)}% on last month`;
const html = `<p>${alt}.</p>
<img src="${url}" width="300" height="150" alt="${alt}" style="display: block;">
`;

const { RESEND_API_KEY, EMAIL_FROM, EMAIL_TO } = process.env;
if (RESEND_API_KEY) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: EMAIL_FROM, to: EMAIL_TO, subject, html }),
  });
  if (!res.ok) throw new Error(`Resend: ${res.status} ${await res.text()}`);
  console.log(`Sent to ${EMAIL_TO}.`);
} else {
  await writeFile("email.html", html);
  console.log("Wrote email.html. Set RESEND_API_KEY, EMAIL_FROM and EMAIL_TO to send it.");
}
