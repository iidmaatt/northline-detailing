
/* =====================================
   NORTHLINE DETAILING
   MAIN JAVASCRIPT
===================================== */


/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  // Close menu after selecting a link

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

}


/* =====================================
   GALLERY FILTERS
===================================== */

const filterButtons = document.querySelectorAll(".filter-button");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    const selectedFilter = button.dataset.filter;

    // Update active button

    filterButtons.forEach(filter => {
      filter.classList.remove("active");
    });

    button.classList.add("active");

    // Filter gallery items

    galleryItems.forEach(item => {

      const itemCategory = item.dataset.category;

      if (
        selectedFilter === "all" ||
        selectedFilter === itemCategory
      ) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }

    });

  });

});


/* =====================================
   SMOOTH SCROLL
===================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", event => {

    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

  });

});


/* =====================================
   HERO ANIMATION
===================================== */

// Restart hero animation when page is loaded

window.addEventListener("load", () => {

  const hero = document.querySelector(".hero");

  if (hero) {
    hero.classList.add("hero-loaded");
  }

});


/* =====================================
   SCROLL REVEAL
===================================== */

const revealElements = document.querySelectorAll(
  ".intro-content, .service-card, .transformation-heading, .gallery-item, .contact-content"
);

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("revealed");
  });

}
