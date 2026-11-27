// Animated headline: decorative only. Respect the user's reduced-motion preference.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const rotatingText = document.querySelector('[data-rotate]');
if (rotatingText && !reduceMotion) {
  const words = ['Curious builder.', 'Lifelong learner.', 'Systems thinker.'];
  let index = 0;
  window.setInterval(() => {
    rotatingText.style.opacity = '0';
    rotatingText.style.transform = 'translateY(6px)';
    window.setTimeout(() => {
      index = (index + 1) % words.length;
      rotatingText.textContent = words[index];
      rotatingText.style.opacity = '1';
      rotatingText.style.transform = 'translateY(0)';
    }, 230);
  }, 3200);
}
// Reveal sections as they scroll into view.
const revealElements = document.querySelectorAll('.reveal');
if (!reduceMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.09 });
  revealElements.forEach(element => observer.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('visible'));
}
// Filter the portfolio by topic, while updating accessibility state.
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    document.querySelectorAll('.filter').forEach(candidate => {
      const selected = candidate === button;
      candidate.classList.toggle('active', selected);
      candidate.setAttribute('aria-pressed', String(selected));
    });
    document.querySelectorAll('.project').forEach(project => {
      project.hidden = category !== 'all' && !project.dataset.categories.split(' ').includes(category);
    });
  });
});
// Mobile navigation.
const toggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
if (toggle && mobileMenu) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
  });
  mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mobileMenu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }));
}
document.getElementById('year').textContent = new Date().getFullYear();
