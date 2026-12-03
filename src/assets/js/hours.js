/*
 * Open-now badge + today's hours - any element with data-hours (built from _data/weekHours.js):
 * the schedule page's hours card and the contact page's hours tile.
 * Uses the gym's own clock (Mississauga = America/Toronto), whatever the visitor's time zone:
 *   - the badge: "Open now · closes 7pm", "Closing soon", "Closed · opens tomorrow at 7am"...
 *   - today's row gets highlighted, with a red line on its track at the current time
 * The hours come from the element's data-hours (Monday first). Inside it: .cs-status (the badge, filled in here),
 * optional .cs-day[data-day] rows (today is highlighted) and optional .cs-today-hours (today's hours as text).
 */
(function () {
	const sections = document.querySelectorAll("[data-hours]");
	sections.forEach(setUp);

	function setUp(section) {
		let days;
		try {
			days = JSON.parse(section.dataset.hours);
		} catch (e) {
			return;
		}

		// the time in Mississauga right now
		const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
			.formatToParts(new Date())
			.reduce((acc, p) => ((acc[p.type] = p.value), acc), {});
		const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
		const today = WEEK.indexOf(parts.weekday.replace(".", ""));
		const now = Number(parts.hour) * 60 + Number(parts.minute);
		if (today < 0) return;

		const pretty = (mins) => {
			const h = Math.floor(mins / 60);
			const m = mins % 60;
			const suffix = h >= 12 ? "pm" : "am";
			return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""}${suffix}`;
		};

		/* ---------- the badge ---------- */
		const t = days[today];
		let state;
		let text;
		if (!t.closed && now >= t.open && now < t.close) {
			const left = t.close - now;
			state = left <= 60 ? "soon" : "open";
			text = left <= 60 ? `Closing soon · closes ${pretty(t.close)}` : `Open now · closes ${pretty(t.close)}`;
		} else {
			state = "closed";
			if (!t.closed && now < t.open) {
				text = `Closed · opens today at ${pretty(t.open)}`;
			} else {
				// the next day that opens
				for (let i = 1; i <= 7; i++) {
					const d = days[(today + i) % 7];
					if (!d.closed) {
						text = `Closed · opens ${i === 1 ? "tomorrow" : d.name} at ${pretty(d.open)}`;
						break;
					}
				}
			}
		}
		const status = section.querySelector(".cs-status");
		if (status && text) {
			status.querySelector(".cs-status-text").textContent = text;
			status.dataset.state = state;
			status.hidden = false;
		}

		/* ---------- today's hours as text ---------- */
		const todayText = section.querySelector(".cs-today-hours");
		if (todayText) todayText.textContent = t.closed ? "Closed today" : `Today ${pretty(t.open)} – ${pretty(t.close)}`;

		/* ---------- today's row, and a "now" line on its track ---------- */
		const row = section.querySelector(`.cs-day[data-day="${today}"]`);
		if (!row) return;
		row.classList.add("is-today");
		const tag = row.querySelector(".cs-today");
		if (tag) tag.hidden = false;

		const START = 6 * 60;
		const END = 20 * 60;
		if (now >= START && now <= END) {
			const line = document.createElement("span");
			line.className = "cs-now";
			line.style.left = (((now - START) / (END - START)) * 100).toFixed(2) + "%";
			line.setAttribute("aria-hidden", "true");
			row.querySelector(".cs-track").appendChild(line);
		}
	}
})();
