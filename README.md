# Text Compare (Personal)

A local-only text diff tool, packaged as a Chrome extension (Manifest V3). Paste
two values into the left and right panes and see the differences highlighted
live. For personal use — **not for publishing**.

- **Two editable panes** powered by the Monaco diff editor (the VS Code engine,
  bundled locally — no CDN)
- **Live diff** as you type/paste, side by side
- **Language** dropdown for syntax highlighting, **Wrap**, **Swap**, **Clear**
- Works in any browser (no File System Access API needed)

## Security model

Nothing leaves the device:

- **No network egress** — strict MV3 CSP (`connect-src 'self'`); the browser
  blocks all outbound requests.
- **No remote code** — Monaco and its workers are bundled locally.
- **Least privilege** — `permissions: []`, no host permissions, no content
  scripts, no web-accessible resources, no telemetry.
- **Nothing persisted** — text lives only in memory while the tab is open.

> A browser extension's own source can always be unpacked and read — there's no
> way around that. Because this stays personal and load-unpacked (never
> published), only you ever hold it.

## Develop

```bash
pnpm install
pnpm dev        # CRXJS builds dist/ with HMR
pnpm typecheck
```

## Build & install (for yourself)

```bash
pnpm build      # outputs dist/
```

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. **Load unpacked** → select the `dist/` folder
4. Click the toolbar icon to open the full-page app

## Project layout

| Path | Purpose |
| --- | --- |
| `manifest.json` | MV3 manifest (strict CSP, zero permissions) |
| `src/background.ts` | Service worker — opens/focuses the app tab on toolbar click |
| `app.html` + `src/main.tsx` | Full-page app entry |
| `src/App.tsx` | The two-pane editable diff UI |
| `src/lib/monacoSetup.ts` | Local Monaco + worker wiring (no CDN) |
