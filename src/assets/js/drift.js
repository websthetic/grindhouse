/*
 * Scroll drift - every element with a data-drift attribute gets a --drift custom property that runs
 * from -1 (element entering at the bottom of the screen) through 0 (centred) to 1 (leaving at the top).
 * What actually moves, and by how much, is set per element in the stylesheets ("Scroll Drift" in
 * root.less and each section in local.less / global.less), so the same script drives card offsets,
 * photo parallax and the big outlined background words.
 * Skipped for visitors who prefer reduced motion, so everything simply sits still.
 */
(function () {
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

	const elements = Array.from(document.querySelectorAll("[data-drift]"));
	if (!elements.length) return;

	const last = [];
	let ticking = false;

	function update() {
		ticking = false;
		const viewport = window.innerHeight;

		// read every position first, then write - mixing the two forces a layout per element and makes scrolling stutter
		const values = elements.map((el) => {
			const rect = el.getBoundingClientRect();
			// only work on elements on or near the screen
			if (rect.bottom < -viewport * 0.5 || rect.top > viewport * 1.5) return null;
			const offset = rect.top + rect.height / 2 - viewport / 2;
			const range = (rect.height + viewport) / 2;
			return Math.min(Math.max(-offset / range, -1), 1).toFixed(3);
		});

		values.forEach((drift, i) => {
			if (drift === null || drift === last[i]) return;
			last[i] = drift;
			elements[i].style.setProperty("--drift", drift);
		});
	}

	function requestUpdate() {
		if (ticking) return;
		ticking = true;
		requestAnimationFrame(update);
	}

	update();
	window.addEventListener("scroll", requestUpdate, { passive: true });
	window.addEventListener("resize", requestUpdate);
})();
