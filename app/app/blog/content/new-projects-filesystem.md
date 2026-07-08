---
title: 'New: Collaborative Projects and Persistent Files'
date: '2026-07-08'
author: 'Joey Orlando'
description: 'Archestra agents now have a collaborative workspace: files that persist across chats and runs, and Projects that keep chats, files, scheduled tasks, and instructions together.'
image: '/blog/2026-07-08-new-projects-filesystem.webp'
---

Archestra agents now have a workspace — similar to Claude Cowork's Projects or OpenClaw, but tailor-made for a collaborative corporate environment.

<iframe class="w-full aspect-video rounded-lg my-8" src="https://www.youtube.com/embed/NZeZKxJ_6M0" title="Projects and Persistent Files in Archestra 1.3" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## A proper file toolset

The agent can create, read, and update files as it works, and they persist across chats and runs. It can:

- Create PDFs
- Zip and unzip archives
- Do math on .csv files with [code execution](https://archestra.ai/docs/platform-code-sandbox) instead of hallucinating the numbers

And more. Unlike OpenClaw, none of this runs arbitrary code on your machine or touches your filesystem. Archestra runs code in [Dagger sandboxes](https://archestra.ai/docs/platform-code-sandbox), and stores files in Postgres by default. [Deployments](https://archestra.ai/docs/platform-deployment) can switch storage to a Kubernetes volume (PVC) or an S3 bucket.

## Put a project on a schedule

A scheduled task runs your agent on a cron schedule, in the project's context and with the project's instructions applied, and writes its results straight into the project's files. And because agents are connected to the [MCP Orchestrator](https://archestra.ai/docs/platform-orchestrator), recurring work — a morning digest, a weekly report — can also reach you over Slack or email.

## Getting started

Projects ship in Archestra 1.3.3 "Lyra" — [update to 1.3.3 or newer](https://archestra.ai/docs/platform-deployment). Create a project, give it a goal and any instructions, and start working with the agents and tools you've already connected.

For details, check the [Projects docs](https://archestra.ai/docs/platform-projects).
