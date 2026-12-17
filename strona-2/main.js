// RKS Mazur Radzymin – interakcje strony
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const splash = document.getElementById('splash');
  if (splash) {
    const enter = () => {
      if (splash.classList.contains('is-out')) return;
      splash.classList.add('is-out');
      document.documentElement.classList.remove('splash-open');
      setTimeout(() => splash.remove(), 1000);
    };
    splash.addEventListener('click', enter);
    splash.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); enter(); } });
    if (!document.documentElement.classList.contains('no-splash')) splash.focus();
  }
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Menu mobilne
  const burger = $('.burger');
  const nav = $('#nav');
  burger?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
  });

  // Rozwijane podmenu (klik – telefon i klawiatura; najechanie – komputer)
  $$('.nav__item.has-sub > .nav__link').forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    const item = btn.parentElement;
    const open = !item.classList.contains('is-open');
    $$('.nav__item.is-open').forEach(i => { i.classList.remove('is-open'); i.firstElementChild.setAttribute('aria-expanded', 'false'); });
    item.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open);
  }));
  document.addEventListener('click', () => $$('.nav__item.is-open').forEach(i => i.classList.remove('is-open')));

  // Slider wyników (strona główna)
  const results = $('#results');
  $$('[data-slide]').forEach(btn => btn.addEventListener('click', () => {
    const card = results.querySelector('.match-card');
    const step = card ? card.getBoundingClientRect().width + 16 : 300;
    results.scrollBy({ left: step * Number(btn.dataset.slide), behavior: 'smooth' });
  }));
  if (results) {
    const upd = () => document.querySelectorAll('[data-slide]').forEach(b => {
      b.disabled = Number(b.dataset.slide) < 0 ? results.scrollLeft < 4 : results.scrollLeft + results.clientWidth > results.scrollWidth - 4;
    });
    results.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  }

  // Filtry (kadra i aktualności)
  $$('.chips').forEach(group => {
    const chips = $$('.chip', group);
    chips.forEach(chip => chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.toggle('is-active', c === chip));
      const f = chip.dataset.filter;
      const groups = $$('.pos-group[data-pos]');
      if (groups.length) groups.forEach(g => g.classList.toggle('is-hidden', f !== 'all' && g.dataset.pos !== f));
      else $$('.player[data-pos]').forEach(p => p.classList.toggle('is-hidden', f !== 'all' && p.dataset.pos !== f));
      $$('.news-list [data-cat]').forEach(n => n.classList.toggle('is-hidden', f !== 'all' && n.dataset.cat !== f));
    }));
  });
  const catFromHash = location.hash.slice(1);
  if (catFromHash) $(`.chips--bar .chip[data-filter="${CSS.escape(catFromHash)}"]`)?.click();

  // Zakładki I / II / III drużyna
  const tabs = $$('.tab[data-tab]');
  const showTab = key => {
    tabs.forEach(t => t.classList.toggle('is-active', t.dataset.tab === key));
    $$('.tab-panel').forEach(p => { p.hidden = p.dataset.panel !== key; });
  };
  tabs.forEach(t => t.addEventListener('click', e => {
    e.preventDefault();
    showTab(t.dataset.tab);
    history.replaceState(null, '', t.getAttribute('href'));
  }));
  const hashTab = { '#i': '1', '#ii': '2', '#iii': '3' }[location.hash];
  if (tabs.length && hashTab) showTab(hashTab);

  // Galeria – podgląd zdjęć
  const items = $$('.gal__item');
  if (items.length) {
    const box = document.createElement('div');
    box.className = 'lightbox'; box.hidden = true;
    const arrow = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    box.innerHTML = `<img alt=""><button class="lightbox__close" aria-label="Zamknij"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button><button class="lightbox__prev" aria-label="Poprzednie">${arrow}</button><button class="lightbox__next" aria-label="Następne">${arrow}</button>`;
    document.body.append(box);
    const img = $('img', box);
    let idx = 0;
    const show = i => { idx = (i + items.length) % items.length; img.src = items[idx].dataset.full; img.alt = $('img', items[idx]).alt; box.hidden = false; document.body.style.overflow = 'hidden'; };
    const close = () => { box.hidden = true; document.body.style.overflow = ''; };
    items.forEach((it, i) => it.addEventListener('click', () => show(i)));
    $('.lightbox__close', box).onclick = close;
    $('.lightbox__prev', box).onclick = () => show(idx - 1);
    $('.lightbox__next', box).onclick = () => show(idx + 1);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    document.addEventListener('keydown', e => {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  // Formularz zgłoszenia – pola o poprzednim klubie
  const prev = $('#c-prev');
  const togglePrev = () => $$('.if-prev').forEach(l => { l.hidden = prev.value !== 'TAK'; });
  if (prev) { prev.addEventListener('change', togglePrev); togglePrev(); }

  // Formularze bez serwera: składamy wiadomość e-mail
  $$('form[data-mail]').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const lines = $$('input[name], select[name], textarea[name]', form)
      .filter(f => !f.closest('[hidden]') && f.value.trim())
      .map(f => `${f.name}: ${f.value.trim()}`);
    if ($('#c-consent', form)?.checked) lines.push('Zgoda na przetwarzanie danych: TAK');
    const href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    $('.form__msg', form).textContent = 'Otwieramy Twój program pocztowy – wyślij przygotowaną wiadomość.';
    location.href = href;
  }));

  // Kopiuj link do artykułu
  $$('.copy-link').forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); b.textContent = 'Skopiowano ✓'; }
    catch { b.textContent = location.href; }
  }));

  // Historia – podświetlanie aktywnej epoki
  const eraLinks = $$('.era-nav a');
  if (eraLinks.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) eraLinks.forEach(a => a.classList.toggle('is-active', a.hash === '#' + en.target.id));
    }), { rootMargin: '-40% 0px -55% 0px' });
    $$('.era').forEach(e => io.observe(e));
  }
})();
