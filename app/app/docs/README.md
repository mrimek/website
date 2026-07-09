# Documentation System

This folder contains the documentation system for the Archestra platform.

To run the documentation locally, see the instructions in the main [README.md](../../README.md).

## Adding New Pages

Pages live in the archestra repo (`docs/pages/`): local dev reads the sibling `../archestra`
checkout; production pulls into `.platform-docs` via `scripts/pull-docs.js`.

1. Create a markdown file in `archestra/docs/pages/`
2. Add frontmatter with title, category, and order
3. The document will automatically appear in the sidebar

## Renaming or Deleting Pages

The file name is the URL slug (`/docs/<file-name>`). On rename/delete, add a redirect in
`archestra/docs/redirects.json` (merged in by `lib/old-links-redirect.mjs`).
