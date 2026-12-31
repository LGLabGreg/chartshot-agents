# A KPI chart, emailed every Monday

Sends an email with this month's MRR as a KPI chart, on a schedule. It needs Node 20 or later and no packages.

![MRR is $48,200, 6.4% on last month](chart.png)

## Run it

```bash
git clone https://github.com/LGLabGreg/chartshot-agents
cd chartshot-agents/recipes/scheduled-email
npm start
```

It writes `email.html`. To send it with [Resend](https://resend.com), run it again with your key and addresses:

```bash
RESEND_API_KEY=re_... EMAIL_FROM=you@your-domain.com EMAIL_TO=team@your-domain.com npm start
```

## Put it on a schedule

With GitHub Actions, copy `index.mjs` to `.github/scheduled-email/index.mjs` and `schedule.yml` to `.github/workflows/`. Add `RESEND_API_KEY` as a secret, and `EMAIL_FROM` and `EMAIL_TO` as variables. It runs on Mondays at 08:00 UTC.

With cron, put the three variables at the top of your crontab and add this line:

```text
0 8 * * 1 node /path/to/scheduled-email/index.mjs
```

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
