# Doeazy UI Component Library

Rich, reusable pieces for birthday, symposium, workshop and wedding sites. Pick a few, combine them, never use all.
Everything is static: React + Tailwind + Motion, plus plain CSS and inline SVG. No external scripts or images.

## 1. How to choose

```
Type ──► Preset (playbook) ──► 1 hero + 1 signature effect + 3–5 section components + 1 sticky CTA
```

| Rule | Why |
| :--- | :--- |
| One signature effect per site (aurora, confetti, marquee, spotlight) | Several compete and feel cheap |
| One hero, chosen from section 2 | The first screen sets the tone |
| Always a sticky or repeated primary CTA | Register, RSVP or add to calendar |
| Test with the real name and real date | Long names break layouts |

## 2. Heroes

| Hero | Look | Best for |
| :--- | :--- | :--- |
| Poster | Giant type fills the screen, one accent word, date as a stamp | Symposium, fest, party |
| Ticket | Hero is an event pass with notched edges, date, seat and a barcode made from CSS | Workshop, symposium |
| Countdown | Name above, huge live countdown as the main visual | Birthday, any dated event |
| Aurora | Slow-moving blurred gradient blobs behind centred text | Tech, night parties, dark luxe |
| Split | Text on one side, photo or SVG art on the other, stacks on phones | Workshop, personal |
| Sticker | Name on a wobbling badge, balloons and stars floating | Kids and teen birthdays |
| Monogram | Initials in a thin ornate ring, soft fade-in | Wedding |

## 3. Countdown styles

| Style | How |
| :--- | :--- |
| Big digits | Four large numbers with small labels, tabular numerals |
| Flip cards | Two-half cards that flip when a digit changes, CSS `rotateX` |
| Ring | SVG circles that drain as time passes (`stroke-dashoffset`) |
| Message | Replace with "Happening now" and then "See you next time" once passed |

## 4. Cards

| Card | Contents | Notes |
| :--- | :--- | :--- |
| Event card | Title, one line, team size, prize, Register link | Hover lift, focus ring |
| Speaker card | Photo slot, name, role, one line | Photo slot labelled if no image |
| Pass card | Notched ticket with details | Use CSS `mask` or radial gradients for the notches |
| Glass card | Blurred translucent panel over a gradient | Needs a colourful background to look right |
| Sticker card | Tilted card with thick border and offset shadow | Playful presets |
| Flip card | Front title, back details | Provide a tap alternative on touch |

## 5. Schedule and info

| Component | Pattern |
| :--- | :--- |
| Vertical timeline | Line down the side, dots per slot, time, title, room |
| Day tabs | Buttons switch Day 1, Day 2, Day 3 (`role="tablist"`) |
| Agenda accordion | Session title opens abstract and speaker |
| Venue card | Name, address, map link, parking and transport notes |
| Dress code | Colour swatches with names |
| Stats strip | Three or four numbers (events, prizes, colleges), only if given by the user |
| FAQ | Accessible accordion, 4 to 6 questions |
| Sponsors | Logo marquee or grid with labelled placeholders |
| Contact | Coordinator cards with `tel:` and `mailto:` links |

## 6. Gallery and media

| Pattern | Use |
| :--- | :--- |
| Masonry grid | Mixed photo sizes, CSS columns |
| Polaroid scatter | Rotated frames with captions, birthday and wedding |
| Lightbox | Keyboard and swipe friendly, returns focus on close |
| Marquee strip | Slow horizontal loop of photos or sponsor logos, pauses on hover |

## 7. Calls to action

| CTA | Behaviour |
| :--- | :--- |
| Sticky bottom bar | Shows on phones after the hero: Register or RSVP |
| Add to calendar group | Google link plus `.ics` download |
| WhatsApp floating button | `wa.me` link, number from the user only |
| Share button | `navigator.share` when available, copy-link fallback |
| Magnetic button | Slight pull toward the pointer on desktop. Off for touch and reduced motion |

## 8. Backgrounds and decoration

