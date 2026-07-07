---
title: 'New: Connect Coding Agents to LLM & MCP Gateways in 45 seconds'
date: '2026-07-07'
author: 'Joey Orlando'
description: 'Archestra 1.3 lets every engineer wire their coding agents into LLM & MCP Gateways in one step — governance, cost management, logs, access rules, and shared skills.'
image: '/blog/2026-07-07-new-connect-claude-code-desktop.webp'
---

We're engineers: we know the pain of convincing even 10 people to update their configs. Route traffic through the LLM Gateway, connect the MCP Gateway, install shared Skills — every one of those is a config edit nobody gets around to.

That's why we built a self-serve Connect page, out today in Archestra 1.3.2 "Lyra" (yes, we wanted it in yesterday's release, but...):

1. **Engineers** run one command to connect Claude/Codex/Whatever to the gateways and the Skill catalog.
2. **Management** gets logs, traces, metrics, cost tracking, and governance.

I timed it: **45 seconds**. That connected my Claude Code to 19 MCP servers with 157 tools, the Skill catalog, and the LLM Gateway. (Progressive tool discovery — 157 tools without context bloat.)

## Self-serve in 45 seconds

Send your engineers the link to the Connect page in Archestra. They sign in and find a ready-made script.

<img src="/blog/2026-07-07-new-connect-claude-code-desktop-connect-page.webp" alt="The New Connect page in Archestra." />

Here's what the script does for Claude Code (the other clients follow the same pattern):

- Backs up your settings.
- Registers the MCP Gateway.
- Points `ANTHROPIC_BASE_URL` to your LLM Gateway.
- Installs your organization's shared Skills as a plugin marketplace — [yesterday's feature](/blog/new-skills-sandboxes).
- The script itself contains credentials, so no additional auth is required.
- We don't serve it to your users from our GitHub. The script ships alongside your Archestra deployment and doesn't change unless you update the platform. You can find it in your deployment, or [in our GitHub](https://github.com/archestra-ai/archestra/blob/main/platform/backend/src/services/connection-setup-script.ts) for audit.

## Getting started

Archestra 1.3.2 "Lyra" is out today — [update to 1.3.2 or newer](https://archestra.ai/docs/platform-deployment), open the Connect page, choose the client, pick subscription or key, run the command or import the file.

<iframe class="w-full aspect-video rounded-lg my-8" src="https://www.youtube.com/embed/OVgmqsvypVs" title="Connecting Claude Code to Archestra in one step" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

Practical examples in the docs: [Claude Code](https://archestra.ai/docs/platform-claude-code-example) and [Claude Desktop](https://archestra.ai/docs/platform-claude-desktop-example).
