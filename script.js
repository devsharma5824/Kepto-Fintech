gsap.registerPlugin(ScrollTrigger);

gsap.to("#progressBar", {
  scaleX: 1, // Animate scale from 0 to 1
  ease: "none", // Linear animation (no speeding up/slowing down)
  scrollTrigger: {
    trigger: "body", // Track the whole body
    start: "top top", // Start when top of body hits top of viewport
    end: "bottom bottom", // End when bottom of body hits bottom of viewport
    scrub: 0.3, // Smoothness (0 = instant, 1 = heavy lag)
  },
});

// TS particle

tsParticles.load("tsparticles", {
  fpsLimit: 60,
  background: { color: { value: "transparent" } },
  particles: {
    number: { value: 40, density: { enable: true, area: 800 } },
    color: { value: ["#5f9c2f", "#9adf4b", "#50c5ff"] },
    shape: { type: "circle" },
    opacity: {
      value: 0.12,
      random: { enable: true, minimumValue: 0.04 },
    },
    size: { value: { min: 2, max: 8 } },
    move: {
      enable: true,
      speed: 0.8,
      direction: "none",
      outModes: { default: "out" },
    },
    links: {
      enable: true,
      distance: 160,
      color: "#ffffff11",
      opacity: 0.06,
      width: 1,
    },
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: "repulse" },
      onClick: { enable: true, mode: "push" },
      resize: true,
    },
    modes: { repulse: { distance: 120 }, push: { quantity: 3 } },
  },
  detectRetina: true,
});

// LINES

document.addEventListener("DOMContentLoaded", () => {
  const hrs = document.querySelectorAll(".reveal-hr");

  const observer1 = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
        if (entry.isIntersecting) {
          entry.target.style.transform = "scaleX(1)";
          entry.target.style.opacity = "1";
        }
      });
    },
    { threshold: 0.4 }, // when 40% of element is visible
  );

  hrs.forEach((hr) => observer1.observe(hr));
});

// Mobile Menu

const btn1 = document.getElementById("menuBtn");
const menu = document.getElementById("mobileMenu");

btn1.addEventListener("click", () => {
  menu.classList.toggle("hidden");

  // toggle icon (menu <-> close)
  btn1.innerHTML = menu.classList.contains("hidden")
    ? '<i class="ri-menu-fold-fill"></i>'
    : '<i class="ri-menu-fold-2-fill"></i>';
});

// Bottom Line
document.getElementById("currentYear").textContent = new Date().getFullYear();

// << MAGIC section >>
gsap.registerPlugin(ScrollTrigger);

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: "#magic",

    // START: When the TOP of #magic is at 90% of the viewport (near bottom)
    start: "top 90%",

    // END: When the CENTER of #magic is at the CENTER of the viewport
    end: "center center",

    // SCRUB: This links animation progress to scroll bar
    // true = instant link
    // 1 = takes 1 second to "catch up" (smoother, adds a 'weighty' feel)
    scrub: 1,

    // markers: true // Uncomment to see the start/end lines
  },
});

// Add animations to the timeline
tl.from(".magic-heading", {
  y: -150, // Comes from 150px ABOVE
  opacity: 0, // Fades in
  duration: 1, // Duration is relative to scroll distance now
}).from(
  ".magic-sub",
  {
    y: 150, // Comes from 150px BELOW
    opacity: 0,
    duration: 1,
  },
  "<",
);

$(".myCarousel2").owlCarousel({
  loop: true,
  margin: 20,
  nav: false,
  dots: false,
  autoplay: true,
  autoplayTimeout: 2000,
  center: false,
  responsive: {
    0: { items: 1 },
    768: { items: 3 },
    1200: { items: 3 },
  },
});

// << OWL Carousel >>

$(".myCarousel1").owlCarousel({
  loop: true,
  margin: 20,
  nav: false,
  dots: true,
  autoplay: true,
  autoplayTimeout: 2000,
  autoplayHoverPause: true,
  center: false,
  responsive: {
    0: { items: 1 },
    768: { items: 2 },
    1200: { items: 2 },
  },
});

// Add aria labels to dots
$(".owl-dot").each(function (index) {
  $(this).attr("aria-label", "Go to slide " + (index + 1));
});

// << ALL Headings animation >>

gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".reveal-heading").forEach((heading) => {
  gsap.to(heading.querySelectorAll("span"), {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.15,
    scrollTrigger: {
      trigger: heading,
      start: "top 85%",
      once: true,
    },
  });
});

// << MARQUEE >>

// --- SVG ASSETS (Icons & Shapes) ---

// Helper to create the Service Card HTML
function createCard(title, subColor, iconSvg) {
  return `
            <div class="flex items-center gap-4 bg-black rounded-full px-8 py-4 shadow-sm border-2 border-[#87b739ff] shrink-0 h-[100px] min-w-[280px]">
                <div class="w-14 h-14 rounded-full flex items-center justify-center shrink-0" style="background-color: ${subColor}">
                    ${iconSvg}
                </div>
                <span class="text-lg font-medium text-white whitespace-nowrap">${title}</span>
            </div>
            `;
}

// Helper to create Shapes
const Shapes = {
  circle: (color) => `
                <svg width="60" height="60" viewBox="0 0 100 100" fill="none" class="shrink-0">
                    <circle cx="50" cy="50" r="50" fill="${color}" />
                </svg>
            `,
  semi: (color) => `
                <svg width="37.5" height="60" viewBox="0 0 60 100" fill="none" class="shrink-0">
                    <path d="M0 0V100C33.1371 100 60 77.6142 60 50C60 22.3858 33.1371 0 0 0Z" fill="${color}" />
                </svg>
            `,
};

// Icons (Lucide style inline SVGs)
const Icons = {
  tv: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#87b739ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="15" x="2" y="7" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/></svg>`,
  wifi: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#87b739ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
  mobile: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#87b739ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
  car: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#87b739ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>`,
  zap: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#87b739ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  flame: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#87b739ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.1.243-2.143.7-3.1a6.34 6.34 0 0 1 .8 3.1z"/></svg>`,
  home: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#87b739ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  droplet: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#87b739ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.74 5.88a7 7 0 0 1 0 9.88 7 7 0 0 1-9.9 0 7 7 0 0 1 0-9.88Z"/></svg>`,
  landmark: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#87b739ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
  shield: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#87b739ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  creditcard: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#87b739ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="22" height="14" x="1" y="4" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
  gift: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#87b739ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 12 20 22 4 22 4 12"/><rect width="20" height="5" x="2" y="7" rx="1" ry="1"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`,
};

// --- DATA ---

const row1Data = [
  { type: "shape", variant: "circle", color: "#87b739ff" },
  { type: "shape", variant: "circle", color: "#fff" },
  { type: "shape", variant: "semi-pair", color: "#87b739ff" }, // Pink Pair
  { type: "card", title: "DTH", subColor: "#000", icon: Icons.tv },
  { type: "shape", variant: "circle", color: "#fff" },
  { type: "card", title: "Broadband", subColor: "#000", icon: Icons.wifi },
  { type: "shape", variant: "semi-pair", color: "#87b739ff" },
  {
    type: "card",
    title: "Mobile Recharge",
    subColor: "#000",
    icon: Icons.mobile,
  },
  { type: "shape", variant: "circle", color: "#fff" },
  { type: "card", title: "FASTag", subColor: "#000", icon: Icons.car },
];

const row2Data = [
  { type: "card", title: "Electricity", subColor: "#000", icon: Icons.zap },
  { type: "shape", variant: "semi-pair", color: "#87b739ff" }, // Purple Pair
  { type: "shape", variant: "circle", color: "#fff" },
  { type: "card", title: "Piped Gas", subColor: "#000", icon: Icons.flame },
  { type: "shape", variant: "semi-single", color: "#87b739ff" },
  { type: "card", title: "Rent Payment", subColor: "#000", icon: Icons.home },
  { type: "shape", variant: "circle", color: "#fff" },
  { type: "card", title: "Water", subColor: "#000", icon: Icons.droplet },
  { type: "shape", variant: "semi-pair", color: "#87b739ff" },
  {
    type: "card",
    title: "Municipal Tax",
    subColor: "#000",
    icon: Icons.landmark,
  },
];

