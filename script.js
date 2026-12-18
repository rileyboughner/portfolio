// Gate pre-reveal styles on JS so content stays visible if this script never runs.
document.documentElement.classList.add("js");

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const header = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("nav-menu");
const navLinks = [...document.querySelectorAll('.nav-menu a[href^="#"]')];

// Hairline under the nav once the page scrolls.
if (header) {
	const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
	onScroll();
	window.addEventListener("scroll", onScroll, { passive: true });
}

// Mobile menu.
if (toggle && menu) {
	const setMenu = (open) => {
		menu.classList.toggle("is-open", open);
		toggle.setAttribute("aria-expanded", String(open));
		toggle.textContent = open ? "Close" : "Menu";
	};

	toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));

	menu.addEventListener("click", (event) => {
		if (event.target instanceof Element && event.target.closest("a")) setMenu(false);
	});

	document.addEventListener("keydown", (event) => {
		if (event.key === "Escape" && menu.classList.contains("is-open")) {
			setMenu(false);
			toggle.focus();
		}
	});

	// Reset if the viewport grows past the mobile breakpoint while open.
	window.matchMedia("(min-width: 761px)").addEventListener("change", (event) => {
		if (event.matches) setMenu(false);
	});
}

const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
	// Reveal each block once.
	const revealObserver = new IntersectionObserver(
		(entries, observer) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				entry.target.classList.add("is-visible");
				observer.unobserve(entry.target);
			});
		},
		{ rootMargin: "0px 0px -10% 0px" },
	);
	reveals.forEach((el) => revealObserver.observe(el));

	// Highlight the nav link for the section crossing the middle of the viewport.
	const activeObserver = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				const hash = `#${entry.target.id}`;
				navLinks.forEach((link) => {
					const current = link.getAttribute("href") === hash;
					link.classList.toggle("is-active", current);
					if (current) link.setAttribute("aria-current", "true");
					else link.removeAttribute("aria-current");
				});
			});
		},
		{ rootMargin: "-45% 0px -50% 0px" },
	);
	document.querySelectorAll("main section[id]").forEach((section) => activeObserver.observe(section));
} else {
	reveals.forEach((el) => el.classList.add("is-visible"));
}
