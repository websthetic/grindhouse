/*
 * Brand statement drift - the photos in #brand-statement drift in opposite directions as the section passes.
 * (The hero above it is a static photo with no scroll effect.)
 *
 * Progress is written to --drift on #brand-statement; the movement itself is in local.less.
 * Visitors who prefer reduced motion keep still photos.
 */
(function () {
	const statement = document.getElementById("brand-statement");
	if (!statement) return;
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

	const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

	// --drift runs from -1 (section entering at the bottom of the screen) through 0 (centred)
	// to 1 (leaving at the top)
	function update() {
		ticking = false;
		const rect = statement.getBoundingClientRect();
		const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
		const range = (rect.height + window.innerHeight) / 2;
		statement.style.setProperty("--drift", clamp(-offset / range, -1, 1).toFixed(4));
	}

	let ticking = false;

	function requestUpdate() {
		if (ticking) return;
		ticking = true;
		requestAnimationFrame(update);
	}

	update();
	window.addEventListener("scroll", requestUpdate, { passive: true });
	window.addEventListener("resize", requestUpdate);
})();
