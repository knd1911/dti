(() => {
const menuButton = document.querySelector('.mobile-menu');
  const nav = document.querySelector('.navlinks');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      menuButton.innerHTML = open ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
      window.lucide?.createIcons();
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.innerHTML = '<i data-lucide="menu"></i>';
      window.lucide?.createIcons();
    }));
  }

  document.querySelectorAll('main section, .card, .service-card, .sector, .panel, .kpi').forEach((el, i) => {
    if (!el.classList.contains('hero') && !el.classList.contains('page-hero')) {
      el.classList.add('reveal');
      el.style.transitionDelay = `${Math.min(i % 5, 4) * 65}ms`;
    }
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));

  document.querySelectorAll('.navlinks a').forEach(a => {
    const current = location.pathname.split('/').pop() || 'index.html';
    if (a.getAttribute('href') === current) a.setAttribute('aria-current', 'page');
  });
  window.lucide?.createIcons();
  window.addEventListener('load', () => window.lucide?.createIcons(), { once: true });
})();
(() => {
  // Onglets de la page Contact (#question, #devis, #assistance)
  const tabs = [...document.querySelectorAll('[data-tab]')];
  if (tabs.length) {
    const show = name => {
      if (!tabs.some(t => t.dataset.tab === name)) name = tabs[0].dataset.tab;
      tabs.forEach(t => t.setAttribute('aria-selected', String(t.dataset.tab === name)));
      document.querySelectorAll('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== name; });
    };
    tabs.forEach(t => t.addEventListener('click', () => { history.replaceState(null, '', '#' + t.dataset.tab); show(t.dataset.tab); }));
    window.addEventListener('hashchange', () => show(location.hash.slice(1)));
    show(location.hash.slice(1));
  }
  // Filtre du catalogue (recherche + catégorie, ?cat= depuis les autres pages)
  const grid = document.getElementById('catalogue-grid');
  if (grid) {
    const q = document.getElementById('search'), cat = document.getElementById('cat'), empty = document.getElementById('empty');
    const param = new URLSearchParams(location.search).get('cat');
    if (param && [...cat.options].some(o => o.value === param)) cat.value = param;
    const apply = () => {
      const term = q.value.trim().toLowerCase(); let n = 0;
      grid.querySelectorAll('.card').forEach(c => {
        const ok = (!cat.value || c.dataset.cat === cat.value) && (!term || c.textContent.toLowerCase().includes(term));
        c.hidden = !ok; if (ok) n++;
      });
      empty.hidden = n > 0;
    };
    q.addEventListener('input', apply); cat.addEventListener('change', apply); apply();
  }
})();

(() => {
  // Formulaire de contact unique : champs du type choisi, validation, confirmation (démo)
  const form = document.getElementById('contact-form'), ok = document.getElementById('success');
  if (!form) return;
  const T = { devis: ['Demander un devis', 'Envoyer ma demande de devis', 'demande de devis'],
              assistance: ['Demander une assistance technique', 'Envoyer la demande d’assistance', 'demande d’assistance'],
              question: ['Poser une question', 'Envoyer le message', 'message'] };
  const sync = () => {
    const cur = (document.querySelector('[data-tab][aria-selected="true"]') || { dataset: {} }).dataset.tab || 'devis';
    form.querySelectorAll('[data-panel]').forEach(p => p.querySelectorAll('input,select,textarea').forEach(c => { c.disabled = p.hidden; }));
    document.getElementById('form-title').textContent = T[cur][0];
    document.getElementById('submit-btn').textContent = T[cur][1];
    document.getElementById('success-type').textContent = T[cur][2];
  };
  document.querySelectorAll('[data-tab]').forEach(t => t.addEventListener('click', sync));
  window.addEventListener('hashchange', sync); sync();
  form.addEventListener('submit', e => { e.preventDefault(); form.hidden = true; ok.hidden = false; ok.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  document.getElementById('again').addEventListener('click', () => { form.reset(); ok.hidden = true; form.hidden = false; sync(); });
})();


(() => {
  // Avis clients : stockage local de démonstration, sans serveur.
  const form = document.getElementById('review-form');
  const list = document.getElementById('review-list');
  if (!form || !list) return;
  const key = 'dti-client-reviews-v1';
  const read = () => {
    try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : []; }
    catch (_) { return []; }
  };
  const render = () => {
    const reviews = read();
    const average = reviews.length ? reviews.reduce((sum, item) => sum + Number(item.rating || 0), 0) / reviews.length : 0;
    document.getElementById('reviews-average').textContent = reviews.length ? average.toFixed(1) + '/5' : '—';
    document.getElementById('reviews-count').textContent = reviews.length + (reviews.length > 1 ? ' avis' : ' avis');
    list.replaceChildren();
    if (!reviews.length) {
      const empty = document.createElement('p'); empty.className = 'review-empty'; empty.textContent = 'Soyez le premier à partager votre avis.'; list.append(empty); return;
    }
    reviews.slice().reverse().forEach(item => {
      const article = document.createElement('article'); article.className = 'review-item';
      const head = document.createElement('div'); head.className = 'review-item-head';
      const name = document.createElement('strong'); name.textContent = item.name;
      const stars = document.createElement('span'); stars.className = 'review-stars'; stars.textContent = '★'.repeat(item.rating) + '☆'.repeat(5 - item.rating); stars.setAttribute('aria-label', item.rating + ' sur 5');
      const message = document.createElement('p'); message.textContent = item.message;
      head.append(name, stars); article.append(head, message); list.append(article);
    });
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const item = { name: String(data.get('name') || '').trim(), rating: Number(data.get('rating')), message: String(data.get('message') || '').trim() };
    if (!item.name || !item.message || item.rating < 1 || item.rating > 5) return;
    try {
      const reviews = read(); reviews.push(item);
      localStorage.setItem(key, JSON.stringify(reviews.slice(-40)));
      form.reset(); render();
      const confirmation = document.createElement('p'); confirmation.className = 'review-empty'; confirmation.textContent = 'Merci, votre avis a été ajouté à cette démonstration.';
      form.append(confirmation); window.setTimeout(() => confirmation.remove(), 4500);
    } catch (_) {
      alert('Le navigateur ne permet pas de conserver cet avis.');
    }
  });
  render();
})();


(() => {
  // Témoignages de la page d'accueil : avis déposés (page Contact ou bouton « Ajouter un témoignage »).
  const target = document.getElementById('home-review-list');
  if (!target) return;
  const key = 'dti-client-reviews-v1';
  const DEMO = [
    {name:"Responsable logistique", rating:5, message:"Une équipe disponible et à l’écoute. Les échanges ont été simples et notre demande a été bien comprise."},
    {name:"Entreprise de transport", rating:5, message:"Un accompagnement professionnel pour nos besoins en pneumatiques poids lourds. Nous avons apprécié la qualité du suivi."},
    {name:"Responsable de parc", rating:4, message:"Des conseils techniques utiles et une bonne compréhension des contraintes liées à notre activité."},
    {name:"Client professionnel", rating:5, message:"Une prise en charge sérieuse de notre demande. La communication avec l’équipe a été claire du début à la fin."},
    {name:"Acteur du BTP", rating:5, message:"Une solution adaptée à nos équipements et à nos conditions de travail. Une collaboration que nous souhaitons poursuivre."}
  ];
  const read = () => {
    try { const v = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(v) ? v : []; }
    catch (_) { return []; }
  };
  const render = () => {
    let reviews = read();
    const demo = !reviews.length;
    if (demo) reviews = DEMO;
    target.dataset.demoReviews = String(demo);
    target.replaceChildren();
    target.setAttribute('role', 'list');
    reviews.slice(-6).reverse().forEach(item => {
      const card = document.createElement('article');
      card.className = 'home-review-card';
      card.setAttribute('role', 'listitem');
      const quoteIcon = document.createElement('span');
      quoteIcon.className = 'home-review-quote';
      quoteIcon.innerHTML = '<i data-lucide="quote" aria-hidden="true"></i>';
      const rating = Math.max(0, Math.min(5, Number(item.rating) || 0));
      const stars = document.createElement('div');
      stars.className = 'home-review-stars';
      stars.textContent = '★'.repeat(rating) + '☆'.repeat(5 - rating);
      stars.setAttribute('aria-label', rating + ' sur 5');
      const message = document.createElement('p');
      message.className = 'home-review-text';
      message.textContent = '« ' + String(item.message || '') + ' »';
      const who = document.createElement('div');
      who.className = 'home-review-who';
      const name = document.createElement('strong');
      name.textContent = String(item.name || 'Client DTI');
      who.append(name);
      if (item.role) { const role = document.createElement('span'); role.textContent = String(item.role); who.append(role); }
      card.append(quoteIcon, stars, message, who);
      target.append(card);
    });
    const old = document.querySelector('.home-review-demo-note');
    if (old) old.remove();
    if (demo) {
      const note = document.createElement('p');
      note.className = 'home-review-demo-note';
      note.textContent = 'Exemples fictifs utilisés pour la maquette — à remplacer par des témoignages clients authentiques avant publication.';
      target.after(note);
    }
    target.scrollLeft = 0;
    if (window.lucide) window.lucide.createIcons();
  };
  // API utilisée par le bouton « Ajouter un témoignage » (app.js)
  window.DTI = window.DTI || {};
  window.DTI.reviews = {
    add(item) {
      const reviews = read();
      reviews.push({ name: item.name, role: item.role || '', rating: item.rating, message: item.message });
      localStorage.setItem(key, JSON.stringify(reviews.slice(-40)));
      render();
    }
  };
  render();
})();
