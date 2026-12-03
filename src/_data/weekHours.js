// The week's opening hours, one entry per day (Monday first), worked out from client.schemaHours so there's only
// one place to change them. Used by the schedule page's "week at a glance" timeline and its open-now badge.
const client = require("./client.js");

const DAYS = [
    { key: "Mo", name: "Monday", short: "Mon" },
    { key: "Tu", name: "Tuesday", short: "Tue" },
    { key: "We", name: "Wednesday", short: "Wed" },
    { key: "Th", name: "Thursday", short: "Thu" },
    { key: "Fr", name: "Friday", short: "Fri" },
    { key: "Sa", name: "Saturday", short: "Sat" },
    { key: "Su", name: "Sunday", short: "Sun" },
];
const ORDER = DAYS.map((d) => d.key);

const toMinutes = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
};
// 07:00 -> "7am", 13:30 -> "1:30pm"
const pretty = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    const suffix = h >= 12 ? "pm" : "am";
    const hour = h % 12 || 12;
    return m ? `${hour}:${String(m).padStart(2, "0")}${suffix}` : `${hour}${suffix}`;
};

// the timeline runs from 6am to 8pm
const START = 6 * 60;
const END = 20 * 60;

const open = {};
(client.schemaHours || []).forEach((rule) => {
    // "Mo-Th 07:00-19:00" or "Sa 09:00-13:00"
    const [days, times] = rule.split(" ");
    const [from, to] = days.split("-");
    const [openAt, closeAt] = times.split("-");
    const a = ORDER.indexOf(from);
    const b = to ? ORDER.indexOf(to) : a;
    for (let i = a; i <= b; i++) open[ORDER[i]] = { openAt, closeAt };
});

module.exports = {
    start: START,
    end: END,
    // axis labels for the timeline
    ticks: [6, 9, 12, 15, 18, 20].map((h) => ({ label: pretty(`${String(h).padStart(2, "0")}:00`), left: (((h * 60 - START) / (END - START)) * 100).toFixed(2) })),
    days: DAYS.map((d) => {
        const hours = open[d.key];
        if (!hours) return { ...d, closed: true, label: "Closed" };
        const o = toMinutes(hours.openAt);
        const c = toMinutes(hours.closeAt);
        return {
            ...d,
            closed: false,
            open: o,
            close: c,
            label: `${pretty(hours.openAt)} – ${pretty(hours.closeAt)}`,
            // position of the bar on the 6am-8pm track, in %
            left: (((o - START) / (END - START)) * 100).toFixed(2),
            width: (((c - o) / (END - START)) * 100).toFixed(2),
        };
    }),
};
