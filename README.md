# CWSP-calendar

Standalone minimal-shell host for the `calendar-view` organizer (calendar + appointments, clock/world clocks/alarms). The same view is registered as `calendar` in CWSP-shell / CRX and opens in `ui-window`.

Port sources: `NEEDS-TO-PORT-FROM/SolidJS` and `NEEDS-TO-PORT-FROM/Svelte` were ported to `modules/views/calendar-view` using LURE/Veela tokens.

## Capacitor SKU

- App id: `space.u2re.calendar` (`CWSP Calendar`)
- Web entry: `src/frontend/web/capacitor/`
- Build web: `npm run build:capacitor:web`
- Build APK: `npm run build:capacitor` (uses shared `CWSP-shell/scripts/project-sibling-sku-android.mjs`, `sync-sibling-sku-web.mjs`, `publish-sibling-apk.mjs`)

The APK uses the minimal shell with only `calendar`, `settings`, and `history` views. Launcher handoff uses the shared ecosystem SKU map (`calendar` → `space.u2re.calendar`).
