$(".slider").slick({
  centerMode: true,
  slidesToShow: 3,
  infinite: true,
  arrows: false, // disable default arrows

  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
});

document.addEventListener("DOMContentLoaded", function () {

  const menuIcon = document.querySelector(".menu-icon");
  const mobileNav = document.querySelector(".mobile-nav");
  const closeBtn = document.querySelector(".close-btn");

  // Open
  menuIcon.onclick = function () {
    mobileNav.classList.add("active");
  };

  // Close
  closeBtn.onclick = function () {
    mobileNav.classList.remove("active");
  };

});

// Custom arrow control
$(".arrow.left").click(function () {
  $(".slider").slick("slickPrev");
});

$(".arrow.right").click(function () {
  $(".slider").slick("slickNext");
});

// ======
$(".slider").slick({
  centerMode: true,
  slidesToShow: 3,
  arrows: true,
  infinite: true,

  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
});

// ======
document.querySelectorAll(".company-inner button").forEach((button) => {
  button.addEventListener("click", () => {
    const drop = button.closest(".company-inner").nextElementSibling;
    const isOpen = drop.classList.toggle("open");

    // toggle active class on button
    if (isOpen) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  });
});

gsap.registerPlugin(ScrollTrigger);

const gallery = document.querySelector(".slidergallery");
const images = gallery.querySelector(".images");
const panels = gsap.utils.toArray(".slidergallery .panel");

// total horizontal distance = (number of panels - 1) * viewport width
const totalScroll = (panels.length - 1) * window.innerWidth;

gsap.to(images, {
  x: -totalScroll,
  ease: "none",
  scrollTrigger: {
    trigger: gallery,
    pin: true,
    scrub: 1,
    start: "top 2%", // ✅ pin starts when gallery top reaches 10% down the viewport
    end: () => "+=" + totalScroll,
  },
});

// ======
gsap.registerPlugin(ScrollTrigger);

// Left side images
gsap.from(".wellleft img", {
  scrollTrigger: {
    trigger: ".wellleft",
    start: "top 80%",
    end: "bottom 50%",
    scrub: 1,
  },
  x: -200,
  opacity: 0,
  ease: "power3.out",
  stagger: 0.2,
});

// Right side images
gsap.from(".wellright img", {
  scrollTrigger: {
    trigger: ".wellright",
    start: "top 80%",
    end: "bottom 50%",
    scrub: 1,
  },
  x: 200,
  opacity: 0,
  ease: "power3.out",
  stagger: 0.2,
});

// ======
console.clear();
gsap.registerPlugin(ScrollTrigger);

const roatestage = document.querySelector(".roatestage");
const roatetubeInner = document.querySelector(".roatetube__inner");
const clone = document.getElementsByClassName("rotateline");
const numLines = 10;
const fontSize = gsap.getProperty(":root", "--fontSize");
const angle = 360 / numLines;
let radius = 0;
let origin = 0;

function set3D() {
  let width = window.innerWidth;
  let fontSizePx = (width / 100) * fontSize;
  radius = fontSizePx / 2 / Math.sin((180 / numLines) * (Math.PI / 180));
  origin = `50% 50% -${radius}px`;
}

function clodeNode() {
  for (var i = 0; i < numLines - 1; i++) {
    let newClone = clone[0].cloneNode(true);
    roatetubeInner.appendChild(newClone);
  }
}

function positionTxt() {
  gsap.set(".rotateline", {
    rotationX: (index) => -angle * index,
    z: radius,
    transformOrigin: origin,
  });
}

function setProps(targets) {
  targets.forEach(function (target) {
    let degrees = gsap.getProperty(target, "rotateX");
    let radians = degrees * (Math.PI / 180);
    let conversion = Math.abs(Math.cos(radians) / 2 + 0.5);
    let fontW = 200 + 700 * conversion;
    let fontS = `${100 + 700 * conversion}%`;

    gsap.set(target, {
      opacity: conversion + 0.1,
      fontWeight: fontW,
      fontStretch: fontS,
    });
  });
}

