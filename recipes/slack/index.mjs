const spec = {
  type: "bar",
  preset: "slack",
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    series: [
      { name: "Production", values: [14, 22, 18, 25, 11] },
      { name: "Preview", values: [61, 84, 72, 90, 47] },
    ],
  },
  options: { title: "Deploys this week", stacked: true, legend: "top" },
};

const c = Buffer.from(JSON.stringify(spec)).toString("base64url");
const url = `https://api.chartshot.dev/v1/chart?c=${c}`;

const production = spec.data.series[0].values.reduce((sum, n) => sum + n, 0);
const text = `${production} production deploys this week`;

const message = {
  text,
  blocks: [
    { type: "section", text: { type: "mrkdwn", text: `*${text}*` } },
    { type: "image", image_url: url, alt_text: `Stacked bar chart: ${text}, most on Thursday` },
  ],
};

const webhook = process.env.SLACK_WEBHOOK_URL;
if (webhook) {
  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
  });
  if (!res.ok) throw new Error(`Slack: ${res.status} ${await res.text()}`);
  console.log("Posted to Slack.");
} else {
  console.log(JSON.stringify(message, null, 2));
}
