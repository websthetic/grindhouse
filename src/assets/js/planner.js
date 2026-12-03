/*
 * "Build your week" planner (components/planner.html). Semi-private or private (they can't be combined), the days
 * and a time for each day in -> the matching membership or private package and the price out, updated on every
 * change. The plan is copied into the Netlify form's hidden fields, and kept in localStorage so a returning
 * visitor picks up where they left off. Prices come from _data/plans.js via #planner-data.
 */
(function () {
	const root = document.querySelector(".gh-planner");
	const dataEl = document.getElementById("planner-data");
	if (!root || !dataEl) return;

	const data = JSON.parse(dataEl.textContent);
	const num = (s) => Number(String(s).replace(/[^0-9.]/g, ""));
	// semi-private: 1x, 2x, unlimited per month
	const SEMI = data.semi.map((p) => ({ name: p.name, price: num(p.amount) }));
	// private packs, smallest first
	const PACKS = data.private.map((p) => ({ sessions: p.sessions, total: num(p.amount), rate: num(p.perSession) })).sort((a, b) => a.sessions - b.sessions);
	const WEEKS_PER_MONTH = 52 / 12;

	const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat"];
	const DAY_NAME = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat" };
	// opening hours: Mon-Thu 7am-7pm, Fri 7am-4pm, Sat 9am-1pm
	const TIME = { early: "7–9am", midday: "11:30am–1:30pm", evening: "4–7pm", afternoon: "1–4pm", sat: "9am–1pm" };
	const STORE = "gh-planner-v3";

	const $ = (id) => document.getElementById(id);
	const money = (n) => "$" + Math.round(n).toLocaleString("en-CA");
	const checked = (name) => (root.querySelector(`input[name="${name}"]:checked`) || {}).value;

	const picked = new Set();

	function getState() {
		return {
			mode: checked("pl-mode"),
			days: DAYS.filter((d) => picked.has(d)).map((d) => ({ day: d, time: checked(`pl-${d}-time`) })),
		};
	}

	function price(s) {
		const n = s.days.length;
		if (!n) return { n, plan: "", lines: [], amount: 0, per: "/ month", note: "Plus HST" };

		if (s.mode === "semi") {
			const plan = SEMI[Math.min(n, SEMI.length) - 1];
			return {
				n,
				plan: `Semi-private, ${plan.name.toLowerCase()}`,
				lines: [`Semi-private, ${plan.name.toLowerCase()}`],
				amount: plan.price,
				per: "/ month",
				note: `${n} session${n > 1 ? "s" : ""} a week · plus HST`,
			};
		}

		// private: the smallest pack that lasts about two months at this pace (else the biggest)
		const pack = PACKS.find((p) => p.sessions / n >= 8) || PACKS[PACKS.length - 1];
		const weeks = Math.round(pack.sessions / n);
		const plan = `Private, ${n}x a week (${pack.sessions}-session pack, ${money(pack.total)})`;
		return {
			n,
			plan,
			lines: [`Private, ${n}x a week`, `${pack.sessions}-session pack, ${money(pack.total)} · lasts about ${weeks} weeks`],
			amount: n * WEEKS_PER_MONTH * pack.rate,
			per: "/ month",
			note: `Estimate at ${money(pack.rate)} a session · plus HST`,
		};
	}

	/* ---------- Render ---------- */
	const amountEl = $("planner-amount");
	let shown = 0;
	let raf = 0;
	function countTo(target) {
		cancelAnimationFrame(raf);
		const from = shown;
		const start = performance.now();
		const step = (now) => {
			const t = Math.min((now - start) / 400, 1);
			shown = from + (target - from) * (1 - Math.pow(1 - t, 3));
			amountEl.textContent = money(shown);
			if (t < 1) raf = requestAnimationFrame(step);
		};
		raf = requestAnimationFrame(step);
	}

	function render() {
		const s = getState();
		const p = price(s);

		DAYS.forEach((d) => {
			const on = picked.has(d);
			root.querySelector(`[data-day="${d}"]`).setAttribute("aria-pressed", String(on));
			const row = root.querySelector(`[data-row="${d}"]`);
			if (on && row.hidden) {
				row.hidden = false;
				row.classList.remove("cs-in");
				void row.offsetWidth; // restart the entrance fade
				row.classList.add("cs-in");
			} else if (!on) row.hidden = true;
		});
		$("planner-empty").hidden = p.n > 0;

		$("planner-plan").innerHTML = p.n ? p.lines.map((x, i) => `<span${i ? ' class="cs-plan-sub"' : ""}>${x}</span>`).join("") : "<span>Pick at least one day</span>";
		countTo(p.amount);
		amountEl.nextElementSibling.textContent = p.per;
		$("planner-sub").textContent = p.note;
		$("planner-mini-amount").textContent = `${money(p.amount)}/mo`;
		$("planner-open").disabled = !p.n;

		// fill the form for the owner
		const f = $("planner-form").elements;
		f.training.value = s.mode === "semi" ? "Semi-private" : "Private";
		f.schedule.value = s.days.map((d) => `${DAY_NAME[d.day]} ${TIME[d.time]}`).join(", ");
		f["sessions-per-week"].value = String(p.n);
		f.plan.value = p.plan;
		f.price.value = `${s.mode === "private" ? "about " : ""}${money(p.amount)}/month + HST`;
		$("planner-recap").textContent = `${p.plan} · ${s.mode === "private" ? "about " : ""}${money(p.amount)}/month`;

		try {
			localStorage.setItem(STORE, JSON.stringify(s));
		} catch (e) {}
	}

	/* ---------- Events ---------- */
	root.addEventListener("click", (e) => {
		const day = e.target.closest("[data-day]");
		if (!day) return;
		const d = day.dataset.day;
		picked.has(d) ? picked.delete(d) : picked.add(d);
		render();
	});
	root.addEventListener("change", (e) => {
		if (e.target.name && e.target.name.startsWith("pl-")) render();
	});

	// the form takes the price's place, "back" swaps it again
	const summary = $("planner-summary");
	const form = $("planner-form");
	const openBtn = $("planner-open");
	function showForm(open) {
		summary.hidden = open;
		form.hidden = !open;
		openBtn.setAttribute("aria-expanded", String(open));
		const shownEl = open ? form : summary;
		shownEl.classList.remove("cs-in");
		void shownEl.offsetWidth; // restart the fade
		shownEl.classList.add("cs-in");
		if (open) form.elements.name.focus({ preventScroll: true });
		else openBtn.focus({ preventScroll: true });
	}
	openBtn.addEventListener("click", () => showForm(true));
	$("planner-back").addEventListener("click", () => showForm(false));
	form.addEventListener("submit", render);

	/* ---------- Start: the saved plan, or Tuesday + Thursday evenings ---------- */
	let saved = null;
	try {
		saved = JSON.parse(localStorage.getItem(STORE));
	} catch (e) {}
	const tick = (name, value) => {
		const input = root.querySelector(`input[name="${name}"][value="${value}"]`);
		if (input) input.checked = true;
	};
	if (saved && Array.isArray(saved.days)) {
		tick("pl-mode", saved.mode);
		saved.days.forEach((d) => {
			if (!DAYS.includes(d.day)) return;
			picked.add(d.day);
			tick(`pl-${d.day}-time`, d.time);
		});
	} else {
		picked.add("tue");
		picked.add("thu");
	}
	render();

	// hide the site's phone booking bar while the planner is on screen, and show the slim price bar instead
	// while the builder is in view but the price isn't
	if ("IntersectionObserver" in window) {
		const builder = root.querySelector(".cs-builder");
		const ticket = $("planner-ticket");
		const seen = new Map();
		const io = new IntersectionObserver((entries) => {
			entries.forEach((e) => seen.set(e.target, e.isIntersecting));
			document.body.classList.toggle("gh-planner-on", !!seen.get(root));
			root.classList.toggle("cs-mini-on", !!seen.get(builder) && !seen.get(ticket));
		});
		[root, builder, ticket].forEach((el) => io.observe(el));
	}
})();
