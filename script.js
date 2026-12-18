// Gate pre-reveal styles on this script running, so content stays visible if it never loads.
// Nothing above the fold uses .reveal, so adding the class here causes no flash.
document.documentElement.classList.add("js");

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

// Solidify the glass nav once the page scrolls.
const header = document.querySelector(".site-header");
if (header) {
	const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
	onScroll();
	window.addEventListener("scroll", onScroll, { passive: true });
}

const reveals = document.querySelectorAll(".reveal");
const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];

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
		{ rootMargin: "0px 0px -8% 0px" },
	);
	reveals.forEach((el) => revealObserver.observe(el));

	// Mark the nav link for the section crossing the middle of the viewport.
	const activeObserver = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				const hash = `#${entry.target.id}`;
				navLinks.forEach((link) => {
					if (link.getAttribute("href") === hash) link.setAttribute("aria-current", "true");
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
