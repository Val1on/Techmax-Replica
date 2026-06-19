import { CountUp } from "https://cdnjs.cloudflare.com/ajax/libs/countup.js/2.8.0/countUp.min.js";

const scrollToTopBtn = document.getElementById("scrollToTopBtn");
const heroSection = document.querySelector(".hero-section");
const menuBtn = document.getElementById("mobile-menu-btn");
const closeBtn = document.getElementById("mobile-menu-close");
const mobileMenu = document.getElementById("mobile-menu");

const baseOptions = {
  duration: 2,
  enableScrollSpy: true,
  scrollSpyOnce: true,
};

const counterData = [
  { id: "count-1", endVal: 80, suffix: "%" },
  { id: "count-2", endVal: 90, suffix: "%" },
  { id: "count-3", endVal: 354, suffix: "+" },
  { id: "count-4", endVal: 280, suffix: "+" },
  { id: "count-5", endVal: 99, suffix: "%" },
  { id: "count-6", endVal: 321, suffix: "+" },
];

const swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 16,
  slidesPerGroup: 1,
  grabCursor: true,
  loop: true,
  navigation: {
    nextEl: ".swiper-next-btn",
    prevEl: ".swiper-prev-btn",
  },
  pagination: {
    el: ".custom-pagination",
    clickable: true,
    dynamicBullets: true,
    dynamicMainBullets: 3,
    renderBullet: function (index, className) {
      return `<div class="${className} w-3 h-3 bg-gray-300 rounded-full cursor-pointer transition-all"></div>`;
    },
  },
  breakpoints: {
    768: { slidesPerView: 2, spaceBetween: 24 },
    1024: { slidesPerView: 3, spaceBetween: 32 },
  },
});

const swiperTestimonial = new Swiper(".testimonial-swiper", {
  loop: true,
  spaceBetween: 30,
  slidesPerView: 1,
  autoHeight: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

window.addEventListener("DOMContentLoaded", () => {
  const progressObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;

          bar.style.width = bar.getAttribute("data-target-width");

          observer.unobserve(bar);
        }
      });
    },
    {
      root: null,
      threshold: 0.15,
    },
  );

  document.querySelectorAll("[data-target-width]").forEach((bar) => {
    progressObserver.observe(bar);
  });

  counterData.forEach((data) => {
    const el = document.getElementById(data.id);
    if (el) {
      const countUpAnim = new CountUp(el, data.endVal, {
        ...baseOptions,
        suffix: data.suffix,
      });

      if (!countUpAnim.error) {
        countUpAnim.start();
      }
    }
  });
});

AOS.init({
  duration: 1000,
  easing: "ease-out-cubic",
  once: true,
});

if (scrollToTopBtn && heroSection) {
  const options = { root: null, threshold: 0 };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      scrollToTopBtn.style.display = !entry.isIntersecting ? "flex" : "none";
    });
  }, options);

  observer.observe(heroSection);

  scrollToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (menuBtn && closeBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("translate-x-full");
  });

  closeBtn.addEventListener("click", () => {
    mobileMenu.classList.add("translate-x-full");
  });
}

document.querySelectorAll(".mobile-dropdown-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const dropdownList = button.nextElementSibling;
    const arrowIcon = button.querySelector("img");

    if (dropdownList) dropdownList.classList.toggle("hidden");
    if (arrowIcon) arrowIcon.classList.toggle("rotate-180");
  });
});
