# Bamero Playground Blueprint

This directory contains an isolated WordPress Playground setup for exercising the Bamero WooCommerce theme without changing the Bamero production repository or the WordPress.com staging site.

## Launch

1. Open https://playground.wordpress.net/.
2. Open the Blueprints menu/editor.
3. Load `blueprint.json` from this directory (or paste its JSON).
4. Wait for all steps to complete, then confirm the Bamero Child theme is active in **Appearance → Themes**.

The Blueprint currently targets PHP 8.4 (matching the Bamero staging runtime) and the latest Playground-supported WordPress release. It installs:
- SQLite Database Integration for the browser-based WordPress database.
- WooCommerce from the WordPress.org plugin directory.
- The Bamero parent and child themes from the public `main` branch of `mojimoji17/Bamero`.
- Persian site locale (`WPLANG=fa_IR`) and Tehran timezone. If translations are not present in the fresh instance, install/update the Persian language pack from WordPress admin.

## Scope and safety

- This is a disposable browser-local test environment. It does not connect to or modify Production or the WordPress.com staging site.
- No real customer data, payment credentials, API keys, or production orders are included.
- Do not configure live payment gateways. Checkout tests must use offline/test methods only.
- The theme source is pinned to Bamero commit `a3bc274199aae4b0277e474f290e044366668806`; changing the tested theme version requires an explicit reviewed update to both resource references.
- Playground's SQLite-backed database is not equivalent to the production MySQL/MariaDB environment. WooCommerce features relying on database-specific behavior, scheduled/background processing, external callbacks, webhooks, and payment integrations require separate hosted-environment validation.
- Browser storage may be cleared by the browser or device. Export/save the Playground site before closing if test state must be retained.

## Initial verification

After launch, record actual results rather than assuming success:

1. WordPress admin opens and the site locale is Persian.
2. Bamero Child is active and Bamero is installed as its parent.
3. WooCommerce is active and its setup pages are present.
4. Front page, shop archive, product page, cart, checkout, and My Account render.
5. RTL and layout are checked at 390px and desktop width.
6. Add a clearly marked test product, add it to cart, and place an order using an offline test payment method.
7. Record any failures caused by SQLite/Playground separately from theme defects.

A successful Blueprint import is setup evidence only; it is not proof that all store flows pass.

## Validation status

The Blueprint JSON was parsed successfully and its step/resource shapes were checked against the official Blueprint schema. A live browser smoke run on 2026-12-09 did **not** pass: Playground returned a critical PHP error (`PHP.run()`, exit code 255); WooCommerce activation could not be confirmed, and neither Bamero theme was observed as installed. Do not treat this Blueprint as runtime-validated yet. The next diagnostic must isolate whether the failure occurs during SQLite/WooCommerce setup or theme installation before claiming a successful launch.
