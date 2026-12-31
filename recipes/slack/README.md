# A chart in a Slack message

Posts a stacked bar chart in a Block Kit image block. It needs Node 20 or later and no packages.

![Stacked bar chart: 90 production deploys this week, most on Thursday](chart.png)

## Run it

```bash
git clone https://github.com/LGLabGreg/chartshot-agents
cd chartshot-agents/recipes/slack
npm start
```

It prints the message. To post it, make an [incoming webhook](https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks) and run it again:

```bash
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/... npm start
```

Slack refuses an image URL over 3,000 characters, which leaves room for about 2,200 bytes of spec.

## Use your key

Charts drawn without a key have a small Chartshot badge. A paid plan's key removes it. Run `npm install chartshot`, set `CHARTSHOT_SECRET_KEY` and `CHARTSHOT_PUBLIC_ID` from your [dashboard](https://chartshot.dev/dashboard/keys), and change the line that makes the URL:

```js
import { Charts } from "chartshot";

const charts = new Charts();
const url = charts.signUrl(spec, { expiresIn: null });
```

`expiresIn: null` keeps the chart working for as long as the message is kept. Leave it out and the URL stops after 90 days.

## Read more

[Charts in Slack](https://chartshot.dev/docs/slack) covers the image block and long URLs.