function scrollRotate() {
  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".roatestage",
      scrub: 1,
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      start: "top top",
      end: "+=2000",
    },
    onUpdate: () => {
      setProps(gsap.utils.toArray(".rotateline"));
    },
  });

  // Rotate all lines
  tl.to(".rotateline", { rotateX: "+=1440", ease: "none" });

  // Also animate perspective of the tube
  tl.to(".roatetube", { perspective: "1vw", ease: "expo.out" }, 0);
}

function init() {
  clodeNode();
  set3D();
  window.onresize = () => {
    set3D();
    positionTxt();
  };
  positionTxt();
  setProps(gsap.utils.toArray(".rotateline"));
  scrollRotate();
  gsap.to(roatestage, { autoAlpha: 1, duration: 2, delay: 1 });
}

window.onload = init;

// ======
// Select all elements with the class
const elements = document.querySelectorAll(".hello-animation");

elements.forEach((el) => {
  // Split text into letters
  const letters = el.textContent.split("");
  el.innerHTML = letters.map((l) => `<span class="lett">${l}</span>`).join("");

  // Animate letters left ↔ right
  gsap.to(el.querySelectorAll(".lett"), {
    x: 100,
    duration: 0.7,
    ease: "power2.inOut",
    yoyo: true,
    repeat: -1,
    stagger: 0.04,
  });
});

// ======
// Select the element
const el = document.querySelector(".animate-1");

// Split text into letters
const letters = el.textContent.split("");
el.innerHTML = letters.map((l) => `<span class="letter">${l}</span>`).join("");

// Animate each letter from 500px below to actual position
gsap.from(".animate-1 .letter", {
  opacity: 0,
  y: 500,
  duration: 1,
  ease: "back.out(1.7)",
  stagger: 0.2,
});

// ======

