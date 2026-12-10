# Bamero Playground validation

This is a disposable integration and browser smoke test for the Bamero WordPress + WooCommerce stack.

## Safety boundary

- Uses WordPress Playground's isolated SQLite-backed runtime.
- Pulls Bamero extensions from immutable commit `411c2038b45abc28456481be58caf069e12dec38`.
- Seeds only synthetic Persian test products.
- Does not configure Zibal credentials, enable the payment gateway, create real orders, contact payment APIs, or access production data.
- Sets the Playground site to non-indexable.

## Project agent skills

Codex project skills are stored in `.codex/skills/`:

- `wp-playground`: local runtime, CLI and browser workflow.
- `blueprint`: Blueprint authoring, schema and safety rules.

The skills route to the upstream WordPress Agent Skills references:
https://github.com/WordPress/agent-skills

## Run the Blueprint headlessly

Requires Node.js 20.18+ for the Playground CLI. This repository's own development toolchain may require a newer Node version; use Node 24 for repository-wide tasks.

```bash
npx @wp-playground/cli@3.1.67 run-blueprint --blueprint=blueprints/bamero-woocommerce-validation.json
```

## Run the site for browser inspection

```bash
npx @wp-playground/cli@3.1.67 server --blueprint=blueprints/bamero-woocommerce-validation.json --port=9400
```

Then open `http://127.0.0.1:9400/shop/`.

## Browser smoke checks

The CI workflow starts a fresh Playground instance and runs `scripts/bamero-playground-smoke.mjs` with Playwright. It checks five WooCommerce routes at desktop, tablet and mobile viewports:

- Shop
- Single product
- Cart
- Checkout
- My Account

Each route is checked for HTTP 200, Persian document language, RTL direction, horizontal overflow and uncaught browser errors. The shop must display the seeded Persian test product. Full-page screenshots and the Playground runtime log are retained as a CI artifact for seven days.

Workflow:
`.github/workflows/bamero-playground-validation.yml`

Run it from GitHub Actions with the **Run workflow** control, or let it run automatically for relevant pull-request changes.
