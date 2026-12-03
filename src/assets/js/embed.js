/*
 * Deferred booking embeds - PushPress iframes (trial form, schedule) pull in over 2MB of scripts, so they only
 * load once the visitor scrolls close to them. Markup: <iframe data-src="..."> inside .gh-embed (see trial.html, schedule.html).
 */
(function () {
	const frames = document.querySelectorAll("iframe[data-src]");
	if (!frames.length) return;

	function load(frame) {
		frame.src = frame.dataset.src;
		frame.removeAttribute("data-src");
	}

	if (!("IntersectionObserver" in window)) {
		frames.forEach(load);
		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				load(entry.target);
				observer.unobserve(entry.target);
			});
		},
		{ rootMargin: "0px 0px 200px 0px" },
	);

	frames.forEach((frame) => observer.observe(frame));
	// anyone jumping straight to the form (e.g. a "#book" link) gets it right away
	window.addEventListener("hashchange", () => document.querySelectorAll("iframe[data-src]").forEach(load));
})();
