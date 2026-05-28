// ============================================
//   HARIHARAN D | Portfolio JavaScript
// ============================================

// 1. Smooth active nav link highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('active');
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => observer.observe(section));

// 2. Scroll-reveal animation for cards
const revealElements = document.querySelectorAll(
  '.skill-group, .project-card, .timeline-item, .cert-card, .info-card'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => {
  el.classList.add('hidden-before-reveal');
  revealObserver.observe(el);
});

// 3. Navbar shadow on scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// 4. Typing effect for hero role
const roleEl = document.querySelector('.hero-role');
if (roleEl) {
  const roles = [
    'Java Full Stack Developer · Fresher',
    'React.js Frontend Developer',
    'Spring Boot Backend Developer',
    'Open to Work 🚀'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeRole() {
    const current = roles[roleIndex];
    if (isDeleting) {
      roleEl.textContent = current.substring(0, charIndex--);
    } else {
      roleEl.textContent = current.substring(0, charIndex++);
    }

    let speed = isDeleting ? 40 : 70;

    if (!isDeleting && charIndex === current.length + 1) {
      speed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 300;
    }
    setTimeout(typeRole, speed);
  }
  typeRole();
}