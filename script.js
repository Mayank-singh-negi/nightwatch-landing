// ===== Navbar: change style on scroll =====
const navbar = document.getElementById('navbar');
const SCROLL_THRESHOLD = 50;

function updateNavbarOnScroll() {
  if (window.scrollY > SCROLL_THRESHOLD) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// Run once on load in case the page is already scrolled (e.g. refresh)
updateNavbarOnScroll();

window.addEventListener('scroll', updateNavbarOnScroll, { passive: true });

// ===== Nav links: active state highlight while scrolling =====
const navLinks = document.querySelectorAll('.nav-link');
const sections = Array.from(navLinks)
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function highlightActiveLink() {
  const scrollPos = window.scrollY + 120; // offset for navbar height

  let currentSection = null;
  sections.forEach(section => {
    if (section.offsetTop <= scrollPos) {
      currentSection = section;
    }
  });

  navLinks.forEach(link => {
    const targetId = link.getAttribute('href').replace('#', '');
    if (currentSection && currentSection.id === targetId) {
      link.style.color = 'var(--text)';
    } else {
      link.style.color = '';
    }
  });
}

window.addEventListener('scroll', highlightActiveLink, { passive: true });

// ===== Smooth scroll for in-page nav links (fallback for older browsers) =====
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
