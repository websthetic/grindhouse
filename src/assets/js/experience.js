// ─────────────────────────────────────────────────────────────────────────────
// EXPERIENCE SCROLL STORY
// The last step whose top has passed the middle of the screen is the active one
// (worked out on every scroll, so a fast scroll can't skip a step): it lights
// up, the sticky photo on the left swaps to its image and the counter updates.
// A red line beside the steps fills as you scroll through them (--progress).
// Without this script every step simply shows at full strength.
// ─────────────────────────────────────────────────────────────────────────────

(function () {
	const section = document.getElementById("experience");
	if (!section) return;

	const list = section.querySelector(".cs-steps");
	const items = Array.from(section.querySelectorAll(".cs-item"));
	const shots = Array.from(section.querySelectorAll(".cs-shot"));
	const counter = section.querySelector(".cs-counter-now");
	if (!list || !items.length) return;

	section.classList.add("is-story");

	let current = -1;
	const activate = (index) => {
		if (index === current) return;
		current = index;
		items.forEach((el, i) => el.classList.toggle("is-active", i === index));
		shots.forEach((el, i) => el.classList.toggle("is-active", i === index));
		if (counter) counter.textContent = String(index + 1).padStart(2, "0");
	};

	activate(0);

	// progress line: drawn from the first step's marker to the last one's (--track-top / --track-h), and filled
	// (--progress) as the middle of the screen travels between them
	const MARKER = 12; // middle of the square marker, from the top of each step
	let ticking = false;
	const update = () => {
		ticking = false;
		const middle = window.innerHeight / 2;
		const start = items[0].offsetTop + MARKER;
		const length = Math.max(items[items.length - 1].offsetTop + MARKER - start, 1);
		list.style.setProperty("--track-top", start + "px");
		list.style.setProperty("--track-h", length + "px");

		const startOnScreen = list.getBoundingClientRect().top + start;
		const progress = Math.min(Math.max((middle - startOnScreen) / length, 0), 1);
		list.style.setProperty("--progress", progress.toFixed(4));

		let active = 0;
		items.forEach((item, i) => {
			if (item.getBoundingClientRect().top <= middle) active = i;
		});
		activate(active);
	};
	const onScroll = () => {
		if (!ticking) {
			ticking = true;
			requestAnimationFrame(update);
		}
	};
	window.addEventListener("scroll", onScroll, { passive: true });
	window.addEventListener("resize", onScroll);
	update();
})();
