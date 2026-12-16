# Images and Motion

Real photos make a page personal. Light motion makes it feel alive. Both must stay fast on a phone.

```
Ask for photos ─► Prepare them well ─► Use them in the design ─► Add light motion ─► Check weight
```

## 1. Encourage the user to add images

Photos are the biggest upgrade. Ask early, be specific, and never block on them.

| Do | Example wording |
| :--- | :--- |
| Say what each image is for | "Send 1 photo for the top of the page, and 4 to 6 for the gallery." |
| Ask for quality | "Send the original files. In WhatsApp, attach them as **Document** so they are not squashed." |
| Make it optional | "No photos yet? I'll design it without them. Send them any time and I'll slot them in." |
| Say what to avoid | "Screenshots and heavily forwarded photos look soft." |
| Ask permission for people | "Are you happy to show these faces on a public link?" |

Ask again in the reply's add-on list when the page has empty photo slots.

### Photo brief by use case

| Use case | Send | Notes |
| :--- | :--- | :--- |
| Kids birthday | 1 hero, up to 4 milestone or fun photos | First names only, ask consent |
| Wedding or engagement | 1 couple hero, 4 to 8 gallery | Mix portrait and landscape |
| Anniversary | 4 to 8 across the years | Sorted oldest to newest |
| Symposium or fest | Logo, past-edition photos, guest portraits, sponsor logos | Logos as transparent PNG or SVG |
| Workshop or talk | Trainer portrait, 1 to 2 past-session photos | Square or portrait for the trainer |
| Portfolio or photographer | The best 6 to 12 works | Consistent crop, highest quality |
| Business or bakery | 6 to 12 product photos, 1 storefront | Same light and background if possible |

## 2. If images cannot be transferred

How files reach the site depends on the hosting connector. If you cannot embed the user's image files:

1. Build named image slots in the `content` file (`hero`, `gallery[0]`, and so on).
2. Show tidy fallback art in each slot (labelled, never a fake photo).
3. Tell the user exactly which file name goes where, and that the page updates when the files are added.

Never hotlink an image from the web.

## 3. Prepare images for quality and speed

| Step | Rule |
| :--- | :--- |
| Orientation | Apply the camera's rotation, then remove all metadata (this also removes GPS location, a privacy risk) |
| Sizes | Make 3 widths, for example 480, 960, 1600 px. Never upscale a small image |
| Format | WebP or AVIF with a JPEG fallback when the build allows |
| Quality | About 75 to 82 for photos, higher for portraits and product shots |
| Weight | Hero up to about 200 KB, gallery images up to about 120 KB each at their largest size |
| Dimensions | Always set `width` and `height` so the page does not jump |
| Loading | Hero: eager and high priority. Everything below the first screen: lazy |
| Placeholder | A tiny blurred version or the photo's average colour until the image loads |
| Low-resolution photo | Warn the user, show it smaller, avoid full-bleed use |
| Transparent logos | Keep PNG or SVG, never crop. On dark backgrounds use a light variant or a white chip |

Total budget: first screen under about 500 KB including the hero. The rest loads as the visitor scrolls.

## 4. Use photos well in the design

| Technique | Detail |
| :--- | :--- |
| Photo-led hero | Full-bleed or split. Add a soft gradient behind text so it stays readable |
| Palette from the photo | Pick the accent and background tint from the hero photo so the page feels made for it |
| Focal point | Use `object-position` so faces are not cropped. Default portraits to the top |
| Consistent crops | One aspect ratio per grid (4:5 for products, 1:1 for people) |
| Mixed orientations | Masonry or a collage, not a forced crop |
| Captions | Short, human, and from the user's own words |
| Alt text | Describe what is shown. Ask the user for names when it matters |
| Timeline | One photo per milestone, for example "Sam so far" |
| Rotating hero | 2 to 4 photos crossfading slowly, paused on hover and with reduced motion |
| Speaker and trainer cards | Circular or rounded crop, subtle colour lift on hover |
| Sponsor strip | Logos at equal visual weight, a calm grey that lifts on hover |

### Rich gallery experience

| Feature | Behaviour |
| :--- | :--- |
| Grid | Masonry, polaroid scatter, or uniform tiles to fit the tone |
| Lightbox | Opens from the thumbnail, arrow keys and swipe, Esc to close, focus returns, preloads the next image |
| Carousel | CSS scroll-snap with buttons, no library |
| Albums | Tabs per day or event when there are many photos |
| Download | Offer only when the user wants guests to keep photos |

