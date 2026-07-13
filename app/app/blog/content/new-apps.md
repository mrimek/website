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

<div class="my-8 overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
  <iframe class="aspect-video w-full" src="https://www.youtube.com/embed/mYvEsQCQc8M" title="Archestra Apps demo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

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

Archestra 1.3.8 "Lyra" is out today — [update to 1.3.8 or newer](https://archestra.ai/docs/platform-deployment), open a chat, and describe the app you want over your connected data. Publish it for yourself, your team, or the whole org.

The [Apps docs](https://archestra.ai/docs/platform-apps) cover the SDK, the data store, and the trust model.

<div class="my-8 rounded-lg border border-[#e8b9aa] bg-[#fff4ef] p-5">
  <p class="mb-2 text-lg font-bold leading-snug text-gray-900">Think you can build something cool with Apps?</p>
  <p class="mb-4 text-base leading-relaxed text-gray-700">We're launching the Archestra Apps Hackathon. Build a useful internal tool, a dashboard, or something gloriously pointless - and compete for prizes.</p>
  <a class="text-base font-medium text-blue-600 hover:underline" href="/apps-hackathon">Register for the hackathon →</a>
</div>
