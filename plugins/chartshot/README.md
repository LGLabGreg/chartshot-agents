# Chartshot plugin

Ask your agent for a chart in an email, a Slack message, a PDF, a link preview or a report. It writes a JSON spec, and [Chartshot](https://chartshot.dev) draws the image. You don't need an account.

For example: "Add a chart of the last six months of MRR to our weekly email."

## Install

Run this inside Claude Code 2.1.275 or later:

```text
/plugin install chartshot --marketplace LGLabGreg/chartshot-agents
```

## What's in it

- **A skill**, `chartshot`, with how to pick a chart type, write the spec and place the image, and an example each for React Email, HTML email, Slack, PDFs and link previews.
- **The Chartshot MCP server** at `https://api.chartshot.dev/mcp`, which draws charts in the conversation. It works without signing in. Sign in to save charts at short URLs and use your own themes.

## What it runs and sends

- The skill has your agent run the [`chartshot`](https://www.npmjs.com/package/chartshot) command line with `npx`, at the exact version the skill names. Your agent asks before it runs a command, unless you've allowed it.
- To draw a chart, the command line and the MCP server send the chart's spec, with its numbers and labels, to `api.chartshot.dev`. A chart URL made without a key holds those numbers, so anyone with the URL can read them.
- Nothing else is sent, and there is no telemetry. See the [privacy policy](https://chartshot.dev/privacy).

If you have a Chartshot key, the code your agent writes reads it from `CHARTSHOT_SECRET_KEY` on your server. The plugin doesn't need one.

## Licence

MIT
