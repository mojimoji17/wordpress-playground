---
name: blueprint
description: Use to author, review and validate WordPress Playground Blueprint JSON and bundles.
---

# WordPress Playground Blueprints

Use the official WordPress Agent Skill as the source of truth:
https://github.com/WordPress/agent-skills/tree/trunk/skills/blueprint

## Project rules

- Follow the published schema: https://playground.wordpress.net/blueprint-schema.json
- Use explicit sequential steps when execution order matters.
- Use `pluginData` and `themeData` with `installPlugin` and `installTheme`.
- Pin Git resources to immutable commit SHAs and specify `refType: "commit"`.
- Include no credentials, secrets, production endpoints, or real customer data.
- Use WooCommerce CRUD APIs for product/order operations; do not write directly to WooCommerce order tables.
- Make the test site non-indexable and keep payment gateways disabled.
- A schema-valid Blueprint is not runtime-verified until it executes in Playground.
- Verify expected WordPress options, installed/active extensions, theme activation, page records and content after execution.

## Bamero Blueprint

The project validation Blueprint is:
`blueprints/bamero-woocommerce-validation.json`.

The PHP assertion step records the disposable site's validation report. CI runs the Blueprint in WordPress Playground and then checks rendered routes with Playwright.
