export function addToCalendar(title: string, start: string, hrs: number, loc: string) {
  const d = new Date(start);
  const f = (x: Date) => x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const esc = (s: string) => s.replace(/[,;]/g, (m) => "\\" + m);
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "BEGIN:VEVENT", `DTSTART:${f(d)}`, `DTEND:${f(new Date(d.getTime() + hrs * 3600e3))}`, `SUMMARY:${esc(title)}`, `LOCATION:${esc(loc)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = `${title.replace(/\W+/g, "-").toLowerCase()}.ics`;
  a.click();
  URL.revokeObjectURL(a.href);
}
