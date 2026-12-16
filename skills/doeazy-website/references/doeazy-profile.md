# Doeazy hosting profile

Only for users who want to publish on Doeazy. The website skill works without any of this.

```
Standalone (default)            Doeazy profile (optional)
index.html + assets/     ─►     same files, within the limits below ─► connector: upload, preview, publish
open anywhere                   live link on Doeazy
```

## Limits

| Limit | Value |
| :--- | :--- |
| Type | Static only |
| Pages | 1 to 5, one page preferred |
| Upload size | 250 MB, so compress images |
| Backend, database, accounts, payments | Not available |
| Forms that submit | Not available. Use `wa.me`, `mailto:`, `tel:` or the organiser's own form link |
| Assets | Local only. No hotlinked images, fonts or scripts |
| Analytics and third-party scripts | None |

A request outside the limits: say so in one line and give the closest in-scope option ([prompt-adaptation](prompt-adaptation.md)).

## Build conventions for a larger site

- The single-file starter is enough for most invitations. For several pages or a gallery, a React + Vite + TypeScript project with Tailwind CSS, Motion for React and Lucide React is the proposed stack (not yet locked).
- Fonts bundled locally. Share-ready `<head>`: title, description, theme colour, 1200 × 630 preview image.
- All editable text, dates and lists in one `content` file.
- Photos: fix rotation, strip location data, 2 or 3 widths, modern format, set `width` and `height`, lazy-load below the first screen. Hero up to about 200 KB, first load under about 500 KB.

## Publishing

| Situation | Say |
| :--- | :--- |
| Doeazy connector present | Hand the built site over for preview and a live link |
| No connector | The user gets a folder of static files to host anywhere. The page works offline |

## Open items

| # | Item |
| :--- | :--- |
| 1 | Lock the stack and package allowlist |
| 2 | Define the handover to the connector (upload, preview, publish) |
