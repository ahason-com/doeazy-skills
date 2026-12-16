# Print and Export

Sizes, resolution and export steps for local files. Printers and vendors differ, so **ask the printer or check their template** before finalising.

## 1. Common sizes

| Item | Size | Notes |
| :--- | :--- | :--- |
| Poster A4 | 210 × 297 mm | Flyer, notice |
| Poster A3 | 297 × 420 mm | Wall poster |
| Poster A2 | 420 × 594 mm | Large wall poster |
| A5 | 148 × 210 mm | Flyer, greeting card |
| A6 | 105 × 148 mm | Postcard, small card |
| Greeting card (US) | 5 × 7 in | Folded or flat |
| Business card | 90 × 50 mm, 85 × 55 mm, or 3.5 × 2 in | Depends on region |
| Photo album page | 8 × 8 in, 8 × 10 in, A4 landscape | Check the vendor |
| Resume | A4 or US Letter | Follow the user's region |
| Social post | 1080 × 1080 or 1080 × 1350 px | Feed |
| Story or reel cover | 1080 × 1920 px | Keep text inside the safe middle |
| Link preview image | 1200 × 630 px | Share cards |

## 2. Bleed, trim and safe area

```
┌───────────────────────── bleed (extra, gets cut) ─────────────────────────┐
│  ┌────────────────────────── trim (final size) ───────────────────────┐   │
│  │  ┌───────────────────── safe area (keep text here) ─────────────┐  │   │
│  │  │                                                               │  │   │
│  │  └───────────────────────────────────────────────────────────────┘  │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────────────────┘
```

| Item | Typical value |
| :--- | :--- |
| Bleed | 3 mm on each side (some printers want 5 mm or 0.125 in) |
| Safe margin | 5 to 10 mm inside the trim |
| Fold or spine | Keep text and faces away from folds and gutters |
| Home or office printer | Usually cannot print to the edge, so design with margins and no bleed |

## 3. Resolution

| Use | Target |
| :--- | :--- |
| Print, held in the hand | 300 dpi at final size |
| Large poster seen from a distance | 150 dpi can be acceptable |
| Screen | Match display size, supply 1x and 2x |

Pixels needed at 300 dpi:

| Size | Pixels |
| :--- | :--- |
| A6 (105 × 148 mm) | 1240 × 1748 |
| A5 (148 × 210 mm) | 1748 × 2480 |
| A4 (210 × 297 mm) | 2480 × 3508 |
| A4 with 3 mm bleed (216 × 303 mm) | 2551 × 3579 |
| A3 (297 × 420 mm) | 3508 × 4961 |
| 5 × 7 in | 1500 × 2100 |
| 8 × 8 in | 2400 × 2400 |
| Business card 90 × 50 mm | 1063 × 591 |

Rule of thumb: a photo's pixel width divided by the print width in inches gives its dpi. Below about 150, warn the user. Never upscale to hide it.

## 4. Colour

| Topic | Guide |
| :--- | :--- |
| Screen files | sRGB |
| Home and many online printers | Accept RGB |
| Professional offset printing | May require CMYK or a specific PDF standard. Ask the printer |
| Black text | Use a single plain black for small text |
| Check | Ask for a proof when colour accuracy matters |

## 5. Formats

| Format | Use |
| :--- | :--- |
| SVG | Scalable graphics, logos, diagrams, simple posters. Text may need outlining for other tools |
| PDF | Print and sharing, keep text as text where possible, embed or outline fonts |
| PNG | Screens, chat, transparency |
| JPEG or WebP | Photos on screens |
| Mermaid text | Diagrams that render in many chat tools and code hosts |
| HTML with print CSS | Layouts with lots of text, then save as PDF |

## 6. Export recipes

### HTML to PDF (no extra tools)

```css
@page { size: 210mm 297mm; margin: 0; }
html, body { margin: 0; }
.page { width: 210mm; height: 297mm; position: relative; overflow: hidden; break-after: page; }
```

Open in a browser, choose Print, then Save as PDF, background graphics on, margins none. Chrome and Edge honour `@page size`; support in other browsers can vary, so check the result.

### Headless browser (when tools are available)

Render the HTML to PDF or PNG with a headless Chromium tool, then open the result and inspect it.

### SVG to PNG

Use any SVG renderer or the browser's screenshot at the target pixel size.

### Checking the result

| Check | Pass when |
| :--- | :--- |
| Size | Matches the target size, page count correct |
| Text | Selectable, not clipped, no overflow |
| Images | Sharp at final size |
| Edges | Backgrounds reach the bleed, text stays in the safe area |
| Fonts | Embedded or outlined |

## 7. Chat-only fallback

If the assistant cannot create files, give one self-contained file (SVG, or HTML with print CSS) in a code block, and say:

1. Save it as `name.html` (or `.svg`).
2. Open it in a browser.
3. Print, choose Save as PDF, and set margins to none.

User photos in a chat-only run: use named image slots and tell the user which files to drop beside the file, or embed small images as data URLs.
