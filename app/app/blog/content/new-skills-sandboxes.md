---
title: 'New: Skills and Code Execution'
date: '2026-07-06'
author: 'Joey Orlando'
description: 'Archestra 1.3 "Lyra" brings Skills to the platform: a central catalog, sandboxed code execution, and governance.'
image: '/blog/2026-07-06-new-in-archestra-1-3-skill.webp'
---

Anthropic introduced "Skills" last year, and they immediately took off in the personal agent space. Soon every client we know supported the standard: OpenAI Codex, GitHub Copilot, Cursor, Google's Gemini CLI, and dozens more. Companies like Atlassian, Figma, Stripe, Notion, and Cloudflare publish partner-built skills. It's essentially the same format everywhere — a folder with a SKILL.md.

Companies ended up with silos: amazing skills distributed across developer machines, and GitHub repositories with no promotion mechanisms, no governance, and limited visibility.

Archestra 1.3 "Lyra" is our answer: **skills, centralized across your enterprise** 🎉

<div class="grid gap-4 sm:grid-cols-2">
  <img src="/blog/2026-07-06-new-in-archestra-1-3-skill-chat.webp" alt="A skill running in chat: the agent loads the GIF-creator skill and executes its code in the sandbox" />
  <img src="/blog/2026-07-06-new-in-archestra-1-3-skill-import.webp" alt="Adding a new skill: import from popular GitHub repositories or start from a blank SKILL.md" />
</div>

Non-technical users get them in the agentic runtime; developers get an internal skill catalog for Claude Code, Codex, and other agents.

## Skills come with code — so we ship a runtime

Skills are not only prompts. Take Anthropic's own [pdf skill](https://github.com/anthropics/skills/tree/main/skills/pdf) — the one behind Claude's PDF handling:

```
pdf/
├── SKILL.md                        # when to use it, quick-start instructions
├── forms.md                        # form-filling guide, read on demand
├── reference.md                    # advanced features, read on demand
└── scripts/
    ├── fill_fillable_fields.py     # fills a PDF form from field values
    ├── extract_form_field_info.py  # lists a form's fields and their types
    ├── convert_pdf_to_images.py
    └── ...                         # eight scripts in total
```

The SKILL.md carries the judgment calls; the bundled Python scripts carry the mechanics. For the skill to be useful, an agent has to actually run that code — and that's the hard engineering half of the feature.

So alongside skills, **Archestra 1.3 ships a code execution runtime built on [Dagger](https://dagger.io)**. Calling `load_skill` mounts the skill's files into the conversation's sandbox, and every command the agent runs becomes a cached, replayable container layer.

We chose Dagger because it gives us millisecond warm-up time per code run, stays lightweight, and still lets us enforce the security measures we need — for example, [environment-specific network policies](https://archestra.ai/docs/platform-environments). The full mechanics are in the [code sandbox docs](https://archestra.ai/docs/platform-code-sandbox).

## What makes it enterprise-ready?

First, we've embedded **promotion mechanisms** into skills. By default, they are personal. Once they're ready, they can be promoted and deployed across a team or the whole organization.

Second, a skill's code runs in a sandbox bound to an Environment, the same construct that scopes your MCP servers. The **sandbox inherits the environment's network egress policy**. Tool calls follow the deterministic guardrail policies.

The last bit is where we spent most of the time: skills locked inside Archestra wouldn't make any sense, so we made sure skills can **move between Claude Code, Codex, and the central catalog in both directions**. That's a big topic I'm proud of — more on it in a separate post later this week.

## Getting started

<iframe class="w-full aspect-video rounded-lg my-8" src="https://www.youtube.com/embed/U1SlCEnAxVA" title="Skills and Code Execution in Archestra 1.3" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

Archestra 1.3 "Lyra" is out today — [update to the latest version](https://archestra.ai/docs/platform-deployment) and skills are there: import one from GitHub, or start from a blank SKILL.md.

- [Agent Skills](https://archestra.ai/docs/platform-agent-skills)
- [Sharing Skills](https://archestra.ai/docs/platform-agent-skills-sharing)
- [Code Sandbox](https://archestra.ai/docs/platform-code-sandbox)
