document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('satinPreloader');
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('scrollProgress');
  const yearEl = document.getElementById('year');
  const copyWaBtn = document.getElementById('copyWaBtn');
  const toast = document.getElementById('luxuryToast');
  const toastMsg = document.getElementById('toastMessage');
  const tiltZone = document.getElementById('tiltZone');
  const logoCard = document.getElementById('logoCard');
  const logoParallax = document.getElementById('logoParallax');
  const logoSheen = document.getElementById('logoSheen');

  const hidePreloader = () => {
    if (!preloader) return;
    preloader.classList.add('is-done');
    setTimeout(() => preloader.remove(), 900);
  };
  window.addEventListener('load', () => setTimeout(hidePreloader, 300), { once: true });
  setTimeout(hidePreloader, 1200);

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  let toastTimer;
  const showToast = (msg) => {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  };

  const closeMenu = () => {
    navMenu?.classList.remove('open');
    menuToggle?.classList.remove('active');
    menuToggle?.setAttribute('aria-expanded', 'false');
  };

  menuToggle?.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    menuToggle.classList.toggle('active', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navMenu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

  copyWaBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('085765363475');
      copyWaBtn.textContent = 'Tersalin ✓';
      copyWaBtn.classList.add('copied');
      showToast('Nomor WhatsApp 0857-6536-3475 disalin');
      setTimeout(() => {
        copyWaBtn.textContent = 'Salin';
        copyWaBtn.classList.remove('copied');
      }, 2200);
    } catch {
      showToast('0857-6536-3475');
    }
  });

  if (tiltZone && logoCard && matchMedia('(pointer: fine)').matches) {
    tiltZone.addEventListener('pointermove', (e) => {
      const r = logoCard.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      logoCard.style.transform = `rotateX(${((0.5 - y) * 14).toFixed(1)}deg) rotateY(${((x - 0.5) * 14).toFixed(1)}deg)`;
      if (logoSheen) {
        logoSheen.style.setProperty('--sx', `${(x * 100).toFixed(1)}%`);
        logoSheen.style.setProperty('--sy', `${(y * 100).toFixed(1)}%`);
      }
    });
    tiltZone.addEventListener('pointerleave', () => {
      logoCard.style.transform = '';
    });
  }

  const reveals = document.querySelectorAll('.reveal-up, .reveal-scale, .social-area');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a[data-nav]');
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    header?.classList.toggle('scrolled', y > 12);
    if (logoParallax) logoParallax.style.setProperty('--py', `${Math.min(40, y * 0.08).toFixed(1)}px`);

    let current = 'beranda';
    sections.forEach((s) => { if (y + 160 >= s.offsetTop) current = s.id; });
    navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === current));
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();
});
