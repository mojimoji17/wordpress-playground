# Bamero Playground Blueprint

Disposable WordPress Playground diagnostics for Bamero. These files do not connect to or modify Bamero production or WordPress.com staging.

## Controlled isolation sequence

Run the diagnostic Blueprints **one at a time**, in this order. Do not start the next stage until the current stage boots and its expected state is confirmed.

| Stage | Blueprint | Expected state |
|---|---|---|
| 0 | [00-wordpress-core.json](diagnostics/00-wordpress-core.json) | WordPress admin opens; no extra plugins or themes |
| 1 | [01-wordpress-sqlite.json](diagnostics/01-wordpress-sqlite.json) | Stage 0 plus SQLite Database Integration |
| 2 | [02-wordpress-woocommerce.json](diagnostics/02-wordpress-woocommerce.json) | Stage 1 plus active WooCommerce |
| 3 | [03-bamero-themes.json](diagnostics/03-bamero-themes.json) | Stage 2 plus Bamero parent and active child theme |

For each stage:
1. Open https://playground.wordpress.net/.
2. Load that stage's JSON through the Blueprints menu/editor.
3. Wait for setup to finish.
4. Verify the expected state in wp-admin before proceeding.
5. Record the exact stage, visible error, and whether wp-admin loads.

The original combined setup remains at [blueprint.json](blueprint.json). Prefer the isolated stages for diagnosis because they identify which addition introduces a failure.

## Runtime configuration

- PHP 8.4; latest WordPress version supported by Playground.
- Persian locale setting (`WPLANG=fa_IR`) and Tehran timezone.
- Networking enabled for WordPress.org plugin and GitHub theme downloads.
- Bamero themes are pinned to commit `a3bc274199aae4b0277e474f290e044366668806`, not a moving branch.

## Safety and limits

- Browser-local, disposable test environment. No production or staging credentials/data.
- Never configure a live payment gateway; use offline/test methods only.
- Playground's SQLite database is not equivalent to production MySQL/MariaDB. Database-specific behavior, scheduled/background processing, external callbacks, webhooks, and payment integrations need hosted-environment validation.
- Browser storage may be cleared. Export/save the Playground site before closing if test state must be retained.
- A successful import is setup evidence only, not proof that store flows pass.

## Validation record

A combined Blueprint browser smoke run on 2026-12-09 failed with a critical PHP error (`PHP.run()`, exit code 255). WooCommerce activation was not confirmed and neither Bamero theme was observed as installed. The error did not identify which setup step caused the failure.

The four isolated Blueprints were added to locate the failing layer. Their JSON content is generated as valid JSON, and the fields follow the Blueprint v1 structure previously checked against the official schema. **No successful runtime result is claimed for these new files.** Do not mark Playground or Bamero as runtime-validated until each stage is actually launched and verified.

## Official references

- Blueprint documentation: https://developer.wordpress.org/playground/blueprints/
- Blueprint schema: https://playground.wordpress.net/blueprint-schema.json
- SQLite Database Integration: https://wordpress.org/plugins/sqlite-database-integration/
