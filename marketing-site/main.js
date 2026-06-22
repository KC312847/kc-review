// Shared interactions: header state, scroll reveals, mobile menu

// Reloads should land at the top so the header initializes in the right state.
// Otherwise the browser can restore a mid-page scroll position on refresh,
// which puts the nav in its scrolled (light) state and hides the homepage's
// reversed white logo over the dark hero.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

const header = document.querySelector(".site-header");

const onScroll = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal, .reveal-img").forEach((el) => observer.observe(el));

// Mobile menu toggle
const navToggle = document.querySelector(".nav-toggle");

const closeMenu = () => {
  document.body.classList.remove("menu-open");
  if (navToggle) navToggle.setAttribute("aria-expanded", "false");
};

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".mobile-menu a").forEach((a) => a.addEventListener("click", closeMenu));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}

// FAQ accordion: each row toggles independently. CSS drives the reveal
// off aria-expanded, so the button stays the single source of truth.
document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.setAttribute("aria-expanded", btn.getAttribute("aria-expanded") === "true" ? "false" : "true");
  });
});

// Finish Packs in-page nav: highlight the link for the section in view.
const packNav = document.querySelector(".pack-nav");
if (packNav) {
  const links = [...packNav.querySelectorAll("a")];
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const sections = [...byId.keys()]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          links.forEach((a) => a.classList.remove("is-active"));
          byId.get(entry.target.id)?.classList.add("is-active");
        }
      }
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );
  sections.forEach((s) => spy.observe(s));
}

// Our Process: the icon "stamp-in" is handled in CSS, keyed off the reveal
// observer's .is-visible class on each .process-step (no scroll math needed).
