/* =========================================================
   SOPHIA DESANTIS — PORTFOLIO
   Version 1
========================================================= */


/* ---------------------------------------------------------
   MOBILE NAVIGATION
--------------------------------------------------------- */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const navigationLinks = document.querySelectorAll(".main-nav a");
const homeLink = document.querySelector(".logo");
const mainContent = document.querySelector("main");
const mobileNavigation = window.matchMedia("(max-width: 720px)");

function setMenuOpen(isOpen, returnFocus = false) {
  if (!menuToggle || !navigation) return;

  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );

  if (mainContent) mainContent.inert = isOpen;
  if (returnFocus) menuToggle.focus();
}


if (menuToggle && navigation) {

  menuToggle.addEventListener("click", () => {
    setMenuOpen(!document.body.classList.contains("menu-open"));
  });


  navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {
      setMenuOpen(false, mobileNavigation.matches);
    });

  });

  homeLink?.addEventListener("click", () => setMenuOpen(false));
  mobileNavigation.addEventListener("change", () => setMenuOpen(false));

}


/* ---------------------------------------------------------
   SCROLL REVEAL
--------------------------------------------------------- */

const revealElements =
  document.querySelectorAll(".reveal");


const prefersReducedMotion =
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


if (prefersReducedMotion) {

  revealElements.forEach((element) => {
    element.classList.add("visible");
  });

} else {

  const revealObserver =
    new IntersectionObserver(
      (entries, observer) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );


  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });

}


/* ---------------------------------------------------------
   CLOSE MOBILE MENU WITH ESCAPE KEY
--------------------------------------------------------- */

document.addEventListener("keydown", (event) => {
  if (!document.body.classList.contains("menu-open")) return;

  if (event.key === "Escape") {
    event.preventDefault();
    setMenuOpen(false, true);
  }

  if (event.key === "Tab") {
    const controls = [homeLink, menuToggle, ...navigationLinks].filter(Boolean);
    const first = controls[0];
    const last = controls[controls.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

});


/* ---------------------------------------------------------
   AUTOMATIC COPYRIGHT YEAR
   Available if a year element is added later using:
   <span data-current-year></span>
--------------------------------------------------------- */

const yearElement =
  document.querySelector("[data-current-year]");

if (yearElement) {
  yearElement.textContent =
    new Date().getFullYear();
}
