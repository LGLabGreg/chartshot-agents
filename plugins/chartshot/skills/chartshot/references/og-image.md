# A chart as a link preview

The chart's URL is the page's Open Graph image. This is a Next.js App Router page:

```tsx
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const spec = {
    type: "line",
    preset: "og",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr"],
      series: [{ name: "MRR", values: [38200, 41000, 44500, 48200] }],
    },
    options: { title: "MRR", yAxis: { format: "currency:USD" } },
  };
  const c = Buffer.from(JSON.stringify(spec)).toString("base64url");
  const url = `https://api.chartshot.dev/v1/chart?c=${c}`;
  const alt = "Line chart: MRR rose from $38,200 in January to $48,200 in April";
  return {
    openGraph: { images: [{ url, width: 2400, height: 1260, alt }] },
    twitter: { card: "summary_large_image", images: [{ url, alt }] },
  };
}
```

On any other site, write the tags. Escape `&` in the URL as `&amp;`:

```html
<meta property="og:image" content="https://api.chartshot.dev/v1/chart?c=…" />
<meta property="og:image:width" content="2400" />
<meta property="og:image:height" content="1260" />
<meta property="og:image:alt" content="Line chart: MRR rose from $38,200 to $48,200" />
<meta name="twitter:card" content="summary_large_image" />
```

- The size here is the PNG's, 2400 × 1260: the `og` preset at a `scale` of 2.
- Anyone can read a link preview, so its numbers are public.
- X, LinkedIn and Slack keep the image they first loaded. When the numbers change, the URL changes with them, but a link already shared can show the old chart for days.
