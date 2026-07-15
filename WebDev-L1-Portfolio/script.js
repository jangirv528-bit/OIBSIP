// Rising ember particles
  const container = document.getElementById('embers');
  const count = 28;
  for (let i = 0; i < count; i++) {
    const e = document.createElement('div');
    e.className = 'ember';
    const size = (Math.random() * 3 + 2).toFixed(1);
    const left = (Math.random() * 100).toFixed(1);
    const dur = (Math.random() * 6 + 7).toFixed(1);
    const delay = (Math.random() * 10).toFixed(1);
    const drift = (Math.random() * 60 - 30).toFixed(0);
    e.style.setProperty('--s', size + 'px');
    e.style.left = left + 'vw';
    e.style.setProperty('--dur', dur + 's');
    e.style.setProperty('--delay', delay + 's');
    e.style.setProperty('--drift', drift + 'px');
    container.appendChild(e);
  }

  // Cursor glow (desktop only)
  const cursorGlow = document.getElementById('glowCursor');
  if (window.matchMedia('(hover: hover)').matches) {
    document.addEventListener('mousemove', (ev) => {
      cursorGlow.style.opacity = '1';
      cursorGlow.style.left = ev.clientX + 'px';
      cursorGlow.style.top = ev.clientY + 'px';
    });
    document.addEventListener('mouseleave', () => { cursorGlow.style.opacity = '0'; });
  }

  // Scroll progress bar
  const progressBar = document.getElementById('progressBar');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    progressBar.style.width = scrolled + '%';
  });

  // Reveal-on-scroll via IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger, .skill-tile');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // Mobile menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const navList = document.getElementById('navList');
  menuBtn.addEventListener('click', () => {
    navList.classList.toggle('open');
    menuBtn.classList.toggle('active');
  });
  navList.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navList.classList.remove('open'));
  });