
/* ===================== RADIAL NAVBAR ===================== */

const radialNav = document.getElementById("radial-nav");
const navToggle = document.getElementById("nav-toggle");
const navItems = document.querySelectorAll(".nav-item");

/* ===================== OPEN / CLOSE NAVBAR ===================== */

navToggle.addEventListener("click", () => {

  radialNav.classList.toggle("active");

  const isOpen = radialNav.classList.contains("active");

  navToggle.setAttribute("aria-expanded", isOpen);

  navToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  // Change Menu Icon
  const icon = navToggle.querySelector("i");

  if (isOpen) {
    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");
  } else {
    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");
  }

});

/* ===================== CLOSE ON NAV LINK CLICK ===================== */

navItems.forEach((item) => {

  item.addEventListener("click", () => {

    radialNav.classList.remove("active");

    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");

    const icon = navToggle.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  });

});

/* ===================== CLOSE ON OUTSIDE CLICK ===================== */

document.addEventListener("click", (event) => {

  if (!radialNav.contains(event.target)) {

    radialNav.classList.remove("active");

    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");

    const icon = navToggle.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  }

});

/* ===================== ESCAPE KEY ===================== */

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {

    radialNav.classList.remove("active");

    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");

    const icon = navToggle.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  }

});