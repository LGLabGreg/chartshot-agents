# A chart in an HTML email

Writes an email with a bar chart in an `<img>` tag. It needs Node 20 or later and no packages.

![Bar chart: 1,042 signups this week, most on Friday with 204](chart.png)

## Run it

```bash
git clone https://github.com/LGLabGreg/chartshot-agents
cd chartshot-agents/recipes/html-email
npm start
```

It writes `email.html`. Open it in a browser, or send its HTML with your email provider.

## Images are cached

Gmail and Outlook.com fetch an image through their own servers and can keep a copy. The chart's data is in its URL, so new numbers make a new URL, and nobody sees last week's chart in this week's email.

## Use your key

Charts drawn without a key have a small Chartshot badge. A paid plan's key removes it. Run `npm install chartshot`, set `CHARTSHOT_SECRET_KEY` and `CHARTSHOT_PUBLIC_ID` from your [dashboard](https://chartshot.dev/dashboard/keys), and change the line that makes the URL:

```js
import { Charts } from "chartshot";

const charts = new Charts();
const url = charts.signUrl(spec, { expiresIn: null });
```

`expiresIn: null` keeps the chart working for as long as the email is kept. Leave it out and the URL stops after 90 days.

## Read more

[Charts in email](https://chartshot.dev/docs/email) covers sizes, alt text and dark mode.
