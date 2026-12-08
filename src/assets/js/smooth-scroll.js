// ─────────────────────────────────────────────────────────────────────────────
// SMOOTH SCROLL - Lenis (the same library and defaults as equinox.com)
// Mouse-wheel scrolling glides and eases to a stop (about 0.9s to settle on one wheel step) instead of
// jumping. Touch screens and trackpad swipes keep the browser's own scrolling. The page still scrolls
// natively underneath, so position: sticky, the hero parallax/curtain and every scroll listener keep working.
//   - in-page links (#book, #faq, Back to top...) glide to their target, clear of the fixed header
//   - switched off for visitors who prefer reduced motion
//   - add data-lenis-prevent to any element that should scroll on its own (none needed yet)
// Bundled from node_modules by esbuild (src/config/processors/javascript.js). Its CSS is in root.less.
// ─────────────────────────────────────────────────────────────────────────────

import Lenis from "lenis";

(function () {
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

	const lenis = new Lenis({
		// Lenis defaults (what Equinox runs): eased wheel, native touch
		lerp: 0.1,
		smoothWheel: true,
		wheelMultiplier: 1,
		// runs its own animation loop
		autoRaf: true,
		// in-page links glide there, landing below the fixed header
		anchors: { offset: -96 },
	});

	// handy for debugging / other scripts
	window.lenis = lenis;
})();
