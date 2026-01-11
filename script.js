// ===== Auto Slide Banner =====
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

function showSlides() {
  // Hide all slides first
  slides.forEach(slide => {
    slide.style.display = "none";
    slide.classList.remove("active");
  });

  // Move to next slide
  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;

  // Show the current slide
  slides[slideIndex - 1].style.display = "block";
  slides[slideIndex - 1].classList.add("active");

  // Auto change every 4 seconds
  setTimeout(showSlides, 4000);
}

// Start slides when page loads
window.addEventListener("load", showSlides);


// ===== Side Navigation Toggle =====
const menuIcon = document.querySelector('.menu-icon');
const sideNav = document.querySelector('.side-nav');
const closeBtn = document.querySelector('.close-btn');

// Open side navigation
menuIcon.addEventListener('click', () => {
  sideNav.classList.add('active');
});

// Close side navigation
closeBtn.addEventListener('click', () => {
  sideNav.classList.remove('active');
});


// ===== Navbar Shrink on Scroll =====
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  const logo = document.querySelector(".logo img");

  if (window.scrollY > 50) {
    navbar.style.padding = "5px 30px";
    logo.style.height = "70px";
  } else {
    navbar.style.padding = "10px 40px";
    logo.style.height = "100px";
  }
});
// ===== Scroll Animation for About Section (Fixed) =====
const animatedElements = document.querySelectorAll("[data-animate]");

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target); // animation sirf 1 baar chale
      }
    });
  },
  {
    threshold: 0.3, // 30% visible hone par trigger hoga
  }
);

animatedElements.forEach(el => {
  observer.observe(el);
});

// about
// Scroll reveal animation
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();
