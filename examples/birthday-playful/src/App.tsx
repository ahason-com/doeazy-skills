import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { content } from "./content";
import { useCountdown } from "./useCountdown";
import { Reveal } from "./Reveal";
import { burst } from "./confetti";
import { downloadIcs, googleCalendarUrl, mapUrl, whatsappUrl } from "./calendar";

const when = new Date(content.dateISO);
const dateText = when.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
const shortDate = when.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const timeText = when.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit", hour12: true });

const BALLOONS = [
  { color: "#FF6B8B", left: "6%", delay: "0s", size: 70 },
  { color: "#FFD93D", left: "22%", delay: "-2s", size: 56 },
  { color: "#6BCB77", left: "74%", delay: "-1s", size: 64 },
  { color: "#6EC5FF", left: "88%", delay: "-3s", size: 52 },
  { color: "#B28DFF", left: "46%", delay: "-4s", size: 48 },
];

function Balloon({ color, size }: { color: string; size: number }) {
  return (
    <svg width={size} height={size * 1.7} viewBox="0 0 60 102" aria-hidden="true">
      <ellipse cx="30" cy="32" rx="26" ry="30" fill={color} />
      <ellipse cx="21" cy="21" rx="7" ry="10" fill="#fff" opacity="0.35" />
      <path d="M26 62h8l-4 7z" fill={color} />
      <path d="M30 69c-6 10 6 16 0 32" stroke="#2B2340" strokeWidth="1.5" fill="none" opacity="0.5" />
    </svg>
  );
}

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="balloons" aria-hidden="true">
        {BALLOONS.map((b, i) => (
          <span key={i} className="balloon" style={{ left: b.left, animationDelay: b.delay }}>
            <Balloon color={b.color} size={b.size} />
          </span>
        ))}
      </div>
      <p className="stamp">{shortDate} · {timeText}</p>
      <h1>
        <span className="name">{content.childName}</span> is turning{" "}
        <span className="age" aria-label={`${content.age}`}>{content.age}</span>!
      </h1>
      <p className="lead">{content.tagline}</p>
      <a className="btn" href="#rsvp">RSVP now</a>
    </header>
  );
}

function Countdown() {
  const c = useCountdown(content.dateISO);
  if (c.done) {
    return <p className="countdown-done">The party is on! Have the best time.</p>;
  }
  const cells: [number, string][] = [
    [c.days, "Days"],
    [c.hours, "Hours"],
    [c.minutes, "Minutes"],
    [c.seconds, "Seconds"],
  ];
  return (
    <div className="countdown" role="timer" aria-label="Time until the party">
      {cells.map(([n, label]) => (
        <div className="cd-cell" key={label}>
          <span className="cd-num">{String(n).padStart(2, "0")}</span>
          <span className="cd-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

function Details() {
  return (
    <section className="section" aria-labelledby="details-h">
      <Reveal><h2 id="details-h">Party details</h2></Reveal>
      <div className="cards">
        <Reveal><article className="sticker s1"><h3>When</h3><p>{dateText}</p><p>{timeText}</p></article></Reveal>
        <Reveal delay={0.08}><article className="sticker s2"><h3>Where</h3><p>{content.venue.name}</p><p>{content.venue.address}</p></article></Reveal>
        <Reveal delay={0.16}><article className="sticker s3"><h3>Theme</h3><p>{content.theme}</p>
          <ul className="swatches" aria-label="Dress code colours">
            {content.dressCode.map((c) => (
              <li key={c.hex}><i style={{ background: c.hex }} />{c.name}</li>
            ))}
          </ul></article></Reveal>
      </div>
    </section>
  );
}

function Schedule() {
  return (
    <section className="section alt" aria-labelledby="sched-h">
      <Reveal><h2 id="sched-h">Plan for the day</h2></Reveal>
      <ol className="timeline">
        {content.schedule.map((s, i) => (
          <Reveal as="li" key={s.time} delay={i * 0.06}>
            <span className="t-time">{s.time}</span><span className="t-title">{s.title}</span>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function Venue() {
  return (
    <section className="section" aria-labelledby="venue-h">
      <Reveal><h2 id="venue-h">Find us</h2></Reveal>
      <Reveal>
        <div className="venue">
          <div>
            <h3>{content.venue.name}</h3>
            <p>{content.venue.address}</p>
            <p className="note">{content.venue.note}</p>
          </div>
          <div className="venue-actions">
            <a className="btn" href={mapUrl()} target="_blank" rel="noreferrer">Open in Maps</a>
            <a className="btn ghost" href={googleCalendarUrl()} target="_blank" rel="noreferrer">Add to Google Calendar</a>
            <button className="btn ghost" type="button" onClick={downloadIcs}>Download .ics</button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Gallery() {
  const tilts = ["-3deg", "2deg", "-1.5deg", "3deg"];
  const fills = ["#FFD6E0", "#C9F2E3", "#FFF1B8", "#D9ECFF"];
  return (
    <section className="section alt" aria-labelledby="gal-h">
      <Reveal><h2 id="gal-h">Sam so far</h2></Reveal>
      <div className="polaroids">
        {content.gallery.map((cap, i) => (
          <Reveal key={cap} delay={i * 0.06}>
            <figure className="polaroid" style={{ ["--tilt" as string]: tilts[i % 4] }}>
              <div className="photo" style={{ background: fills[i % 4] }} role="img" aria-label={`Photo placeholder: ${cap}`}>
                <span>Photo</span>
              </div>
              <figcaption>{cap}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Rsvp() {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => burst(e.clientX, e.clientY);
  return (
    <section className="section rsvp" id="rsvp" aria-labelledby="rsvp-h">
      <Reveal>
        <h2 id="rsvp-h">Will you come?</h2>
        <p className="lead">Tap the button and send a quick message on WhatsApp.</p>
        <a className="btn big" href={whatsappUrl()} target="_blank" rel="noreferrer" onClick={onClick}>
          RSVP on WhatsApp
        </a>
        <p className="host">{content.hostLine}</p>
      </Reveal>
    </section>
  );
}

function StickyBar() {
  const [show, setShow] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <>
      <div ref={sentinel} className="sentinel" aria-hidden="true" />
      <div className={`sticky-bar${show ? " on" : ""}`}>
        <span>{shortDate} · {timeText}</span>
        <a className="btn small" href="#rsvp">RSVP</a>
      </div>
    </>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#details-h">Skip to details</a>
      <Hero />
      <StickyBar />
      <main>
        <section className="section countdown-wrap" aria-label="Countdown">
          <Countdown />
        </section>
        <Details />
        <Schedule />
        <Venue />
        <Gallery />
        <Rsvp />
      </main>
      <footer className="footer">
        <p>Sample site made with the <strong>doeazy-website</strong> skill. All text is sample content.</p>
      </footer>
    </>
  );
}
