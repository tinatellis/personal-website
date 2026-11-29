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
// Hero network: a faint constellation of points and lines, drawn once (or drifting slowly if motion is allowed).
const canvas = document.querySelector('.network');
if (canvas && canvas.getContext) {
  const ctx = canvas.getContext('2d');
  let points = [];
  const setup = () => {
    const ratio = window.devicePixelRatio || 1;
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.round(Math.min(70, (width * height) / 16000));
    points = Array.from({ length: count }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18
    }));
  };
  const draw = () => {
    const { width, height } = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      for (let j = i + 1; j < points.length; j++) {
        const b = points[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 150) {
          ctx.strokeStyle = `rgba(255,255,255,${0.22 * (1 - d / 150)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, Math.PI * 2); ctx.fill();
    }
  };
  const step = () => {
    const { width, height } = canvas.getBoundingClientRect();
    points.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    });
    draw();
    window.requestAnimationFrame(step);
  };
  setup();
  if (reduceMotion) { draw(); } else { window.requestAnimationFrame(step); }
  window.addEventListener('resize', () => { setup(); draw(); });
}
