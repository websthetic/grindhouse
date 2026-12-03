/*
 * Mobile booking bar - slides in once the visitor has scrolled past most of the first screen,
 * and tucks away again near the top. Styles: global.less ("Mobile Booking Bar").
 */
(function () {
	const bar = document.querySelector(".gh-sticky-book");
	if (!bar) return;

	let ticking = false;

	function update() {
		ticking = false;
		bar.classList.toggle("cs-visible", window.scrollY > window.innerHeight * 0.6);
	}

	window.addEventListener(
		"scroll",
		() => {
			if (ticking) return;
			ticking = true;
			requestAnimationFrame(update);
		},
		{ passive: true },
	);
	update();
})();
