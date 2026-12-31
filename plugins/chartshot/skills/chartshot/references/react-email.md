# A chart in React Email

React Email 6 has its components and `render` in the `react-email` package.

## Without a key

```tsx
import { Body, Html, Img, Text } from "react-email";

export default function WeeklyReport({ days, signups }: { days: string[]; signups: number[] }) {
  const spec = {
    type: "bar",
    preset: "email",
    data: { labels: days, series: [{ name: "Signups", values: signups }] },
    options: { title: "Weekly signups" },
  };
  const c = Buffer.from(JSON.stringify(spec)).toString("base64url");
  const total = signups.reduce((sum, n) => sum + n, 0);
  return (
    <Html>
      <Body>
        <Text>Here are this week's signups.</Text>
        <Img
          src={`https://api.chartshot.dev/v1/chart?c=${c}`}
          width="600"
          height="300"
          alt={`Bar chart: weekly signups, ${total} in total`}
          style={{ maxWidth: "100%", height: "auto" }}
        />
      </Body>
    </Html>
  );
}
```

The email shows the numbers it was sent with, because they're in the URL.

## With a key

On Pro and up, `ChartImage` from `chartshot/react` signs the URL and sets the width, height and alt text:

```tsx
<ChartImage charts={charts} spec={spec} style={{ maxWidth: "100%", height: "auto" }} />
```

`charts` is the `Charts` client from `SKILL.md`.

On the Free plan, or to keep the numbers out of the URL, store the chart before rendering the email and pass its URL in:

```tsx
const chart = await charts.create(spec);
const html = await render(<WeeklyReport chart={chart} />);
// In the email: <Img src={chart.url} width={chart.width} height={chart.height} alt={chart.alt} />
```

For confidential numbers, attach the image: `html-email.md` shows how.

## Check it

Render the email to HTML, open the `src` and look at the chart. Leave the spec's `background` alone: a transparent chart can't be read in an app that darkens the email.
