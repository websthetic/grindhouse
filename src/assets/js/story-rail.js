// ─────────────────────────────────────────────────────────────────────────────
// STORY RAIL
// The "Latest stories" row is a native horizontal scroller (swipe on touch,
// scroll-snap does the rest). This adds the extras:
//   - arrows that move one card at a time, disabled at either end
//   - a red progress bar that tracks how far along the row you are
//   - click-and-drag with the mouse on desktop (a drag never opens a card)
// ─────────────────────────────────────────────────────────────────────────────

(function () {
	const section = document.getElementById("featured-story");
	if (!section) return;
	const rail = section.querySelector(".cs-rail");
	const prev = section.querySelector(".cs-prev");
	const next = section.querySelector(".cs-next");
	const fill = section.querySelector(".cs-progress-fill");
	if (!rail) return;

	const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	// one card plus the gap between cards
	const step = () => {
		const card = rail.querySelector(".cs-card");
		if (!card) return rail.clientWidth;
		return card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 0);
	};

	/* ---------- progress + arrow states ---------- */
	let ticking = false;
	const update = () => {
		ticking = false;
		const max = rail.scrollWidth - rail.clientWidth;
		const at = max > 0 ? rail.scrollLeft / max : 1;
		// the bar is never empty - it starts at the share of the row already on screen
		const shown = rail.clientWidth / rail.scrollWidth;
		if (fill) fill.style.transform = `scaleX(${(shown + (1 - shown) * at).toFixed(4)})`;
		if (prev) prev.disabled = rail.scrollLeft <= 2;
		if (next) next.disabled = rail.scrollLeft >= max - 2;
	};
	const onScroll = () => {
		if (!ticking) {
			ticking = true;
			requestAnimationFrame(update);
		}
	};
	rail.addEventListener("scroll", onScroll, { passive: true });
	window.addEventListener("resize", onScroll);
	// this section's styles load after the script runs - re-measure once the cards get their real size
	window.addEventListener("load", onScroll);
	if ("ResizeObserver" in window) {
		const ro = new ResizeObserver(onScroll);
		ro.observe(rail);
		const firstCard = rail.querySelector(".cs-card");
		if (firstCard) ro.observe(firstCard);
	}

	const go = (dir) => rail.scrollBy({ left: dir * step(), behavior: reduceMotion ? "auto" : "smooth" });
	if (prev) prev.addEventListener("click", () => go(-1));
	if (next) next.addEventListener("click", () => go(1));

	/* ---------- mouse drag (touch already swipes natively) ---------- */
	let down = false;
	let moved = false;
	let startX = 0;
	let startScroll = 0;

	rail.addEventListener("pointerdown", (e) => {
		if (e.pointerType !== "mouse" || e.button !== 0) return;
		down = true;
		moved = false;
		startX = e.clientX;
		startScroll = rail.scrollLeft;
	});
	window.addEventListener("pointermove", (e) => {
		if (!down) return;
		const dx = e.clientX - startX;
		if (!moved && Math.abs(dx) > 5) {
			moved = true;
			// snapping fights a drag - switch it off until the drag ends
			rail.classList.add("is-dragging");
		}
		if (moved) rail.scrollLeft = startScroll - dx;
	});
	const end = () => {
		if (!down) return;
		down = false;
		if (!moved) return;
		rail.classList.remove("is-dragging");
		// land on the nearest card
		const s = step();
		rail.scrollTo({ left: Math.round(rail.scrollLeft / s) * s, behavior: reduceMotion ? "auto" : "smooth" });
	};
	window.addEventListener("pointerup", end);
	window.addEventListener("pointercancel", end);
	// a drag that ends over a card must not open it
	rail.addEventListener(
		"click",
		(e) => {
			if (moved) {
				e.preventDefault();
				e.stopPropagation();
				moved = false;
			}
		},
		true,
	);

	update();
})();