const row3Data = [
  { type: "shape", variant: "circle", color: "#fff" },
  { type: "card", title: "Insurance", subColor: "#000", icon: Icons.shield },
  { type: "shape", variant: "semi-pair", color: "#87b739ff" },
  {
    type: "card",
    title: "Loan Repayment",
    subColor: "#000",
    icon: Icons.creditcard,
  },
  { type: "shape", variant: "semi-single", color: "#fff" },
  {
    type: "card",
    title: "Book a Cylinder",
    subColor: "#000",
    icon: Icons.flame,
  },
  { type: "shape", variant: "circle", color: "#87b739ff" },
  {
    type: "card",
    title: "Credit Card Bill",
    subColor: "#000",
    icon: Icons.creditcard,
  },
  { type: "shape", variant: "semi-pair", color: "#fff" },
  { type: "card", title: "Gift Cards", subColor: "#000", icon: Icons.gift },
];

// --- BUILDER FUNCTION ---

function renderRow(containerId, data) {
  const container = document.getElementById(containerId);

  // Function to generate the HTML string for one set of items
  const generateItemsHtml = () => {
    return data
      .map((item) => {
        if (item.type === "card") {
          return createCard(item.title, item.subColor, item.icon);
        } else if (item.type === "shape") {
          let inner = "";
          if (item.variant === "circle") {
            inner = Shapes.circle(item.color);
          } else if (item.variant === "semi-single") {
            inner = Shapes.semi(item.color);
          } else if (item.variant === "semi-pair") {
            inner = Shapes.semi(item.color) + Shapes.semi(item.color);
          }

          return `<div class="shrink-0 flex gap-2">${inner}</div>`;
        }
      })
      .join("");
  };

  const itemsHtml = generateItemsHtml();

  // Inject content twice to ensure seamless loop
  // The keyframe moves the list by exactly 50%
  container.innerHTML = itemsHtml + itemsHtml;
}

// --- INIT ---

renderRow("row1", row1Data);
renderRow("row2", row2Data);
renderRow("row3", row3Data);

// << BELOW MARQUEE PART >>
const sections = [
  document.querySelector("#first-section > div"),
  document.querySelector("#second-section > div"),
  document.querySelector("#third-section > div"),
  document.querySelector("#last-section > div"),
];

const lastSection = document.getElementById("last-section");

// Apply smooth transition to all cards
sections.forEach((div) => {
  div.style.transition = "width 0.5s ease"; // adjust duration as needed
});

window.addEventListener("scroll", () => {
  const lastTop = lastSection.getBoundingClientRect().top;

  if (lastTop <= 100) {
    // Smoothly set all card widths to 86%
    sections.forEach((div) => {
      div.style.width = "86%";
    });
  } else {
    // Reset widths smoothly
    sections.forEach((div) => {
      div.style.width = ""; // lets Tailwind take over
    });
  }
});

// Select all right images
const rightImages = document.querySelectorAll(
  "#first-section img, #second-section img, #third-section img, #last-section img",
);

// Initialize images offscreen to the right
rightImages.forEach((img) => {
  img.style.transform = "translateX(50%)"; // start offscreen
  img.style.opacity = "0";
  img.style.transition = "transform 0.7s ease, opacity 0.7s ease"; // smooth animation
});

// Intersection Observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.style.transform = "translateX(0)"; // slide to original position
        img.style.opacity = "1";
      }
    });
  },
  {
    threshold: 0.3, // 30% of element visible triggers animation
  },
);

// Observe each image
rightImages.forEach((img) => observer.observe(img));

// << CIRCLE section >>

const scrollTrack = document.getElementById("scroll-track");
const scaleWrapper = document.getElementById("scale-wrapper");

function handleScroll() {
  const rect = scrollTrack.getBoundingClientRect();
  const viewportHeight = window.innerHeight;

  const distanceFromTop = rect.top;

  let progress = 1 - distanceFromTop / viewportHeight;

  // Clamp progress between 0 and 1
  progress = Math.max(0, Math.min(1, progress));

  // Map progress to Scale (0.5 to 1.0)
  // We want it to be 0.5 when it just enters, and 1.0 when it fully occupies screen
  const minScale = 0.5;
  const maxScale = 0.8;
  const currentScale = minScale + progress * (maxScale - minScale);

  // Also map Opacity for a smoother entrance
  const currentOpacity = Math.min(1, progress * 1.5); // Opacity reaches 1 faster

  scaleWrapper.style.transform = `scale(${currentScale})`;
  scaleWrapper.style.opacity = currentOpacity;
}

// Use requestAnimationFrame for smooth performance
let ticking = false;
window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      handleScroll();
      ticking = false;
    });
    ticking = true;
  }
});

handleScroll();

