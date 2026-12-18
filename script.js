(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const mobileThemeBtn = document.getElementById('mobile-theme-toggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('jf-theme', theme);
    } catch {}
    if (themeBtn) {
      themeBtn.textContent = theme === 'dark' ? '[mode: dark → light]' : '[mode: light → dark]';
    }
    if (mobileThemeBtn) {
      mobileThemeBtn.textContent = theme === 'dark' ? 'Light' : 'Dark';
    }
  }

  const currentTheme = root.getAttribute('data-theme') || 'dark';
  applyTheme(currentTheme);

  function toggleTheme() {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  }

  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  if (mobileThemeBtn) mobileThemeBtn.addEventListener('click', toggleTheme);

  // Solution tabs ("What I Build")
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        const match = panel.id === `tab-${target}`;
        panel.classList.toggle('active', match);
        panel.hidden = !match;
      });
    });
  });

  // Project category filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      projectCards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        card.hidden = filter !== 'all' && !cats.includes(filter);
      });
    });
  });

  // Active section scroll-spy
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.side-nav .nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-25% 0px -65% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));

  // Copy email button
  const copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('jessefriday565@gmail.com');
        copyBtn.textContent = 'Copied!';
        setTimeout(() => (copyBtn.textContent = 'Copy Email'), 2000);
      } catch {
        copyBtn.textContent = 'jessefriday565@gmail.com';
      }
    });
  }

  // Static-friendly contact form (opens pre-filled mailto)
  const form = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      if (!name || !email || !message) return;

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      window.location.href = `mailto:jessefriday565@gmail.com?subject=${subject}&body=${body}`;

      if (formStatus) {
        formStatus.textContent = 'Opening your email client...';
      }
    });
  }

  // Certificate lightbox modal
  const modal = document.getElementById('cert-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const closeBtn = document.getElementById('modal-close');
  const closeBackdrop = document.getElementById('modal-close-backdrop');

  function openModal(src, title) {
    if (!modal || !modalImg || !modalTitle) return;
    modalImg.src = src;
    modalTitle.textContent = title;
    modal.hidden = false;
  }

  function closeModal() {
    if (!modal || !modalImg) return;
    modal.hidden = true;
    modalImg.src = '';
  }

  document.querySelectorAll('.cert-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.certImg, btn.dataset.certTitle);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (closeBackdrop) closeBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });
})();
