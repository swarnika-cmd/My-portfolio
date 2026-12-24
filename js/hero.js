// hero.js

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

document.addEventListener("DOMContentLoaded", () => {
  const isHomePage = document.querySelector(".page.home-page");
  if (!isHomePage) return;

  gsap.registerPlugin(ScrollTrigger);

  const heroImg = document.querySelector(".hero-img img");
  if (!heroImg) return;

  // One card per featured project, in public/images/projects/
  // Each card has a -wide version (desktop) and a -tall version (phones)
  const projects = [
    { file: "http-server", alt: "HTTP/1.1 server" },
    { file: "search-typeahead", alt: "Search typeahead" },
    { file: "shieldwall", alt: "ShieldWall gateway" },
    { file: "smarana", alt: "Smarana" },
    { file: "askmydoc", alt: "AskMyDoc" },
  ];
  const SLIDE_MS = 1400;

  const portrait = window.matchMedia("(orientation: portrait)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const srcFor = (project) =>
    `/images/projects/${project.file}-${portrait.matches ? "tall" : "wide"}.webp`;

  let currentImageIndex = 0;
  let scrollProgress = 0;
  let scrollTriggerInstance = null;

  const showProject = () => {
    heroImg.src = srcFor(projects[currentImageIndex]);
    heroImg.alt = projects[currentImageIndex].alt;
  };

  // Load every card up front so the rotation never shows an empty frame
  const preloaded = projects.map((project) => {
    const img = new Image();
    img.src = srcFor(project);
    return img;
  });

  showProject();
  portrait.addEventListener("change", showProject);

  // Rotate while the card is small; hold still once it is scrolled large enough to read
  setInterval(() => {
    if (reducedMotion.matches || scrollProgress > 0.4) return;
    const next = (currentImageIndex + 1) % projects.length;
    if (!preloaded[next].complete) return;
    currentImageIndex = next;
    showProject();
  }, SLIDE_MS);

  // Initialize animations with ScrollTrigger
  const initAnimations = () => {
    if (scrollTriggerInstance) {
      scrollTriggerInstance.kill();
    }

    scrollTriggerInstance = ScrollTrigger.create({
      trigger: ".hero-img-holder",
      start: "top bottom",
      end: "top top",
      onUpdate: (self) => {
        const progress = self.progress;
        scrollProgress = progress;
        gsap.set(".hero-img", {
          y: `${-110 + 110 * progress}%`,
          scale: 0.25 + 0.75 * progress,
          rotation: -15 + 15 * progress,
        });
      },
    });
  };

  initAnimations();

  window.addEventListener("resize", () => {
    initAnimations();
  });
});