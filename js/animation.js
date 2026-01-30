// ===============================
// STEP 5: SCROLL ANIMATION LOGIC
// File: js/animation.js
// ===============================
// Intersection Observer for scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

// Observe elements
['.fade-in', '.slide-up'].forEach(selector => {
  document.querySelectorAll(selector).forEach(el => observer.observe(el));
});