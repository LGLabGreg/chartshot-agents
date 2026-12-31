import { writeFile } from "node:fs/promises";
import Anthropic from "@anthropic-ai/sdk";

const question =
  process.argv[2] ??
  "Draw our MRR this year as a line chart: Jan 39900, Feb 41300, Mar 42800, Apr 44100, May 45300, Jun 48200 dollars. Then say in one sentence how it's going.";

const client = new Anthropic();
const response = await client.beta.messages.create({
  model: "claude-opus-5-6",
  max_tokens: 16000,
  betas: ["mcp-client-2025-11-20"],
  mcp_servers: [{ type: "url", name: "chartshot", url: "https://api.chartshot.dev/mcp" }],
  tools: [
    {
      type: "mcp_toolset",
      mcp_server_name: "chartshot",
      default_config: { enabled: false },
      configs: { render_chart: { enabled: true } },
    },
  ],
  messages: [{ role: "user", content: question }],
});

for (const block of response.content) if (block.type === "text") console.log(block.text);

const drawn = response.content.findLast(
  (block) => block.type === "mcp_tool_result" && !block.is_error,
);
if (!drawn) throw new Error("The model didn't draw a chart.");
const { url, alt } = JSON.parse(drawn.content.at(-1).text);

const image = await fetch(url);
await writeFile("chart.png", Buffer.from(await image.arrayBuffer()));
console.log(`Wrote chart.png: ${alt}`);
