// assets/js/animations.js
gsap.registerPlugin(ScrollTrigger);

/* ---- On Page Load ---- */
window.addEventListener("load", () => {
  gsap.from("h1, h2, h3, nav, header", {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out",
  });
});

/* ---- On Scroll ---- */
// Animate text
gsap.utils.toArray("p, h4, h5, h6").forEach((elem) => {
  gsap.from(elem, {
    scrollTrigger: {
      trigger: elem,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
    y: 30,
    opacity: 0,
    duration: 0.7,
    ease: "power2.out",
  });
});

// Animate images
gsap.utils.toArray("img").forEach((img) => {
  gsap.from(img, {
    scrollTrigger: {
      trigger: img,
      start: "top 90%",
      toggleActions: "play none none reverse",
    },
    scale: 0.9,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });
});

// Animate forms
gsap.utils.toArray("form").forEach((form) => {
  gsap.from(form.querySelectorAll("input, textarea, button"), {
    scrollTrigger: {
      trigger: form,
      start: "top 80%",
    },
    y: 20,
    opacity: 0,
    duration: 0.5,
    stagger: 0.2,
    ease: "power2.out",
  });
});