| Effect | Recipe |
| :--- | :--- |
| Aurora | 3 large blurred radial gradients, slow `translate` animation |
| Mesh gradient | Layered `radial-gradient` backgrounds in palette colours |
| Grid or circuit | Repeating `linear-gradient` lines or inline SVG pattern with a faint mask |
| Noise texture | Inline SVG `feTurbulence` at low opacity for paper or film grain |
| Confetti burst | Small canvas or SVG pieces fired once on load or on RSVP click |
| Floating balloons | Inline SVG balloons drifting upward with staggered delays |
| Spotlight | Radial gradient follows the pointer, desktop only |
| Marquee text | Giant outlined words scrolling slowly between sections |
| Scroll progress | Thin bar at the top tied to scroll position |
| Floral corners | Inline SVG ornaments for wedding |

## 9. Motion patterns

| Pattern | Rule |
| :--- | :--- |
| Scroll reveal | Fade and rise 24 px once, 400 to 600 ms |
| Stagger | 60 to 100 ms between siblings |
| Hover | Lift 4 px, soft shadow, never move layout |
| Parallax-lite | Background shifts 10 to 20 percent slower than content |
| Reduced motion | Replace all of the above with static or fade only |

## 10. Starter code

### Design tokens (CSS)

```css
:root {
  --bg: #0b1020;
  --fg: #f4f6ff;
  --muted: #a7b0d0;
  --primary: #7c5cff;
  --accent: #22d3ee;
  --radius: 20px;
  --shadow: 0 10px 30px rgb(0 0 0 / 0.25);
  --step-0: clamp(1rem, 0.95rem + 0.3vw, 1.125rem);
  --step-3: clamp(2rem, 1.4rem + 3vw, 3.5rem);
  --step-5: clamp(3rem, 1.5rem + 7vw, 7rem);
}
body { background: var(--bg); color: var(--fg); font-size: var(--step-0); line-height: 1.6; }
p { max-width: 68ch; }
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
}
```

### Countdown hook (React + TypeScript)

```tsx
import { useEffect, useState } from "react";

export function useCountdown(targetISO: string) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const ms = Math.max(0, new Date(targetISO).getTime() - now);
  return {
    done: ms === 0,
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    minutes: Math.floor(ms / 60_000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  };
}
```

### Scroll reveal (Motion for React)

```tsx
import { motion, useReducedMotion } from "motion/react";

export function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
```

### Pass (ticket) card with notches (CSS)

```css
.pass {
  --notch: 14px;
  background: var(--fg);
  color: var(--bg);
  border-radius: var(--radius);
  padding: 1.5rem 1.75rem;
  -webkit-mask:
    radial-gradient(circle var(--notch) at 0 50%, #0000 98%, #000) left / 51% 100% no-repeat,
    radial-gradient(circle var(--notch) at 100% 50%, #0000 98%, #000) right / 51% 100% no-repeat;
          mask:
    radial-gradient(circle var(--notch) at 0 50%, #0000 98%, #000) left / 51% 100% no-repeat,
    radial-gradient(circle var(--notch) at 100% 50%, #0000 98%, #000) right / 51% 100% no-repeat;
}
```

## 11. Type and component by site

| Site | Hero | Signature effect | Sections | Sticky CTA |
| :--- | :--- | :--- | :--- | :--- |
| Kids birthday | Sticker | Floating balloons | Countdown, details, polaroid gallery | RSVP on WhatsApp |
| Teen or adult birthday | Countdown | Aurora or confetti | Details, venue card, dress code | RSVP |
| Symposium | Poster or Ticket | Grid or circuit | Events cards, day tabs, speakers, sponsors marquee, FAQ | Register |
| Workshop | Split or Ticket | Spotlight | Learning outcomes, agenda accordion, speaker card, FAQ | Register |
| Wedding | Monogram | Floral corners | Story, timeline, venue card, polaroid gallery | RSVP on WhatsApp |

## 12. Checks for rich components

| Check | Pass when |
| :--- | :--- |
| Performance | Effects use `transform` and `opacity`, no layout thrash, no heavy blur on phones |
| Accessibility | Tabs, accordions and lightbox work with keyboard, focus visible |
| Reduced motion | Everything calm when the setting is on |
| Contrast | Text stays readable over gradients and images |
| Phones | Nothing overflows at 360 px, tap targets 44 px |
