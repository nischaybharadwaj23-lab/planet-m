(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const menu = $('.menu-toggle');
  const nav = $('.nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.textContent = open ? '×' : '☰';
    });
    $$('a', nav).forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.textContent='☰';
    }));
  }

  const progress = $('.page-progress');
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
  };
  addEventListener('scroll', updateProgress, {passive:true}); updateProgress();

  // Scroll reveals: content stays visible for reduced-motion / older browsers.
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), {threshold:.12});
    revealItems.forEach(el => observer.observe(el));
  } else revealItems.forEach(el => el.classList.add('is-visible'));

  // Needle drop: the record, orbit and sound lines respond together.
  const needle = $('#needleDrop');
  const hero = $('.hero');
  if (needle && hero) {
    needle.addEventListener('click', () => {
      const on = hero.classList.toggle('is-playing');
      needle.setAttribute('aria-pressed', String(on));
      const label = $('span:last-child', needle);
      if (label) label.textContent = on ? 'The signal is live' : 'Drop the needle';
    });
  }

  // Animated record reveals the official embedded listen link only after interaction.
  const lifeBtn = $('#lifafaPlay');
  const player = $('#spotifyPlayer');
  const playerWrap = $('#spotifyPlayerWrap');
  if (lifeBtn && player && playerWrap) {
    lifeBtn.addEventListener('click', () => {
      const open = !playerWrap.classList.contains('open');
      playerWrap.classList.toggle('open', open);
      lifeBtn.classList.toggle('is-open', open);
      lifeBtn.setAttribute('aria-expanded', String(open));
      if (open && player.src === 'about:blank') {
        player.src = 'https://open.spotify.com/embed/track/5tc5uPw6UqvC0N2fF5jzXI?utm_source=generator';
      }
      if (!open) player.src = 'about:blank';
    });
  }

  // Inner Circle pass flips over to reveal member access.
  $$('.pass-flip').forEach(btn => btn.addEventListener('click', () => {
    const flipped = btn.classList.toggle('flipped');
    btn.setAttribute('aria-pressed', String(flipped));
  }));

  // Demo interest form stores only on this device. Connect a mailing-list service before launch.
  $$('[data-interest-form]').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const entry = {name: String(data.get('name')||''), email: String(data.get('email')||''), date: new Date().toISOString()};
    try {
      const existing = JSON.parse(localStorage.getItem('planetm-interest-preview') || '[]');
      existing.push(entry); localStorage.setItem('planetm-interest-preview', JSON.stringify(existing));
      const msg = $('[data-form-message]', form);
      if (msg) msg.textContent = 'Thanks — your preview sign-up is saved on this device.';
      form.reset();
    } catch (_) {
      const msg = $('[data-form-message]', form);
      if (msg) msg.textContent = 'Thanks for your interest. Connect the form to a mailing list before launch.';
    }
  }));

  // Gentle pointer light on large feature areas.
  const glowAreas = $$('.glow-area');
  glowAreas.forEach(area => area.addEventListener('pointermove', e => {
    const r = area.getBoundingClientRect();
    area.style.setProperty('--px', `${e.clientX-r.left}px`);
    area.style.setProperty('--py', `${e.clientY-r.top}px`);
  }));

  const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
})();
