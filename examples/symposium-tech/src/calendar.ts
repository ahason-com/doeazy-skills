import { content } from "./content";

const pad = (n: number) => String(n).padStart(2, "0");

// Floating local time, for example 20270218T090000
function stamp(d: Date) {
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
}

const start = stamp(new Date(content.startISO));
const end = stamp(new Date(content.endISO));
const title = `${content.name} ${content.year}`;
const where = `${content.venue.name}, ${content.venue.address}`;

export function googleCalendarUrl() {
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${start}/${end}`,
    details: content.tagline,
    location: where,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

export function downloadIcs() {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//doeazy-skills//symposium-sample//EN",
    "BEGIN:VEVENT",
    `UID:${start}-symposium@doeazy-skills`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${title}`,
    `LOCATION:${where}`,
    `DESCRIPTION:${content.tagline}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "techspark.ics";
  a.click();
  URL.revokeObjectURL(url);
}

export function mapUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(where)}`;
}
