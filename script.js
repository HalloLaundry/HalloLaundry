document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const header = document.querySelector('.site-header');
  const progress = document.getElementById('scrollProgress');
  const yearEl = document.getElementById('year');
  const copyWaBtn = document.getElementById('copyWaBtn');

  // Set current year automatically
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation controls
  function closeMenu() {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      menuToggle.classList.toggle('active', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  // Copy WhatsApp number with smooth feedback
  if (copyWaBtn) {
    copyWaBtn.addEventListener('click', async () => {
      const rawNumber = '085765363475';
      try {
        await navigator.clipboard.writeText(rawNumber);
        copyWaBtn.textContent = 'Tersalin ✓';
        copyWaBtn.classList.add('copied');
        setTimeout(() => {
          copyWaBtn.textContent = 'Salin';
          copyWaBtn.classList.remove('copied');
        }, 2200);
      } catch {
        copyWaBtn.textContent = '0857-6536-3475';
      }
    });
  }

  // Reveal sections smoothly as they enter the viewport
  const revealItems = document.querySelectorAll('.reveal-up, .reveal-scale');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -35px 0px' }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Slim reading progress bar & header elevation
  let ticking = false;
  function updateScrollEffects() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

    if (progress) {
      progress.style.width = `${Math.min(100, Math.max(0, amount))}%`;
    }
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }
    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateScrollEffects();

  // Close mobile menu when resizing to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 680) closeMenu();
  });
});
