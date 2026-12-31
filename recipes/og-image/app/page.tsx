import type { Metadata } from "next";

/** Replace this with a query for your own numbers. */
async function getMrr() {
  return {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    values: [39900, 41300, 42800, 44100, 45300, 48200],
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const { months, values } = await getMrr();
  const spec = {
    type: "area",
    preset: "og",
    data: { labels: months, series: [{ name: "MRR", values }] },
    options: {
      title: "Monthly recurring revenue",
      yAxis: { format: "currency:USD" },
      locale: "en-US",
    },
  };
  const c = Buffer.from(JSON.stringify(spec)).toString("base64url");
  const url = `https://api.chartshot.dev/v1/chart?c=${c}`;
  const alt = `Area chart: MRR from ${months[0]} to ${months.at(-1)}`;
  return {
    title: "Our revenue",
    openGraph: { images: [{ url, width: 2400, height: 1260, alt }] },
    twitter: { card: "summary_large_image", images: [{ url, alt }] },
  };
}

export default async function Page() {
  const { values } = await getMrr();
  return <h1>MRR is ${values.at(-1)?.toLocaleString("en-US")}</h1>;
}
