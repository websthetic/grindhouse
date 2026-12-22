/*
 * Hero parallax + curtain
 *   - the hero stays pinned and the brand statement slides up over it like a curtain (CSS: position sticky);
 *     as it's covered, the headline rises slowly, at a quarter of the scroll speed (parallax) (--cover on the hero, 0 - 1)
 *   - the hero photo rises too, in the same direction as the headline but a little slower, so the two move together
 *     (written to --parallax on the photo; the photo is taller than the hero so no edge ever shows - see critical.less)
 * Visitors who prefer reduced motion get a still photo.
 */
(function () {
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

	const hero = document.getElementById("hero-143");
	const photo = hero ? hero.querySelector("[data-parallax]") : null;
	if (!photo) return;

	// how far the photo drifts for each pixel scrolled - kept small so the movement is slow and gentle
	const SPEED = 0.12;
	// the photo has 25% spare height above and below - never move it further than that
	const MAX_SHIFT = 0.25;

	const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

	// the hero is pinned (position: sticky) while the brand statement slides over it, so measure the scroll
	// from the wrapper around both instead of from the hero itself
	const flow = hero ? hero.parentElement : null;

	function updateHero() {
		if (!photo || !flow) return;
		const height = hero.offsetHeight;
		const scrolled = -flow.getBoundingClientRect().top;
		// nothing to do once the curtain has fully covered it
		if (scrolled > height * 1.1) return;
		// negative = upwards, the same way the headline moves
		const shift = -clamp(scrolled * SPEED, 0, height * MAX_SHIFT);
		photo.style.setProperty("--parallax", shift.toFixed(1) + "px");
		hero.style.setProperty("--cover", clamp(scrolled / height, 0, 1).toFixed(4));
	}

	let ticking = false;

	function update() {
		ticking = false;
		updateHero();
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
