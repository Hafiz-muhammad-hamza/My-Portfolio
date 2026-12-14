(() => {
  /* ===================== REDUCED MOTION CHECK ===================== */
  if (
    !("IntersectionObserver" in window) ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    window.reveal = () => {};
    return;
  }

  /* ===================== ANIMATION DIRECTIONS ===================== */
  const from = {
    up: "0 60px",
    down: "0 -80px",
    left: "-70px 0",
    right: "70px 0",
  };

  /* ===================== INTERSECTION OBSERVER ===================== */
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, i) => {
          observer.unobserve(target);
          target.style.opacity = "";

          // Hero Elements: No Delay
          const isHero = target.matches(
            ".hx-greeting, .hx-name, .hx-location, .hx-portrait, .hx-role, .hx-summary, .hx-actions, .hx-socials"
          );

          target.animate(
            [
              {
                opacity: 0,
                translate: from[target.dataset.reveal] || from.up,
              },
              {
                opacity: 1,
                translate: "0 0",
              },
            ],
            {
              duration: 800,
              delay: isHero ? 0 : i * 120,
              easing: "cubic-bezier(.22,1,.36,1)",
              fill: "backwards",
            },
          );
        });
    },
    {
      threshold: 0.05,
    },
  );

  /* ===================== REVEAL FUNCTION ===================== */
  const add = (elements, side = "up") =>
    [...elements].forEach((node) => {
      node.dataset.reveal = side;
      node.style.animation = "none";
      node.style.opacity = "0";
      observer.observe(node);
    });

  window.reveal = add;

  const q = (selector) => document.querySelectorAll(selector);

  /* ================================================================
     INDEX.HTML ANIMATIONS
  ================================================================ */

  /* ===================== NAVBAR SECTION ===================== */
  add(q(".nav-toggle"), "down");
  add(q(".nav-home, .nav-about, .nav-skills"), "left");
  add(q(".nav-projects, .nav-services, .nav-contact"), "right");

  /* ===================== HERO SECTION ===================== */

  // Left Side Text: Left to Right
  add(q(".hx-greeting, .hx-name, .hx-location"), "left");

  // Center Profile Image: Top to Bottom
  add(q(".hx-portrait"), "down");

  // Right Side Text: Right to Left
  add(
    q(".hx-role, .hx-summary, .hx-actions, .hx-socials"),
    "right",
  );

  /* ===================== ABOUT SECTION ===================== */
  add(q(".hx-about-label, .hx-about-title"), "left");
  add(q(".hx-about-info"), "left");
  add(q(".hx-about-description"), "up");
  add(q(".hx-about-resume"), "down");
  add(q(".hx-about-image"), "right");

  /* ===================== SKILLS SECTION ===================== */
  add(q(".hx-skills-heading"), "up");
  add(q(".hx-skills-line"), "left");
  add(q(".hx-skill-card:nth-child(odd)"), "left");
  add(q(".hx-skill-card:nth-child(even)"), "right");
  add(q(".hx-skill-info"), "up");
  add(q(".hx-tech-list"), "down");

  /* ===================== PROJECTS SECTION ===================== */
  add(q(".hx-projects-heading"), "up");
  add(q(".hx-projects-label"), "left");
  add(q(".hx-projects-grid"), "up");
  add(q(".hx-project-card:nth-child(odd)"), "left");
  add(q(".hx-project-card:nth-child(even)"), "right");
  add(q(".hx-project-image"), "down");
  add(q(".hx-project-content h3"), "left");
  add(q(".hx-project-content p"), "up");
  add(q(".hx-project-tech"), "up");
  add(q(".hx-project-buttons"), "up");
  add(q(".hx-projects-footer"), "down");

  /* ===================== SERVICES SECTION ===================== */
  add(q(".hx-services-heading"), "up");
  add(q(".hx-service-card:nth-child(odd)"), "left");
  add(q(".hx-service-card:nth-child(even)"), "right");

  /* ===================== CONTACT SECTION ===================== */
  add(q(".hx-contact-label, .hx-contact-heading h2"), "left");
  add(q(".hx-contact-heading p"), "up");
  add(q(".hx-contact-info"), "left");
  add(q(".hx-contact-card:nth-child(odd)"), "left");
  add(q(".hx-contact-card:nth-child(even)"), "right");
  add(q(".hx-contact-form"), "right");
  add(q(".hx-form-heading"), "up");
  add(q("#contactForm .hx-input-row"), "up");
  add(q("#contactForm > input:not([name='website'])"), "up");
  add(q("#contactForm textarea"), "up");
  add(q("#contactSubmit"), "down");

  /* ===================== FOOTER SECTION ===================== */
  add(q(".hx-footer-logo"), "left");
  add(q(".hx-copyright"), "up");
  add(q(".hx-footer-social"), "right");

  /* ================================================================
     ALL-PROJECTS.HTML ANIMATIONS
  ================================================================ */

  /* ===================== HEADER SECTION ===================== */
  add(q(".header-logo"), "left");
  add(q(".header-name"), "up");
  add(q(".theme-btn"), "right");

  /* ===================== BACK HOME BUTTON ===================== */
  add(q(".back-home"), "down");

  /* ===================== HERO SECTION ===================== */

  // Hero Tag: Left to Right
  add(q(".hero-tag"), "left");

  // Hero Heading: Top to Bottom
  add(q(".hero h1"), "down");

  // Hero Paragraph: Bottom to Top
  add(q(".hero p"), "up");

  // Hero Line: Right to Left
  add(q(".hero-line"), "right");

  /* ===================== PROJECTS HEADING ===================== */
  add(q(".section-heading h2"), "left");
  add(q(".project-count"), "right");

  /* ===================== PROJECT CARDS ===================== */
  add(q(".project-card:nth-child(odd)"), "left");
  add(q(".project-card:nth-child(even)"), "right");

  /* ===================== PROJECT IMAGES ===================== */
  add(q(".project-image"), "down");

  /* ===================== PROJECT CONTENT ===================== */
  add(q(".project-content h3"), "left");
  add(q(".project-content p"), "up");
  add(q(".tech-stack"), "up");
  add(q(".project-buttons"), "up");

  /* ===================== ALL PROJECTS FOOTER ===================== */
  add(q(".hx-footer-logo"), "left");
  add(q(".hx-copyright"), "up");
  add(q(".hx-footer-social"), "right");

  /* ===================== BACK TO TOP ===================== */
  add(q(".back-top"), "down");
})();