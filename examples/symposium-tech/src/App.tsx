import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { content } from "./content";
import { useCountdown } from "./useCountdown";
import { Reveal } from "./Reveal";
import { downloadIcs, googleCalendarUrl, mapUrl } from "./calendar";

const start = new Date(content.startISO);
const end = new Date(content.endISO);
const dayFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const rangeText = `${dayFmt.format(start)} – ${dayFmt.format(end)} ${content.year}`;

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="grid-bg" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-text">
          <p className="eyebrow">{content.college}</p>
          <h1>
            <span className="grad">{content.name}</span>
            <span className="year">{content.year}</span>
          </h1>
          <p className="theme">{content.theme}</p>
          <p className="lead">{content.tagline}</p>
          <div className="hero-actions">
            <a className="btn" href={content.registerUrl} target="_blank" rel="noreferrer">Register now</a>
            <a className="btn ghost" href="#events">See events</a>
          </div>
        </div>
        <aside className="pass" aria-label="Event pass">
          <p className="pass-top">ADMIT ONE</p>
          <p className="pass-name">{content.name} {content.year}</p>
          <dl>
            <div><dt>Dates</dt><dd>{rangeText}</dd></div>
            <div><dt>Venue</dt><dd>{content.venue.name}</dd></div>
            <div><dt>Hosted by</dt><dd>{content.department}</dd></div>
          </dl>
          <div className="barcode" aria-hidden="true" />
        </aside>
      </div>
    </header>
  );
}

function Countdown() {
  const c = useCountdown(content.startISO);
  if (c.done) return <p className="countdown-done">The symposium has begun. See you there!</p>;
  const cells: [number, string][] = [
    [c.days, "Days"],
    [c.hours, "Hours"],
    [c.minutes, "Minutes"],
    [c.seconds, "Seconds"],
  ];
  return (
    <div className="countdown" role="timer" aria-label="Time until the symposium starts">
      {cells.map(([n, label]) => (
        <div className="cd-cell" key={label}>
          <span className="cd-num">{String(n).padStart(2, "0")}</span>
          <span className="cd-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

function Stats() {
  const stats: [number, string][] = [
    [content.days.length, "Days"],
    [content.events.length, "Events"],
    [content.speakers.length, "Guests"],
  ];
  return (
    <ul className="stats" aria-label="At a glance">
      {stats.map(([n, l]) => (
        <li key={l}><strong>{n}</strong><span>{l}</span></li>
      ))}
    </ul>
  );
}

function Events() {
  const [filter, setFilter] = useState<"All" | "Technical" | "Non-technical">("All");
  const shown = content.events.filter((e) => filter === "All" || e.kind === filter);
  const chips: ("All" | "Technical" | "Non-technical")[] = ["All", "Technical", "Non-technical"];
  return (
    <section className="section" id="events" aria-labelledby="events-h">
      <Reveal><h2 id="events-h">Events</h2></Reveal>
      <div className="chips" role="group" aria-label="Filter events">
        {chips.map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="event-grid">
        {shown.map((e) => (
          <article className="card event" key={e.title}>
            <span className={`tag ${e.kind === "Technical" ? "tech" : "fun"}`}>{e.kind}</span>
            <h3>{e.title}</h3>
            <p>{e.blurb}</p>
            <p className="meta">{e.team}</p>
            <a className="link" href={content.registerUrl} target="_blank" rel="noreferrer">
              Register <span aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Schedule() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = content.days.length;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const next = (active + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
      setActive(next);
      refs.current[next]?.focus();
    }
  };
  const day = content.days[active];
  return (
    <section className="section alt" id="schedule" aria-labelledby="sched-h">
      <div className="wrap">
        <Reveal><h2 id="sched-h">Schedule</h2></Reveal>
        <div className="tabs" role="tablist" aria-label="Choose a day" onKeyDown={onKey}>
          {content.days.map((d, i) => (
            <button
              key={d.label}
              ref={(el) => { refs.current[i] = el; }}
              role="tab"
              id={`tab-${i}`}
              aria-selected={active === i}
              aria-controls="tabpanel"
              tabIndex={active === i ? 0 : -1}
              className="tab"
              type="button"
              onClick={() => setActive(i)}
            >
              <strong>{d.label}</strong><span>{d.date}</span>
            </button>
          ))}
        </div>
        <ol className="timeline" id="tabpanel" role="tabpanel" aria-labelledby={`tab-${active}`}>
          {day.items.map((s) => (
            <li key={s.time + s.title}>
              <span className="t-time">{s.time}</span>
              <span className="t-title">{s.title}</span>
              <span className="t-room">{s.room}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Speakers() {
  return (
    <section className="section" aria-labelledby="spk-h">
      <Reveal><h2 id="spk-h">Guests</h2></Reveal>
      <div className="speakers">
        {content.speakers.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.08}>
            <article className="card speaker">
              <div className="avatar" role="img" aria-label="Photo placeholder">{s.name.charAt(0)}</div>
              <h3>{s.name}</h3>
              <p className="meta">{s.role}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Sponsors() {
  const items = [...content.sponsors, ...content.sponsors];
  return (
    <section className="section alt" aria-labelledby="sp-h">
      <div className="wrap">
        <Reveal><h2 id="sp-h">Sponsors</h2></Reveal>
      </div>
      <div className="marquee" aria-label="Sponsor logo placeholders">
        <div className="marquee-track">
          {items.map((s, i) => (
            <span className="logo-slot" key={i} aria-hidden={i >= content.sponsors.length}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Venue() {
  return (
    <section className="section" aria-labelledby="venue-h">
      <Reveal><h2 id="venue-h">Venue</h2></Reveal>
      <Reveal>
        <div className="venue card">
          <div>
            <h3>{content.venue.name}</h3>
            <p>{content.venue.address}</p>
            <p className="meta">{content.venue.note}</p>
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

function Faq() {
  return (
    <section className="section alt" aria-labelledby="faq-h">
      <div className="wrap narrow">
        <Reveal><h2 id="faq-h">Questions</h2></Reveal>
        {content.faq.map((f) => (
          <details className="faq" key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Register() {
  return (
    <section className="section register" id="register" aria-labelledby="reg-h">
      <Reveal>
        <h2 id="reg-h">Ready to spark?</h2>
        <p className="lead">Pick your events and register your team.</p>
        <a className="btn big" href={content.registerUrl} target="_blank" rel="noreferrer">Register now</a>
        <ul className="contacts">
          {content.contacts.map((c) => (
            <li key={c.name}><strong>{c.name}</strong><span>{c.detail}</span></li>
          ))}
        </ul>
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
        <span>{content.name} {content.year} · {rangeText}</span>
        <a className="btn small" href={content.registerUrl} target="_blank" rel="noreferrer">Register</a>
      </div>
    </>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#events">Skip to events</a>
      <Hero />
      <StickyBar />
      <main>
        <section className="section top" aria-label="Countdown and highlights">
          <Countdown />
          <Stats />
        </section>
        <Events />
        <Schedule />
        <Speakers />
        <Sponsors />
        <Venue />
        <Faq />
        <Register />
      </main>
      <footer className="footer">
        <p>Sample site made with the <strong>doeazy-website</strong> skill. All text is sample content.</p>
      </footer>
    </>
  );
}
