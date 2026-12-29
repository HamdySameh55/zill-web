# ZILL — Web Frontend

React + TypeScript + Vite frontend built from the ZILL Figma design (`figma-plugin/code.js`): design tokens, Inter type scale, 8/16/24/32/48/64 spacing, flat light theme, responsive Desktop & Mobile layouts, plus a derived **dark mode**.

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## What's included

- **Login** — email/password form, invalid credentials state, Caregiver/Admin demo shortcuts.
- **Caregiver** — Dashboard (Live / Fall Alert / Offline), Activity History, Safety Alerts, Alert Details.
- **Admin** — Overview, Caregiver Accounts, Add Caregiver (modal on desktop, full page on mobile), creation toast.
- **Settings** (`/settings`, sidebar/top bar item for both roles) — Push Notifications (master toggle, live status: Not Supported / Not Enabled / Permission Required / Enabled / Blocked by Browser, Enable/Disable buttons, explanation, status indicator), Notification Preferences (Emergency Fall Alerts, Fall Verification Reminders, System Notifications, Device Connection Alerts), Test Notification, and Install ZILL (Android steps, iPhone steps, manual install fallback).
- **Responsive** — Desktop sidebar + top bar (≥768px), mobile app bar + bottom tab navigation (<768px).
- **Dark mode** — derived from the same five brand tokens, one cyan accent (`#00E5FF`), no gradients or glow.
- **Language & theme toggles** — a lightweight top bar (desktop top bar, mobile app bar, login screen) with a theme toggle and a language toggle (EN/ع). Theme is persisted in `localStorage` (key `zill-theme`) and respects `prefers-color-scheme` on first visit.
- **i18n** — full English and Arabic dictionaries (`src/i18n/translations.ts`), Arabic type (IBM Plex Sans Arabic), RTL via `[dir='rtl']`, and localized date/time rendering (`src/i18n/format.ts`).

## Dark mode tokens

`src/styles/design-tokens.css` holds `:root` (exact Figma light tokens) and `[data-theme='dark']` (derived dark palette). Change any value there and it updates across every screen.

## Logo

The ZILL symbol comes from the logo folder: `public/logo.svg` (also used as favicon). `public/icons/` holds the PWA icons (192/512 PNG).

## PWA

- `public/manifest.webmanifest` — standalone display, theme color, icons.
- `public/sw.js` — service worker: precaches the app shell, network-first for navigations, cache-first for static assets.
- Service worker registration is in `src/main.tsx` via `src/pwa/install.ts` (safe in unsupported browsers).
- The Settings page shows the install state (Install button via `beforeinstallprompt`, "ZILL is installed", or manual installation instructions per platform).

## Notifications

- Browser notification permission/status helpers live in `src/pwa/capabilities.ts`; the only supported action today is a local test notification (`new Notification`). Real Web Push delivery is a TODO for the backend integration.
- Notification preferences (Emergency Fall Alerts, Fall Verification Reminders, System Notifications, Device Connection Alerts) are persisted in `localStorage` (`zill-notification-prefs`) via `src/pwa/preferences.ts`; backend sync is a TODO.
- iOS requires a Home Screen web app and iOS 16.4+; Android manual steps: Chrome menu → "Install app" / "Add to Home screen".

## Table layout fix

The accounts/caregiver table grids use `minmax(0, 1fr)` for the flexible first column plus `column-gap: 16px`, with ellipsis on overflowing name/email cells, so long emails no longer collide with the date column.

## Previewing dashboard states

- `?state=fall` or `?state=offline` on `/dashboard` opens those Figma states directly.
- **Enable notifications** on the live dashboard switches to the Fall Alert state.
- Clicking **Online/Offline** in the System Status card (desktop) or the System row (mobile) toggles the connection state.
- Admin demo login: `omar@zill.care` / `Zill@2026` (or the **Admin demo** button).

## Notes

Frontend only — all data is local mock data in `src/data/mockData.ts`, no backend or API calls.
.
