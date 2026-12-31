# A chart in Slack

Slack loads the image from its URL, so there's no file to upload.

```js
const spec = {
  type: "bar",
  preset: "slack",
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    series: [{ name: "Deploys", values: [4, 7, 5, 9, 3] }],
  },
  options: { title: "Deploys this week" },
};

const c = Buffer.from(JSON.stringify(spec)).toString("base64url");
const url = `https://api.chartshot.dev/v1/chart?c=${c}`;

await fetch(process.env.SLACK_WEBHOOK_URL, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    text: "28 deploys this week",
    blocks: [
      { type: "image", image_url: url, alt_text: "Bar chart: 28 deploys this week, 9 on Thursday" },
    ],
  }),
});
```

- `alt_text` is required. `text` is what the notification shows.
- Slack refuses an `image_url` over 3,000 characters, which is about 2,200 bytes of spec JSON. Send fewer points, round the numbers, or use a key and `charts.create(spec)`, whose URL is short.
- The image must be PNG, JPEG or GIF, so leave the spec's `format` as it is.
- Don't send a test message to a real channel unless the person asked for it. Open the URL instead.
