/*
 * "Build your week" planner (components/planner.html). Side by side: a two-step form on the left - step 1 asks all
 * three questions at once (semi-private or private - they can't be combined - the days, a time for each day), step 2
 * is name and email - and a live "Your week" panel on the right that fills in the sessions, plan and price on every
 * change.
 * The plan is copied into the Netlify form's hidden fields, and kept in localStorage so a returning visitor picks
 * up where they left off. Prices come from _data/plans.js via #planner-data.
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
	// short labels for the week strip
	const SLOT = { early: "Early", midday: "Midday", evening: "Evening", afternoon: "Afternoon", sat: "Morning" };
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

	const form = $("planner-form");

	function render() {
		const s = getState();
		const p = price(s);
		const approx = s.mode === "private" && p.n ? "≈ " : "";

		DAYS.forEach((d) => {
			const on = picked.has(d);
			root.querySelector(`[data-day="${d}"]`).setAttribute("aria-pressed", String(on));
			root.querySelector(`[data-row="${d}"]`).hidden = !on;

			// the week strip on the right
			const cell = root.querySelector(`[data-week="${d}"]`);
			const time = checked(`pl-${d}-time`);
			const was = cell.classList.contains("is-on") ? cell.dataset.time : "";
			cell.classList.toggle("is-on", on);
			// only the picked days are listed
			cell.hidden = !on;
			cell.dataset.time = on ? time : "";
			cell.querySelector(".cs-week-slot").innerHTML = on ? `${SLOT[time]}<small>${TIME[time]}</small>` : "Rest";
			// a quick pop when a day is added or its time changes
			if (on && was !== time) {
				cell.classList.remove("cs-pop");
				void cell.offsetWidth;
				cell.classList.add("cs-pop");
			}
		});

		$("planner-empty").hidden = p.n > 0;
		$("planner-week-empty").hidden = p.n > 0;
		$("planner-plan").innerHTML = p.n ? p.lines.map((x, i) => `<span${i ? ' class="cs-plan-sub"' : ""}>${x}</span>`).join("") : "<span>Pick at least one day</span>";
		countTo(p.amount);
		amountEl.nextElementSibling.textContent = p.per;
		$("planner-sub").textContent = p.note;
		$("planner-running").textContent = approx + money(p.amount);
		updateNav(p.n);

		// fill the form for the owner
		const f = form.elements;
		f.training.value = s.mode === "semi" ? "Semi-private" : "Private";
		f.schedule.value = s.days.map((d) => `${DAY_NAME[d.day]} ${TIME[d.time]}`).join(", ");
		f["sessions-per-week"].value = String(p.n);
		f.plan.value = p.plan;
		f.price.value = `${s.mode === "private" ? "about " : ""}${money(p.amount)}/month + HST`;

		try {
			localStorage.setItem(STORE, JSON.stringify(s));
		} catch (e) {}
	}

	/* ---------- Steps ---------- */
	const STEPS = 2;
	const stepEls = Array.from(root.querySelectorAll(".cs-page[data-step]"));
	const progress = Array.from(root.querySelectorAll(".cs-progress-step"));
	const prevBtn = $("planner-prev");
	const nextBtn = $("planner-next");
	const sendBtn = $("planner-send");
	let step = 1;
	let reached = 1;

	function updateNav(n) {
		prevBtn.hidden = step === 1;
		nextBtn.hidden = step === STEPS;
		sendBtn.hidden = step !== STEPS;
		// days are the only choice that can be left empty
		const blocked = !n;
		nextBtn.disabled = step === 1 && blocked;
		sendBtn.disabled = blocked;
		nextBtn.textContent = blocked ? "Pick a day" : "Next";
		// sending needs at least one day
		progress.forEach((b) => {
			if (Number(b.dataset.goto) > 1 && blocked) b.disabled = true;
		});
	}

	function goTo(n, focus) {
		step = Math.max(1, Math.min(STEPS, n));
		reached = Math.max(reached, step);
		stepEls.forEach((el) => {
			const on = Number(el.dataset.step) === step;
			el.hidden = !on;
			if (on) {
				el.classList.remove("cs-in");
				void el.offsetWidth; // restart the entrance slide
				el.classList.add("cs-in");
			}
		});
		progress.forEach((b) => {
			const i = Number(b.dataset.goto);
			b.disabled = i > reached;
			b.classList.toggle("is-done", i < step);
			if (i === step) b.setAttribute("aria-current", "step");
			else b.removeAttribute("aria-current");
		});
		$("planner-count").textContent = `Step ${step} of ${STEPS}`;
		render();
		if (!focus) return;
		if (step === STEPS) form.elements.name.focus({ preventScroll: true });
		else root.querySelector(`.cs-page[data-step="${step}"]`).focus({ preventScroll: true });
		// keep the top of the steps in view on phones, where a step can be taller than the screen
		if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ behavior: "smooth", block: "start" });
	}

	prevBtn.addEventListener("click", () => goTo(step - 1, true));
	nextBtn.addEventListener("click", () => goTo(step + 1, true));
	progress.forEach((b) => b.addEventListener("click", () => goTo(Number(b.dataset.goto), true)));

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
	// Enter in a field before the last step moves on instead of sending
	form.addEventListener("keydown", (e) => {
		if (e.key === "Enter" && step < STEPS && e.target.tagName === "INPUT") {
			e.preventDefault();
			if (!nextBtn.disabled) goTo(step + 1, true);
		}
	});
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
	goTo(1, false);

	// hide the site's phone booking bar while the planner is on screen, so it doesn't cover the Back / Next buttons
	if ("IntersectionObserver" in window) {
		const io = new IntersectionObserver((entries) => {
			document.body.classList.toggle("gh-planner-on", entries[0].isIntersecting);
		});
		io.observe(root);
	}
})();
