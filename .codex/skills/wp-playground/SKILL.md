---
name: wp-playground
description: Use for disposable WordPress Playground CLI runs, browser previews, snapshots, mounts and runtime verification.
---

# WordPress Playground

Use the official WordPress Agent Skill as the source of truth:
https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-playground

## Project workflow

- Use `@wp-playground/cli` for local or CI WordPress runtime execution.
- Use `run-blueprint --blueprint=<file>` for headless Blueprint execution.
- Use `server --blueprint=<file>` when browser interaction is part of verification.
- Use disposable SQLite-backed instances only. Never connect this workflow to production data.
- Pin CLI versions in CI and inspect the CLI's own `--help` before relying on new flags.
- Verify actual WordPress side effects, not only JSON validity or PHP syntax.

## Bamero validation

The canonical isolated environment is `blueprints/bamero-woocommerce-validation.json`.

Run it headlessly:

```bash
npx @wp-playground/cli@3.1.67 run-blueprint --blueprint=blueprints/bamero-woocommerce-validation.json
```

Run it with an HTTP server:

```bash
npx @wp-playground/cli@3.1.67 server --blueprint=blueprints/bamero-woocommerce-validation.json --port=9400
```

The CI workflow `.github/workflows/bamero-playground-validation.yml` performs runtime setup and Playwright checks. It must remain isolated from real WordPress sites and payment credentials.
