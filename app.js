/* DTI v12 — comportements « application » (mobile) et ajout de témoignage */
(() => {
  'use strict';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const lang = (document.documentElement.lang || 'fr').slice(0, 2);
  const mqMobile = window.matchMedia('(max-width: 760px)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icons = () => { if (window.lucide) window.lucide.createIcons(); };

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(message) {
    let el = $('.app-toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'app-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.append(el);
    }
    el.textContent = message;
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3800);
  }

  /* ---------- Feuilles (dialog) ---------- */
  function openSheet(dlg) {
    if (!dlg || dlg.open) return;
    dlg.classList.remove('closing');
    dlg.style.transform = '';
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    document.documentElement.classList.add('sheet-open');
  }
  function closeSheet(dlg) {
    if (!dlg || !dlg.open) return;
    const done = () => {
      dlg.classList.remove('closing');
      dlg.style.transform = '';
      if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
      if (!$$('dialog[open]').length) document.documentElement.classList.remove('sheet-open');
    };
    if (reduceMotion || !mqMobile.matches) return done();
    dlg.classList.add('closing');
    setTimeout(done, 210);
  }
  function wireSheet(dlg) {
    if (dlg.dataset.wired) return;
    dlg.dataset.wired = '1';
    dlg.addEventListener('click', e => { if (e.target === dlg) closeSheet(dlg); });
    dlg.addEventListener('close', () => {
      if (!$$('dialog[open]').length) document.documentElement.classList.remove('sheet-open');
    });
    $$('[data-sheet-close]', dlg).forEach(b => b.addEventListener('click', () => closeSheet(dlg)));
    // Glisser vers le bas pour fermer (mobile)
    const grip = [$('.sheet-handle', dlg), $('.sheet-head', dlg)].filter(Boolean);
    let startY = null, dy = 0;
    grip.forEach(g => {
      g.addEventListener('pointerdown', e => {
        if (!mqMobile.matches || e.target.closest('button')) return;
        startY = e.clientY; dy = 0;
        g.setPointerCapture(e.pointerId);
        dlg.style.transition = 'none';
      });
      g.addEventListener('pointermove', e => {
        if (startY === null) return;
        dy = Math.max(0, e.clientY - startY);
        dlg.style.transform = 'translateY(' + dy + 'px)';
      });
      const end = () => {
        if (startY === null) return;
        startY = null;
        dlg.style.transition = '';
        if (dy > 90) closeSheet(dlg); else dlg.style.transform = '';
      };
      g.addEventListener('pointerup', end);
      g.addEventListener('pointercancel', end);
    });
  }
  window.DTI = window.DTI || {};
  Object.assign(window.DTI, { openSheet, closeSheet, toast });

  /* ---------- Feuille « Plus » ---------- */
  const T = {
    fr: {
      title: 'Menu', call: 'Appeler', wa: 'WhatsApp', mail: 'Email',
      items: [
        ['building-2', 'À propos', 'Qui sommes-nous', 'about.html'],
        ['factory', 'Secteurs servis', 'Mines, transport, BTP, industrie', 'about.html#secteurs'],
        ['images', 'Réalisations', 'Sur le terrain', 'about.html#realisations'],
        ['mail', 'Contact', 'Écrire à l’équipe', 'contact.html'],
        ['life-buoy', 'Assistance technique', 'Intervention, réparation, TPMS', 'contact.html#assistance'],
        ['star', 'Laisser un avis', 'Partager votre expérience', 'contact.html#avis'],
        ['languages', 'English', 'Aperçu de l’accueil en anglais', 'index-en.html']
      ],
      legal: '© 2026 Dreams Tyres International · Maquette de présentation', close: 'Fermer'
    },
    en: {
      title: 'Menu', call: 'Call', wa: 'WhatsApp', mail: 'Email',
      items: [
        ['building-2', 'About', 'Who we are (French)', 'about.html'],
        ['factory', 'Sectors', 'Mining, transport, construction', 'about.html#secteurs'],
        ['images', 'Projects', 'In the field (French)', 'about.html#realisations'],
        ['mail', 'Contact', 'Write to the team (French)', 'contact.html'],
        ['life-buoy', 'Technical support', 'On-site help, repair, TPMS', 'contact.html#assistance'],
        ['languages', 'Français', 'Version française', 'index.html']
      ],
      legal: '© 2026 Dreams Tyres International · Presentation mockup', close: 'Close'
    }
  }[lang] || null;

  function buildMore() {
    if (!T) return null;
    let dlg = $('#more-sheet');
    if (dlg) return dlg;
    dlg = document.createElement('dialog');
    dlg.className = 'sheet more-sheet';
    dlg.id = 'more-sheet';
    dlg.setAttribute('aria-labelledby', 'more-sheet-title');
    const here = location.pathname.split('/').pop() || 'index.html';
    const list = T.items.map(([ic, label, sub, href]) =>
      '<a class="more-row" href="' + href + '"' + (href === here ? ' aria-current="page"' : '') + '>' +
      '<span class="more-ic"><i data-lucide="' + ic + '" aria-hidden="true"></i></span>' +
      '<span class="more-tx"><strong>' + label + '</strong><small>' + sub + '</small></span>' +
      '<i class="more-chev" data-lucide="chevron-right" aria-hidden="true"></i></a>').join('');
    dlg.innerHTML =
      '<div class="sheet-handle" aria-hidden="true"><span></span></div>' +
      '<div class="sheet-head"><h2 id="more-sheet-title">' + T.title + '</h2>' +
      '<button class="sheet-close" type="button" data-sheet-close aria-label="' + T.close + '"><i data-lucide="x" aria-hidden="true"></i></button></div>' +
      '<div class="sheet-body">' +
      '<div class="more-quick">' +
      '<a href="tel:+226XXXXXXXX"><span class="quick-ic q-navy"><i data-lucide="phone" aria-hidden="true"></i></span>' + T.call + '</a>' +
      '<a href="https://wa.me/226XXXXXXXX"><span class="quick-ic q-slate"><i data-lucide="message-circle" aria-hidden="true"></i></span>' + T.wa + '</a>' +
      '<a href="mailto:contact@dti.example"><span class="quick-ic q-blue"><i data-lucide="mail" aria-hidden="true"></i></span>' + T.mail + '</a>' +
      '</div><nav class="more-list" aria-label="' + T.title + '">' + list + '</nav>' +
      '<p class="more-legal">' + T.legal + '</p></div>';
    document.body.append(dlg);
    wireSheet(dlg);
    icons();
    return dlg;
  }
  $$('[data-open-more]').forEach(btn => btn.addEventListener('click', () => openSheet(buildMore())));
  // lien « Plus » activé quand on est sur une page de la feuille
  $$('.more-row').forEach(a => a.addEventListener('click', () => closeSheet($('#more-sheet'))));

  /* ---------- Bouton retour ---------- */
  $$('[data-back]').forEach(a => a.addEventListener('click', e => {
    try {
      const ref = document.referrer ? new URL(document.referrer) : null;
      if (ref && ref.origin === location.origin && history.length > 1) { e.preventDefault(); history.back(); }
    } catch (_) { /* lien par défaut */ }
  }));

  /* ---------- Barre d'app : ombre et titre qui apparaît au défilement ---------- */
  const header = $('.header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const h1 = $('.page-hero h1');
    if ('IntersectionObserver' in window && h1) {
      new IntersectionObserver(([entry]) => {
        header.classList.toggle('title-in', !entry.isIntersecting && entry.boundingClientRect.top < 0);
      }, { rootMargin: '-60px 0px 0px 0px', threshold: 0 }).observe(h1);
    }
  }

  /* ---------- Clavier ouvert : on masque la barre d'onglets ---------- */
  const typing = el => el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) && !/^(checkbox|radio|button|submit)$/.test(el.type || '');
  document.addEventListener('focusin', e => { if (mqMobile.matches && typing(e.target)) document.body.classList.add('kbd-open'); });
  document.addEventListener('focusout', () => setTimeout(() => { if (!typing(document.activeElement)) document.body.classList.remove('kbd-open'); }, 60));

  /* ---------- Catalogue : puces de catégories ---------- */
  const catSelect = $('#catalogue-grid') && $('#cat');
  const tools = $('.catalog-tools');
  if (catSelect && tools) {
    const SHORT = { '': 'Tous', legers: 'Légers', pl: 'Poids lourds', tp: 'Travaux publics', mines: 'Mines', equip: 'Équipements' };
    const wrap = document.createElement('div');
    wrap.className = 'chips';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Filtrer par catégorie');
    [...catSelect.options].forEach(o => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.dataset.value = o.value;
      b.textContent = SHORT[o.value] !== undefined ? SHORT[o.value] : o.textContent;
      b.addEventListener('click', () => {
        catSelect.value = o.value;
        catSelect.dispatchEvent(new Event('change', { bubbles: true }));
      });
      wrap.append(b);
    });
    tools.append(wrap);
    const sync = () => $$('.chip', wrap).forEach(b => {
      const on = b.dataset.value === catSelect.value;
      b.setAttribute('aria-pressed', String(on));
      if (on && wrap.scrollWidth > wrap.clientWidth) b.scrollIntoView({ inline: 'center', block: 'nearest' });
    });
    catSelect.addEventListener('change', sync);
    sync();
  }

  /* ---------- Ajout de témoignage ---------- */
  const rDlg = $('#review-dialog');
  if (rDlg) {
    wireSheet(rDlg);
    const form = $('#home-review-form');
    const err = $('#hr-error');
    const hint = $('#hr-hint');
    const msg = $('#hr-msg');
    const count = $('#hr-count');
    const HINTS = { 1: 'Insuffisant', 2: 'Passable', 3: 'Bien', 4: 'Très bien', 5: 'Excellent' };
    const showError = (text, field) => {
      err.textContent = text; err.hidden = false;
      if (field) field.focus();
    };
    $$('[data-open-review]').forEach(b => b.addEventListener('click', () => {
      err.hidden = true;
      openSheet(rDlg);
    }));
    $$('input[name="rating"]', form).forEach(r => r.addEventListener('change', () => { hint.textContent = HINTS[r.value] + ' · ' + r.value + '/5'; err.hidden = true; }));
    msg.addEventListener('input', () => { count.textContent = String(msg.value.length); });
    rDlg.addEventListener('close', () => { err.hidden = true; });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(form);
      const item = {
        name: String(data.get('name') || '').trim(),
        role: String(data.get('role') || '').trim(),
        rating: Number(data.get('rating')),
        message: String(data.get('message') || '').trim()
      };
      if (!item.name) return showError('Indiquez votre nom ou celui de votre entreprise.', $('#hr-name'));
      if (!(item.rating >= 1 && item.rating <= 5)) return showError('Choisissez une note de 1 à 5 étoiles.', $('#hr-s5'));
      if (item.message.length < 10) return showError('Votre témoignage doit contenir au moins 10 caractères.', msg);
      if (!data.get('consent')) return showError('Merci de cocher l’autorisation d’affichage.', $('input[name="consent"]', form));
      try {
        window.DTI.reviews.add(item);
      } catch (_) {
        return showError('Votre navigateur ne permet pas d’enregistrer ce témoignage (mode privé ?).');
      }
      form.reset(); count.textContent = '0'; hint.textContent = 'Touchez une étoile';
      closeSheet(rDlg);
      setTimeout(() => {
        const list = $('#home-review-list');
        if (list) list.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        toast('Merci ! Votre témoignage a été ajouté.');
      }, mqMobile.matches ? 260 : 60);
    });
  }

  // Retour arrière / cache de navigation : jamais de page verrouillée
  window.addEventListener('pageshow', () => {
    $$('dialog[open]').forEach(d => { try { d.close(); } catch (_) { d.removeAttribute('open'); } });
    document.documentElement.classList.remove('sheet-open');
    document.body.classList.remove('kbd-open');
  });

  icons();
})();
