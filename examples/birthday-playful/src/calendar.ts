import { content } from "./content";

const pad = (n: number) => String(n).padStart(2, "0");

// Floating local time, for example 20270117T160000
function stamp(d: Date) {
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
}

function range() {
  const start = new Date(content.dateISO);
  const end = new Date(start.getTime() + content.durationHours * 3_600_000);
  return { start: stamp(start), end: stamp(end) };
}

const title = `${content.childName}'s ${content.age}th birthday`;
const where = `${content.venue.name}, ${content.venue.address}`;

export function googleCalendarUrl() {
  const { start, end } = range();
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
  const { start, end } = range();
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//doeazy-skills//birthday-sample//EN",
    "BEGIN:VEVENT",
    `UID:${start}-birthday@doeazy-skills`,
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
  a.download = "birthday.ics";
  a.click();
  URL.revokeObjectURL(url);
}

export function mapUrl() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(where)}`;
}

export function whatsappUrl() {
  const n = content.rsvpNumber.replace(/\D/g, "");
  return `https://wa.me/${n}?text=${encodeURIComponent(content.rsvpMessage)}`;
}
