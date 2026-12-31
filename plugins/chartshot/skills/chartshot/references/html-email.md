# A chart in an HTML email

```js
const spec = {
  type: "bar",
  preset: "email",
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    series: [{ name: "Signups", values: [12, 30, 21, 44, 38] }],
  },
  options: { title: "Weekly signups" },
};

const c = Buffer.from(JSON.stringify(spec)).toString("base64url");
const url = `https://api.chartshot.dev/v1/chart?c=${c}`;
const alt = "Bar chart: weekly signups, highest on Thursday with 44";

const html = `<img src="${url}" width="600" height="300" alt="${alt}" style="display: block; max-width: 100%; height: auto;">`;
```

In a template that isn't JavaScript, encode the JSON as UTF-8, then as base64url without `=` padding.

Escape the alt text if it holds names or labels from your data.

With a key, use a stored chart. Its URL is short and holds no numbers:

```js
const { url, width, height, alt } = await charts.create(spec);
```

## Confidential numbers

Any chart URL opens for whoever it's forwarded to. Draw the image with a key and attach it instead:

```js
const { image, alt } = await charts.render(spec);

await transport.sendMail({
  html: `<img src="cid:chart" width="600" height="300" alt="${alt}">`,
  attachments: [{ filename: "chart.png", content: Buffer.from(image), cid: "chart" }],
});
```

This is Nodemailer. Resend calls the field `contentId`. Don't use a `data:` URL, because Gmail doesn't show it.

## Check it

- Open the `src` and look at the chart.
- Keep the format PNG and leave the spec's `background` alone, so the chart reads the same when an app darkens the email.
- Many apps hide images until the reader allows them, so put the main number in the text too.
