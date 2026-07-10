---
title: 'New: Apps or "we built ChatGPT Sites the right way"'
date: '2026-07-10'
author: 'Joey Orlando'
description: 'Archestra Apps are mini apps you build by chatting. They render in Archestra, in Claude, or by URL — and reach your data through MCP with per-user credentials, audit logs, and guardrails.'
image: '/blog/2026-07-10-new-apps.webp'
---

Okay, this is a little funny. We spent the last month building mini apps into Archestra and were set to ship today — and then yesterday OpenAI announced nearly the same feature: [ChatGPT Sites](https://help.openai.com/en/articles/20001339-creating-and-managing-chatgpt-sites). Seems like we built pretty much the same thing, but got the distribution and the data layer right 🤭

## What is it?

<div class="grid grid-cols-4 items-start gap-4">
  <img src="/blog/2026-07-10-new-apps-portfolio-dashboard.webp" alt="A portfolio overview dashboard App with revenue, margin, and expenses charts" />
  <img src="/blog/2026-07-10-new-apps-cad-viewer.webp" alt="A 3D CAD viewer App showing a turbine manifold assembly with dimensions" />
  <img src="/blog/2026-07-10-new-apps-beer-round.webp" alt="A pub round ledger. Yes, we actually use it in the London office." />
  <img src="/blog/2026-07-10-new-apps-neon-dodge.webp" alt="Neon Dodge, a mini game built as an App" />
</div>

You build an App by talking to Archestra chat — and you get it immediately. No deploy needed.

## Our Apps aren't locked inside Archestra

People will use apps **alongside AI** in most cases. It's just so handy to spin up a quick data viewer and keep tossing data back and forth in the chat.

A while back, we added support for a new MCP extension called [MCP Apps](https://modelcontextprotocol.io/docs/extensions/apps), which lets MCP servers ship UI. Archestra's Apps are also technically MCP Apps, exposing their UIs via the [MCP Gateway](https://archestra.ai/docs/platform-mcp-gateway).

**Archestra Apps also work in Claude Cowork and other AI agents.** That's the crucial difference.

## Apps should talk to third-party data

Imagine you build a task-tracker app. Your tasks live in Jira. How will your app gather data from Jira? Which credentials will it use? And if you share this app with a colleague, whose credentials get used then?

In Archestra, apps touch the data layer **via MCP**:

1. If you build your own MCP server, you'll be able to build an app for it — same for anything in your [private registry](https://archestra.ai/docs/platform-private-registry).
2. They use Archestra's MCP credentials resolution engine — [enterprise-managed auth](https://archestra.ai/docs/platform-enterprise-managed-auth) with [Entra ID on-behalf-of](https://archestra.ai/docs/platform-entra-obo-setup), [Okta](https://archestra.ai/docs/platform-okta-setup)... Credentials are taken care of.
3. Everything is [logged for audit](https://archestra.ai/docs/platform-observability).
4. Apps touch data through the [guardrails engine](https://archestra.ai/docs/platform-ai-tool-guardrails).

## Archestra is self-hosted and open source

I don't see a reason not to brag about it any time I have a chance 🤭. Which obviously means **Archestra Apps run in your infrastructure**.

## Try it yourself!

That's why I'm pretty proud of what we're rolling out compared to OpenAI's Sites. Archestra Apps serve the same purpose, but I believe we got the access model and the data layer right in a much more extendable, auditable, and enterprise-friendly way.

<iframe class="w-full aspect-video rounded-lg my-8" src="https://www.youtube.com/embed/hiQ2pocF6hs" title="Apps in Archestra" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

The [Apps docs](https://archestra.ai/docs/platform-apps) cover the SDK, the data store, and the trust model.
