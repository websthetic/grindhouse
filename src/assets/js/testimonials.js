// ─────────────────────────────────────────────────────────────────────────────
// TESTIMONIALS
// One quote card at a time. Next / Previous move through them (wrapping round),
// the "01 / 04" counter follows, and the card can be swiped on touch screens.
// It also moves on by itself: a red bar along the top of the card fills over
// 8 seconds (a CSS animation) and the next quote comes in when it's full.
// Pauses while the mouse is over the card or the buttons, while keyboard focus
// is inside, and while the browser tab is hidden; starts once it's on screen.
// No auto-advance for reduced-motion users.
// Inactive quotes are hidden from screen readers; the counter is announced.
// ─────────────────────────────────────────────────────────────────────────────

(function () {
	const section = document.getElementById("testimonials");
	if (!section) return;

	const slides = Array.from(section.querySelectorAll(".cs-slide"));
	const prev = section.querySelector(".cs-prev");
	const next = section.querySelector(".cs-next");
	const counter = section.querySelector(".cs-count-now");
	const card = section.querySelector(".cs-card");
	if (slides.length < 2 || !prev || !next) return;

	section.classList.add("is-carousel");

	const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const timer = section.querySelector(".cs-timer");
	const fill = section.querySelector(".cs-timer-fill");
	let started = false;

	// restart the timer bar for the quote on show
	const restartTimer = () => {
		if (!timer || reduceMotion || !started) return;
		timer.classList.remove("is-running");
		void timer.offsetWidth;
		timer.classList.add("is-running");
	};

	let current = 0;
	const show = (index, dir) => {
		current = (index + slides.length) % slides.length;
		slides.forEach((slide, i) => {
			const on = i === current;
			slide.classList.toggle("is-active", on);
			// which way the new quote slides in
			slide.classList.toggle("from-left", on && dir < 0);
			slide.setAttribute("aria-hidden", on ? "false" : "true");
			slide.inert = !on;
		});
		if (counter) counter.textContent = String(current + 1).padStart(2, "0");
		restartTimer();
	};

	if (fill) fill.addEventListener("animationend", () => show(current + 1, 1));

	// pause: mouse over the card or the side column, keyboard focus inside, or the browser tab hidden
	let hovering = 0;
	const setPaused = () => {
		const paused = hovering > 0 || !!section.querySelector(":focus-visible") || document.hidden;
		section.classList.toggle("is-paused", paused);
	};
	section.querySelectorAll(".cs-card, .cs-side").forEach((el) => {
		el.addEventListener("mouseenter", () => {
			hovering++;
			setPaused();
		});
		el.addEventListener("mouseleave", () => {
			hovering = Math.max(0, hovering - 1);
			setPaused();
		});
	});
	section.addEventListener("focusin", setPaused);
	section.addEventListener("focusout", () => setTimeout(setPaused, 0));
	document.addEventListener("visibilitychange", setPaused);

	// start the clock once the section is on screen
	const start = () => {
		started = true;
		restartTimer();
	};
	if (reduceMotion) {
		// manual only
	} else if ("IntersectionObserver" in window) {
		const io = new IntersectionObserver((entries) => {
			if (entries[0].isIntersecting) {
				start();
				io.disconnect();
			}
		}, { threshold: 0.3 });
		io.observe(section);
	} else {
		start();
	}

	next.addEventListener("click", () => show(current + 1, 1));
	prev.addEventListener("click", () => show(current - 1, -1));

	// swipe the card on touch screens
	if (card) {
		let startX = null;
		let startY = 0;
		card.addEventListener("touchstart", (e) => {
			startX = e.touches[0].clientX;
			startY = e.touches[0].clientY;
		}, { passive: true });
		card.addEventListener("touchend", (e) => {
			if (startX === null) return;
			const dx = e.changedTouches[0].clientX - startX;
			const dy = e.changedTouches[0].clientY - startY;
			startX = null;
			// a clear sideways swipe, not a scroll
			if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
		});
	}

	show(0, 1);
})();
