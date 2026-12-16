// All editable text lives here. Everything below is SAMPLE content: replace it.
export type EventItem = {
  title: string;
  kind: "Technical" | "Non-technical";
  blurb: string;
  team: string;
};

export const content = {
  name: "TechSpark",
  year: 2027,
  college: "Greenfield College of Engineering (sample)",
  department: "Department of Computer Science",
  theme: "Build what's next",
  tagline: "Two days of contests, talks and workshops for curious builders.",
  startISO: "2027-02-18T09:00:00",
  endISO: "2027-02-19T17:00:00",
  venue: {
    name: "Main Auditorium and Seminar Halls",
    address: "Greenfield College campus (sample address)",
    note: "Show your registration pass at the gate. Food court open both days.",
  },
  // Sample link. Replace with the organiser's own registration page or form.
  registerUrl: "https://example.com/register",
  events: [
    { title: "Hack the Night", kind: "Technical", blurb: "A 12-hour build sprint on a surprise problem statement.", team: "Teams of 2 to 4" },
    { title: "Paper Presentation", kind: "Technical", blurb: "Present your research idea to a panel of faculty.", team: "Teams of 1 to 2" },
    { title: "Code Debugging", kind: "Technical", blurb: "Find the bugs fastest. Three rounds, rising difficulty.", team: "Solo" },
    { title: "Robo Race", kind: "Technical", blurb: "Bring a bot, beat the track, beat the clock.", team: "Teams of 2 to 4" },
    { title: "Tech Quiz", kind: "Non-technical", blurb: "Gadgets, internet history and everything in between.", team: "Teams of 2" },
    { title: "Design Sprint", kind: "Non-technical", blurb: "Sketch a product pitch in 90 minutes and sell it.", team: "Teams of 2 to 3" },
  ] as EventItem[],
  days: [
    {
      label: "Day 1",
      date: "Thu, 18 Feb",
      items: [
        { time: "9:00 AM", title: "Registration and welcome", room: "Main lobby" },
        { time: "10:00 AM", title: "Inauguration", room: "Main Auditorium" },
        { time: "11:30 AM", title: "Keynote", room: "Main Auditorium" },
        { time: "2:00 PM", title: "Paper Presentation and Code Debugging", room: "Seminar Halls" },
        { time: "9:00 PM", title: "Hack the Night begins", room: "Lab block" },
      ],
    },
    {
      label: "Day 2",
      date: "Fri, 19 Feb",
      items: [
        { time: "9:30 AM", title: "Hack the Night demos", room: "Lab block" },
        { time: "11:00 AM", title: "Robo Race", room: "Open ground" },
        { time: "1:30 PM", title: "Tech Quiz and Design Sprint", room: "Seminar Halls" },
        { time: "4:00 PM", title: "Valedictory and prizes", room: "Main Auditorium" },
      ],
    },
  ],
  speakers: [
    { name: "Keynote speaker", role: "To be announced" },
    { name: "Industry guest", role: "To be announced" },
    { name: "Alumni guest", role: "To be announced" },
  ],
  sponsors: ["Sponsor logo", "Sponsor logo", "Sponsor logo", "Sponsor logo", "Sponsor logo", "Sponsor logo"],
  faq: [
    { q: "Who can take part?", a: "Students from any college. Bring a valid college ID." },
    { q: "Is there a registration fee?", a: "Sample answer: add the fee, or say it is free." },
    { q: "Can I join more than one event?", a: "Yes, as long as the event timings do not clash. Check the schedule." },
    { q: "Will certificates be given?", a: "Sample answer: add the certificate policy." },
  ],
  contacts: [
    { name: "Student coordinator", detail: "Contact details to be added" },
    { name: "Faculty coordinator", detail: "Contact details to be added" },
  ],
};