// GSAP Text Animations
document.addEventListener("DOMContentLoaded", (event) => {
  function createScrollTrigger(triggerElement, timeline) {
    ScrollTrigger.create({
      trigger: triggerElement,
      start: "top bottom",
      onLeaveBack: () => {
        timeline.progress(0);
        timeline.pause();
      },
    });

    ScrollTrigger.create({
      trigger: triggerElement,
      start: "top 80%",
      onEnter: () => timeline.play(),
    });
  }

  const splitTypeElements = document.querySelectorAll("[text-split]");
  splitTypeElements.forEach((splitTypeElement) => {
    const typeSplit = new SplitType(splitTypeElement, {
      types: "words, chars",
      tagName: "span",
    });
  });

  const lettersSlideUpElements =
    document.querySelectorAll("[letters-slide-up]");
  lettersSlideUpElements.forEach((element) => {
    const tl = gsap.timeline({ paused: true });
    const chars = element.querySelectorAll(".char");
    tl.from(chars, {
      yPercent: 100,
      duration: 0.35,
      ease: "power1.out",
      stagger: { amount: 0.6 },
    });
    createScrollTrigger(element, tl);
  });

  const lettersFadeInElements = document.querySelectorAll("[letters-fade-in]");
  lettersFadeInElements.forEach((element) => {
    const tl = gsap.timeline({ paused: true });
    const chars = element.querySelectorAll(".char");
    tl.from(chars, {
      opacity: 0,
      duration: 1,
      ease: "power1.out",
      ease: "back.out(2)",
      stagger: { amount: 4 },
    });
    createScrollTrigger(element, tl);
  });

  const wordsSlideFromRightElements = document.querySelectorAll(
    "[words-slide-from-right]",
  );
  wordsSlideFromRightElements.forEach((element) => {
    const tl = gsap.timeline({ paused: true });
    const words = element.querySelectorAll(".word");
    tl.from(words, {
      opacity: 0,
      x: "10em",
      duration: 2,
      ease: "power2.out",
      stagger: { amount: 0.2 },
    });
    createScrollTrigger(element, tl);
  });

  const wordsSlideFromleftElements = document.querySelectorAll(
    "[words-slide-from-left]",
  );
  wordsSlideFromleftElements.forEach((element) => {
    const tl = gsap.timeline({ paused: true });
    const words = element.querySelectorAll(".word");
    tl.from(words, {
      opacity: 0,
      x: "-10em",
      duration: 2,
      ease: "power2.out",
      stagger: { amount: 0.2 },
    });
    createScrollTrigger(element, tl);
  });

  const yearlettersFadeInElements = document.querySelectorAll(
    "[year-letters-fade-in]",
  );
  yearlettersFadeInElements.forEach((element) => {
    const tl = gsap.timeline({ paused: true });
    const chars = element.querySelectorAll(".char");
    tl.from(chars, {
      opacity: 0,
      duration: 1,
      ease: "power1.out",
      ease: "back.out(2)",
      stagger: { amount: 1 },
    });
    createScrollTrigger(element, tl);
  });

  const wordsSlideUpElements = document.querySelectorAll("[words-slide-up]");
  wordsSlideUpElements.forEach((element) => {
    const tl = gsap.timeline({ paused: true });
    const words = element.querySelectorAll(".word");
    tl.from(words, {
      opacity: 0,
      yPercent: 100,
      duration: 1,
      ease: "back.out(2)",
      stagger: { amount: 1 },
    });
    createScrollTrigger(element, tl);
  });

  const scrubEachWordElements = document.querySelectorAll("[scrub-each-word]");
  scrubEachWordElements.forEach((element) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        end: "bottom 30%",
        scrub: true,
      },
    });
    const words = element.querySelectorAll(".word");
    tl.from(words, {
      opacity: 0.2,
      duration: 0.2,
      ease: "power1.out",
      stagger: { each: 0.4 },
    });
  });

  const aboutEachLetterElements = document.querySelectorAll(
    "[about-each-letter]",
  );
  aboutEachLetterElements.forEach((element) => {
    // Timeline with ScrollTrigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        end: "bottom 15%",
        scrub: true,
      },
    });

    // Split into characters
    const typeSplit = new SplitType(element, {
      types: "chars",
      tagName: "span",
    });

    // Select all characters
    const chars = element.querySelectorAll(".char");

    // Animate each character
    tl.from(chars, {
      opacity: 0,
      yPercent: 100, // slide up from below
      duration: 1,
      ease: "power1.out",
      stagger: { each: 0.5 }, // one by one
    });
  });

  const experienceEachLetterElements = document.querySelectorAll(
    "[experience-each-letter]",
  );
  experienceEachLetterElements.forEach((element) => {
    // Timeline with ScrollTrigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: "top 90%",
        end: "bottom 50%",
        scrub: true,
      },
    });

    // Split into characters
    const typeSplit = new SplitType(element, {
      types: "chars",
      tagName: "span",
    });

    // Select all characters
    const chars = element.querySelectorAll(".char");

    // Animate each character
    tl.from(chars, {
      opacity: 0,
      yPercent: 100, // slide up from below
      duration: 1,
      ease: "power1.out",
      stagger: { each: 0.5 }, // one by one
    });
  });
});

// ======

const button = document.querySelector(".nav-item-icon");
const menuPopup = document.querySelector(".menu-popup");
const menuButton = document.getElementById("menuButton");

// Toggle menu open/close
button.addEventListener("click", () => {
  button.classList.toggle("active");
  menuPopup.classList.toggle("-open");
  document.body.classList.toggle("no-scroll"); // lock/unlock scroll
});

// Close menu when any link is clicked
document.querySelectorAll(".menu-link").forEach((link) => {
  link.addEventListener("click", () => {
    button.classList.remove("active");
    menuPopup.classList.remove("-open");
    document.body.classList.remove("no-scroll");
  });
});

// Show button after 50px scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    menuButton.classList.add("show");
  } else {
    menuButton.classList.remove("show");
  }
});

// Magnetic hover effect (unchanged)
menuButton.addEventListener("mousemove", (event) => {
  const rect = menuButton.getBoundingClientRect();
  const x = event.clientX - (rect.left + rect.width / 2);
  const y = event.clientY - (rect.top + rect.height / 2);

  const offsetX = x * 0.2;
  const offsetY = y * 0.2;

  gsap.to(menuButton, {
    x: offsetX,
    y: offsetY,
    duration: 0.3,
    ease: "power2.out",
  });
});

menuButton.addEventListener("mouseleave", () => {
  gsap.to(menuButton, {
    x: 0,
    y: 0,
    duration: 0.5,
    ease: "power2.out",
  });
});