## 5. Image slots in content

Keep every image in one place so later additions are one-line edits.

```ts
export const images = {
  hero: { src: "images/hero", alt: "Sam in a dinosaur hat", focal: "50% 20%" },
  gallery: [
    { src: "images/g1", alt: "First steps in the park", caption: "First steps" },
  ],
} as const;
```

Starter component:

```tsx
type Img = { src: string; alt: string; focal?: string; w: number; h: number };

export function Photo({ img, eager = false }: { img?: Img; eager?: boolean }) {
  if (!img) return <div className="photo-slot" role="img" aria-label="Photo placeholder" />;
  return (
    <img
      src={`${img.src}-960.webp`}
      srcSet={`${img.src}-480.webp 480w, ${img.src}-960.webp 960w, ${img.src}-1600.webp 1600w`}
      sizes="(min-width: 900px) 50vw, 100vw"
      width={img.w}
      height={img.h}
      alt={img.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...(eager ? { fetchPriority: "high" as const } : {})}
      style={{ objectFit: "cover", objectPosition: img.focal ?? "50% 30%" }}
    />
  );
}
```

## 6. Lightweight motion

Motion should guide the eye and confirm actions, not decorate everything.

### Rules

| Rule | Why |
| :--- | :--- |
| Animate `transform` and `opacity` only | Stays smooth on cheap phones |
| CSS first, then a few lines of JavaScript | Tiny cost, no library needed for most effects |
| One signature effect plus small UI feedback | More feels noisy |
| At most about 3 things moving at once in view | Keeps focus and battery |
| Durations: 150 to 250 ms for UI, 400 to 700 ms for reveals | Feels responsive |
| Stagger by 60 to 100 ms | Reads as a sequence |
| Pause loops when off-screen, on hover and on reduced motion | Saves battery, respects users |
| Never animate big blurs, shadows or layout properties | Causes jank |
| Never delay content behind an animation | Visitors should read at once |

### Where motion helps

| Place | Effect |
| :--- | :--- |
| Hero | Staggered fade-up of name, date and button; a slow Ken Burns on the photo |
| Images | Soft reveal (fade and slight scale, or a clip-path wipe) as they enter |
| Gallery | Hover or focus lift, lightbox opening from the thumbnail |
| Countdown | Digits tick with a small slide, once per second |
| Stats | Count up once when first seen |
| Buttons | Press feedback, a short ripple or confetti on the main action |
| Sticky bar | Slides in after the hero |
| Tabs and accordions | Underline slide, smooth height change |
| Loading images | Blur-up fade, no spinners |
| Scroll position | Thin progress bar |

### Starter snippets

Tiny reveal (vanilla, about 10 lines):

```ts
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}, { rootMargin: "-60px" });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
```

```css
.reveal { opacity: 0; transform: translateY(20px); transition: opacity .5s ease-out, transform .5s ease-out; }
.reveal.in { opacity: 1; transform: none; }

.img-reveal { clip-path: inset(0 0 100% 0); transition: clip-path .7s ease-out; }
.img-reveal.in { clip-path: inset(0); }

.kenburns { animation: kb 18s ease-in-out infinite alternate; }
@keyframes kb { from { transform: scale(1); } to { transform: scale(1.08); } }

.thumb { transition: transform .25s ease, box-shadow .25s ease; }
.thumb:hover, .thumb:focus-visible { transform: translateY(-4px) scale(1.02); }

@media (prefers-reduced-motion: reduce) {
  .reveal, .img-reveal { opacity: 1; transform: none; clip-path: none; transition: none; }
  .kenburns, .thumb { animation: none; transition: none; }
}
```

Scroll-driven CSS animations can replace the script where the browser supports them. Use them only as an enhancement with the script as the fallback.

## 7. Checks for images and motion

| Check | Pass when |
| :--- | :--- |
| First screen | Hero image loads fast, text readable over it |
| Weight | Total first load under about 500 KB, nothing huge below |
| Sharpness | No blurry or stretched photos |
| Layout shift | No jumping while images load |
| Privacy | No location data left in files, faces shown only with consent |
| Missing photos | Slots look intentional, not broken |
| Motion | Smooth on a low-end phone, off with reduced motion |
| Content | Nothing hidden until an animation finishes |
