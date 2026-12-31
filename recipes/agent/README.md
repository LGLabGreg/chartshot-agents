# A model that draws charts

Claude calls Chartshot's MCP server from the Messages API, draws a chart and says what it shows. It needs Node 20 or later and a Claude API key.

![Line chart: MRR this year, from $39,900 in Jan to $48,200 in Jun](chart.png)

## Run it

```bash
git clone https://github.com/LGLabGreg/chartshot-agents
cd chartshot-agents/recipes/agent
npm install && ANTHROPIC_API_KEY=sk-ant-... npm start
```

It prints the answer and writes `chart.png`. One run costs a few cents of Claude usage. To ask for something else:

```bash
npm start -- "Draw our signups this week as bars: Mon 142, Tue 168, Wed 155, Thu 189, Fri 204"
```

Only `render_chart` is turned on. The server's other tools save charts to an account.

## Use your key

Charts drawn without a key have a small Chartshot badge, and everyone's agents share one allowance. Add a key from your [dashboard](https://chartshot.dev/dashboard/keys) to draw on your own, and a paid plan removes the badge:

```js
mcp_servers: [
  {
    type: "url",
    name: "chartshot",
    url: "https://api.chartshot.dev/mcp",
    authorization_token: process.env.CHARTSHOT_SECRET_KEY,
  },
],
```

## Read more

[MCP for AI assistants](https://chartshot.dev/docs/mcp) lists the tools and the apps that can use them.
