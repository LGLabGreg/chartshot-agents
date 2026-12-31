# A chart in a pull request comment

A GitHub Action that comments on each pull request with a chart, and updates the same comment on the next push. It needs no packages.

![Line chart: 800 customers in Jun, up from 651 in Jan](chart.png)

## Run it

```bash
git clone https://github.com/LGLabGreg/chartshot-agents
cd chartshot-agents/recipes/github-action
npm start
```

It writes `comment.md`, the comment's text. To use it in your repository:

1. Copy `index.mjs` to `.github/chart/index.mjs`, and replace its numbers with what your build measures.
2. Copy `chart.yml` to `.github/workflows/chart.yml`.
3. Open a pull request.

GitHub gives pull requests from forks a read-only token, so the comment only works on branches of the same repository.

To post to a Slack channel instead, run the [Slack recipe](../slack) in the workflow with `SLACK_WEBHOOK_URL` as a secret.

## Use your key

Charts drawn without a key have a small Chartshot badge. A paid plan's key removes it. Add `CHARTSHOT_SECRET_KEY` and `CHARTSHOT_PUBLIC_ID` from your [dashboard](https://chartshot.dev/dashboard/keys) as repository secrets, pass them to the `node` step as `env`, add `- run: npm install chartshot` before it, and change the line that makes the URL:

```js
import { Charts } from "chartshot";

const charts = new Charts();
const url = charts.signUrl(spec, { expiresIn: null });
```

`expiresIn: null` keeps the chart working for as long as the comment is kept. Leave it out and the URL stops after 90 days.

## Read more

[Quick start](https://chartshot.dev/docs) explains the spec and the URL.
