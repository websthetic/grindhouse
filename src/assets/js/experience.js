// ─────────────────────────────────────────────────────────────────────────────
// EXPERIENCE - photo parallax
// Each step's photo is a little taller than its frame; as the frame crosses the
// screen the photo drifts inside it (--shift on the frame's image, -1 while the
// frame is entering at the bottom, 0 centred, 1 leaving at the top - the
// movement itself is in sections.less). Only frames on screen are updated.
// Desktop only - on phones the steps are a swipe carousel with still photos.
// Reduced-motion visitors get still photos.
// ─────────────────────────────────────────────────────────────────────────────

(function () {
	const section = document.getElementById("experience");
	if (!section) return;
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

	const frames = Array.from(section.querySelectorAll(".cs-picture"));
	if (!frames.length) return;

	const desktop = window.matchMedia("(min-width: 64rem)");
	const visible = new Set();
	const clamp = (value) => Math.min(Math.max(value, -1), 1);

	function update() {
		ticking = false;
		if (!desktop.matches) return;
		const vh = window.innerHeight;
		visible.forEach((frame) => {
			const rect = frame.getBoundingClientRect();
			const offset = rect.top + rect.height / 2 - vh / 2;
			const range = (rect.height + vh) / 2;
			const img = frame.firstElementChild;
			if (img) img.style.setProperty("--shift", clamp(-offset / range).toFixed(4));
		});
	}

	let ticking = false;
	function requestUpdate() {
		if (ticking) return;
		ticking = true;
		requestAnimationFrame(update);
	}

	if ("IntersectionObserver" in window) {
		const io = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) visible.add(entry.target);
				else visible.delete(entry.target);
			});
			requestUpdate();
		});
		frames.forEach((frame) => io.observe(frame));
	} else {
		frames.forEach((frame) => visible.add(frame));
	}

	window.addEventListener("scroll", requestUpdate, { passive: true });
	window.addEventListener("resize", requestUpdate);
	requestUpdate();
})();
