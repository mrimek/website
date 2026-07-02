# Agent playbook: add & debug an MCP server in the catalog

Follow this to add a Model Context Protocol server to the Archestra catalog and get it
connecting inside the Archestra app. Written for remote (OAuth) servers; local/GitHub
servers use the same files with a different `server` block.

## Files you touch

| File                                     | Purpose                                                                       |
| ---------------------------------------- | ----------------------------------------------------------------------------- |
| `data/mcp-servers.json`                  | Index — one URL per server. Adding a URL is what makes the loader pick it up. |
| `data/mcp-evaluations/<name>.json`       | The catalog entry itself.                                                     |
| `schemas.ts` → `McpServerCategorySchema` | Allowed `category` values. Add a value here before using it.                  |
| `api/docs/openapi.json`                  | Regenerate (`pnpm openapi:generate`) after any schema/enum change.            |

Commands (run from `app/`): `pnpm prettier --write <files>`, `pnpm catalog:validate`,
`pnpm openapi:generate`.

## The eval filename must match the loader-derived name

`lib/catalog.ts` derives the entry name from the URL; the eval filename and the `name`
field must equal it or the entry never binds:

- **Remote**: strip a leading `www.` / `mcp.` / `api.` from the hostname, take the first
  dotted label, append `__remote-mcp`, lowercase. `https://mcp.slack.com/mcp` → `slack__remote-mcp`.
  `https://gmailmcp.googleapis.com/mcp/v1` → `gmailmcp__remote-mcp`.
- **GitHub**: `<owner>__<repo>` (plus `__<path>` for a subdir), lowercase.

## Step 1 — index + eval file

1. Add the server URL to `data/mcp-servers.json`.
2. Create `data/mcp-evaluations/<derived-name>.json`. Required fields and the shapes we use:
   - `name` (== filename), `display_name`, `description`, `homepage`
   - `icon` — a `data:image/svg+xml;base64,...` URI. Pull a brand logo from the Iconify
     `logos` set and base64 it:
     `curl -s https://api.iconify.design/logos/<slug>.svg | base64`
   - `tools` (array of `{name, description}`), `prompts: []`, `keywords`, `user_config: {}`
   - `category` — must exist in `McpServerCategorySchema` (`schemas.ts`)
   - `quality_score` (hand-written entries: 80), `readme: null`, nulls for the scrape fields
   - `author: {name}`, `server: {type: "remote", url, docs_url}`
   - `instructions` — see Step 3
   - `oauth_config`, `archestra_config` — see Step 2

## Step 2 — OAuth (why the form shows "Authentication: None")

The install form derives the auth method from **`oauth_config`**, not from
`archestra_config.oauth.provider`. No `oauth_config` → the form shows "Authentication: None".

```jsonc
"oauth_config": {
  "name": "<Display>",
  "server_url": "<same as server.url>",
  "client_id": "",                                   // BYO client; no dynamic registration
  "redirect_uris": ["http://localhost:8080/oauth/callback"],
  "scopes": ["<full scope list>"],
  "default_scopes": ["<sensible subset>"],
  "description": "<Display> MCP Server (OAuth 2.0)",
  "supports_resource_metadata": true
},
"archestra_config": {
  "client_config_permutations": null,
  "oauth": { "provider": "<google|slack|linkedin>", "required": true },  // extend the enum in schemas.ts if new
  "works_in_archestra": true
}
```

Remote servers generally need a **bring-your-own OAuth client** (no dynamic client
registration): the user creates an app, pastes Client ID/Secret, and registers the
Archestra install callback `http://localhost:3000/oauth-callback`.

## Step 3 — setup instructions (`instructions` field)

Markdown string, rendered at the top of the install form. **Lead with the non-obvious
prerequisite as a ⚠️ warning** — the thing that makes a valid credential still fail (see
Step 6). Then numbered setup steps, the OAuth scopes grouped by capability, the callback
URL, and a docs link.

## Step 4 — validate

```bash
pnpm prettier --write app/mcp-catalog/data/mcp-evaluations/<name>.json app/mcp-catalog/data/mcp-servers.json
pnpm catalog:validate            # expect: ✗ Invalid files: 0
pnpm openapi:generate            # only if you changed schemas.ts
```

## Step 5 — test against the live local catalog

The catalog dev server (`:3012`) reads the working tree live in dev. The Archestra app
proxies to it: app `:3000` (or the subtree preview `:3013`) → `/api/archestra-catalog/*`.

```bash
curl -s "http://localhost:3012/mcp-catalog/api/category" | grep -o '<Category>'
curl -s "http://localhost:3012/mcp-catalog/api/server/<name>" | head -c 200
curl -s "http://localhost:3000/api/archestra-catalog/server/<name>" | head -c 200   # through the app proxy
```

In the app: MCP Registry → add a server → pick from the online catalog → search → use as
template. Confirm the logo, category badge, OAuth pre-fill (not "None"), and that the
instructions panel renders.

## Step 6 — debug a failed connection

The credential is usually fine; the block is a per-provider gate. Common ones we hit:

| Symptom                                                     | Cause / fix                                                                                                                                                                                                                                      |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Form shows "Authentication: None"                           | Missing/malformed `oauth_config`.                                                                                                                                                                                                                |
| OAuth loops or rejects the client                           | Server needs a BYO client — paste Client ID/Secret; register `http://localhost:3000/oauth-callback`.                                                                                                                                             |
| **Slack**: `App is not enabled for Slack MCP server access` | Enable the app on its **App Assistant** page: `https://api.slack.com/apps/<APP_ID>/app-assistant`. OAuth succeeding is not enough.                                                                                                               |
| **Slack**: `Invalid permissions requested`                  | Scopes must be sent as `user_scope=` (User Token Scopes), not `scope=` (Bot Token Scopes). Configure **all** scopes under User Token Scopes; Bot Token Scopes may stay empty. `search:read.*` are user-token-only and don't exist as bot scopes. |
| **Google**: 403 `The caller does not have permission`       | Preview-gated API (e.g. `gmailmcp.googleapis.com`) — the Workspace org must be accepted into the [Developer Preview Program](https://developers.google.com/workspace/preview). Also enable the APIs + consent-screen scopes.                     |

Note: Archestra's own chatops Slack bot (`platform/shared/slack.ts`,
`SLACK_REQUIRED_BOT_SCOPES`) is a separate **bot-only** app — unrelated to catalog
user-token OAuth. Don't conflate the two.

### Inspecting state (read-only)

```bash
kubectl exec -n archestra-dev postgresql-0 -- \
  env PGPASSWORD=archestra_dev_password psql -U archestra -d archestra_dev -x \
  -c "SELECT name, requires_auth FROM internal_mcp_catalog WHERE name = '<name>';"
```

Useful tables: `internal_mcp_catalog` (plaintext oauth_config/scopes), `mcp_server`
(`secret_id`, `oauth_refresh_error`, `oauth_error_message`), `mcp_tool_calls`
(`tool_call`, `tool_result`, `method`). **SELECT only — never modify DB data without approval.**
