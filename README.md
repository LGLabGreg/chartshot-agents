# Chartshot for coding agents

A skill and a plugin that teach a coding agent to add chart images to emails, Slack messages, PDFs, link previews and reports, with [Chartshot](https://chartshot.dev). You don't need an account.

## Claude Code

The plugin has the skill and the Chartshot MCP server. Run this inside Claude Code 2.1.275 or later:

```text
/plugin install chartshot --marketplace LGLabGreg/chartshot-agents
```

## Other agents

This adds the skill alone to Codex, Grok Build (was Cursor), GitHub Copilot and [other agents that read skills](https://github.com/vercel-labs/skills):

```bash
npx skills add LGLabGreg/chartshot-agents
```

To add the MCP server too, follow [your app's steps](https://chartshot.dev/docs/mcp).

## Without a skill

If your agent only reads rules, copy one of these into your project:

- [`rules/AGENTS.md`](rules/AGENTS.md): add its text to your own `AGENTS.md`.
- [`rules/chartshot.mdc`](rules/chartshot.mdc): save it in `.cursor/rules/`.

## Then ask

"Add a chart of the last six months of MRR to our weekly email."

[What the plugin runs and sends](plugins/chartshot/README.md#what-it-runs-and-sends) is in its README.

## Recipes

[`recipes/`](recipes) has small projects to copy from: an email, a Slack message, a PDF, a link preview, a pull request comment and an agent, each with a chart.

## Licence

MIT
