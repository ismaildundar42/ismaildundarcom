(() => {
  'use strict';

  const root = document.documentElement;
  const data = window.PORTFOLIO_DATA;
  const STORE = { theme: 'theme', lang: 'lang' };
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } };

  const icons = () => window.lucide?.createIcons({ attrs: { 'stroke-width': 1.5 } });

  /* Theme */
  function setTheme(theme) {
    if (theme === 'light') root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    write(STORE.theme, theme);
  }
  function initTheme() {
    $('.theme-toggle').addEventListener('click', () =>
      setTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light'));
  }

  /* Dynamic lists */
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  const TYPE_TONE = { 'Tam Zamanlı': 'green', 'Full-time': 'green', 'Ar-Ge': 'indigo', 'R&D': 'indigo' };
  const CAT_TONE = { ai: 'blue', net: 'indigo', web: 'green' };
  function tone(node, name) { if (name) node.dataset.tone = name; return node; }

  /* Scroll reveal */
  let revealIO;
  function revealScan() {
    const pending = $$('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) { pending.forEach((n) => n.classList.add('is-visible')); return; }
    revealIO ||= new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        e.target.style.setProperty('--d', Math.min(i, 6) * 50 + 'ms');
        e.target.classList.add('is-visible');
        revealIO.unobserve(e.target);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -5% 0px' });
    pending.forEach((n) => revealIO.observe(n));
  }

  /* Navbar sliding pill */
  let placePill = () => {};
  function initPill() {
    const host = $('.navbar__links').parentElement;
    const pill = el('span', 'nav-pill');
    pill.setAttribute('aria-hidden', 'true');
    host.prepend(pill);
    placePill = () => {
      const act = $('.navbar__links .nav-link[aria-current="true"]');
      if (!act || !act.offsetWidth) { pill.style.opacity = '0'; return; }
      pill.style.width = act.offsetWidth + 'px';
      pill.style.transform = `translateX(${act.offsetLeft}px)`;
      pill.style.opacity = '1';
    };
    window.addEventListener('resize', placePill);
    document.fonts?.ready.then(placePill);
  }

  function logoBadge(src, iconName = 'building-2', extra = '') {
    const badge = el('span', 'logo' + (extra ? ' ' + extra : ''));
    badge.setAttribute('aria-hidden', 'true');
    const fallback = () => {
      badge.classList.add('logo--fallback');
      badge.replaceChildren(icon(iconName));
      icons();
    };
    if (!src) { fallback(); return badge; }
    const img = document.createElement('img');
    img.alt = ''; img.loading = 'lazy'; img.decoding = 'async';
    img.addEventListener('error', fallback, { once: true });
    img.src = src;
    badge.append(img);
    return badge;
  }

  function renderExperience(lang) {
    const list = $('#experience-list');
    list.replaceChildren(...data.experience.map((item) => {
      const x = item[lang];
      const li = el('li', 'exp reveal');
      const meta = el('div', 'exp__meta');
      meta.append(el('p', 'exp__date', x.date), el('p', 'exp__loc', x.location), tone(el('span', 'type-badge', x.type), TYPE_TONE[x.type]), logoBadge(item.logo));
      const body = el('div', 'exp__body');
      const bullets = el('ul', 'exp__bullets');
      bullets.append(...x.bullets.map((b) => el('li', null, b)));
      const tags = el('ul', 'tags');
      tags.append(...x.tags.map((t) => el('li', 'tag', t)));
      body.append(el('h3', 'exp__role', x.role), el('p', 'exp__company', x.company), bullets, tags);
      li.append(meta, body);
      return li;
    }));
    icons();
  }
  function renderEducation(lang) {
    const list = $('#education-list');
    list.replaceChildren(...data.education.map((item) => {
      const x = item[lang];
      const li = el('li', 'card edu reveal');
      const head = el('div', 'edu__head');
      const titles = el('div', 'edu__titles');
      titles.append(el('h3', 'card__title edu__inst', x.institution), el('p', 'edu__degree', x.degree));
      head.append(logoBadge(item.logo, 'graduation-cap', 'logo--lg'), titles);
      const meta = el('div', 'edu__meta');
      meta.append(el('p', 'edu__date', x.date), el('span', 'type-badge type-badge--mono', x.gpa));
      li.append(head, meta, el('p', 'card__text edu__note', x.note));
      return li;
    }));
    icons();
  }

  let activeFilter = 'all';
  function linkEl(l, t) {
    if (l.type === 'internal') {
      const b = el('span', 'type-badge project__internal');
      b.append(icon('lock'), el('span', null, t.internal));
      return b;
    }
    const a = el('a', 'link');
    a.href = l.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.append(icon(l.type === 'github' ? 'github' : 'external-link'), el('span', null, l.type === 'github' ? t.github : t.site));
    return a;
  }
  function icon(name) {
    const i = document.createElement('i');
    i.dataset.lucide = name;
    i.setAttribute('aria-hidden', 'true');
    return i;
  }
  function renderProjects(lang) {
    const t = data.ui[lang].projects;
    const list = $('#project-list');
    list.replaceChildren(...data.projects
      .filter((p) => activeFilter === 'all' || p.category === activeFilter)
      .map((p) => {
        const x = p[lang];
        const li = el('li', 'card project reveal');
        const meta = el('div', 'project__meta');
        const ctx = el('span', 'project__ctx', x.context);
        if (/live/i.test(x.context)) ctx.dataset.live = 'true';
        meta.append(tone(el('span', 'type-badge type-badge--mono project__cat', p.categoryLabel), CAT_TONE[p.category]), ctx);
        const tags = el('ul', 'tags');
        tags.append(...p.tags.map((tg) => el('li', 'tag', tg)));
        const actions = el('div', 'project__actions');
        actions.append(...p.links.map((l) => linkEl(l, t)));
        li.append(meta, el('h3', 'project__title', x.title), el('p', 'card__text project__summary', x.summary), tags, actions);
        return li;
      }));
    icons();
  }
  function renderSkills(lang) {
    $('#skills-list').replaceChildren(...data.stack.map((g) => {
      const li = el('li', 'card skill reveal');
      const tags = el('ul', 'tags');
      tags.append(...g.items.map((i) => el('li', 'tag tag--md', i)));
      li.append(el('h3', 'card__title', g[lang].title), tags);
      return li;
    }));
  }
  function initFilters() {
    $$('.filter').forEach((b) => b.addEventListener('click', () => {
      activeFilter = b.dataset.filter;
      $$('.filter').forEach((f) => f.setAttribute('aria-pressed', String(f === b)));
      renderProjects(root.lang);
      revealScan();
    }));
  }

  /* Contact form */
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function validateField(f) {
    const t = data.ui[root.lang].contact.form;
    const err = $('#' + f.getAttribute('aria-describedby'));
    let msg = '';
    if (!f.value.trim()) msg = t.errRequired;
    else if (f.type === 'email' && !emailRe.test(f.value.trim())) msg = t.errEmail;
    err.textContent = msg;
    f.setAttribute('aria-invalid', String(Boolean(msg)));
    return !msg;
  }
  function initForm() {
    const form = $('#contact-form');
    const status = $('#form-status');
    const btn = $('button[type="submit"]', form);
    const fields = $$('.field__control', form);
    fields.forEach((f) => f.addEventListener('blur', () => { if (f.value || f.getAttribute('aria-invalid')) validateField(f); }));
    fields.forEach((f) => f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') validateField(f); }));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const t = data.ui[root.lang].contact.form;
      status.textContent = ''; status.dataset.state = '';
      const results = fields.map(validateField);
      if (results.includes(false)) { fields[results.indexOf(false)].focus(); return; }
      const v = Object.fromEntries(fields.map((f) => [f.name, f.value.trim()]));
      const endpoint = data.contact.formEndpoint;
      if (endpoint) {
        btn.disabled = true;
        btn.textContent = t.sending;
        try {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              access_key: data.contact.accessKey,
              subject: '[ismaildundar] ' + v.subject,
              from_name: 'ismaildundar Portfolio',
              name: v.name,
              email: v.email,
              message: v.message
            })
          });
          const json = await res.json().catch(() => ({}));
          if (!res.ok || json.success === false) throw new Error(json.message || String(res.status));
          form.reset();
          status.textContent = t.okSent; status.dataset.state = 'ok';
        } catch {
          status.textContent = t.errSend; status.dataset.state = 'error';
        } finally {
          btn.disabled = false;
          btn.textContent = data.ui[root.lang].contact.form.submit;
        }
      } else {
        const body = `${v.message}\n\n— ${v.name} <${v.email}>`;
        window.location.href = `mailto:${data.contact.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
        status.textContent = t.okMailto; status.dataset.state = 'ok';
      }
    });
  }

  /* Scroll-spy */
  function initScrollSpy() {
    const links = $$('.navbar a.nav-link[href^="#"]');
    const ids = [...new Set(links.map((l) => l.getAttribute('href').slice(1)))];
    const sections = ['hero', ...ids].map((id) => document.getElementById(id)).filter(Boolean);
    const setActive = (id) => links.forEach((l) =>
      l.setAttribute('aria-current', String(l.getAttribute('href') === '#' + id)));
    // pill follows after attributes update (see below)
    const visible = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
      const first = sections.find((s) => visible.get(s.id));
      setActive(first && first.id !== 'hero' ? first.id : '');
      placePill();
    }, { rootMargin: `-${64 + 24}px 0px -55% 0px` });
    sections.forEach((s) => io.observe(s));
    window.addEventListener('scroll', () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) { setActive(ids[ids.length - 1]); placePill(); }
    }, { passive: true });
  }

  function initTop() {
    $('#back-to-top').addEventListener('click', () => {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    });
  }

  /* Language */
  function setLang(lang) {
    const t = data.ui[lang];
    root.lang = lang;
    if (t.meta) {
      document.title = t.meta.title;
      const setMeta = (sel, val) => { const m = $(sel); if (m && val) m.setAttribute('content', val); };
      setMeta('meta[name="description"]', t.meta.description);
      setMeta('meta[property="og:title"]', t.meta.title);
      setMeta('meta[property="og:description"]', t.meta.description);
      setMeta('meta[name="twitter:title"]', t.meta.title);
      setMeta('meta[name="twitter:description"]', t.meta.description);
    }
    renderExperience(lang);
    renderEducation(lang);
    renderProjects(lang);
    renderSkills(lang);
    write(STORE.lang, lang);
    $$('[data-i18n]').forEach((el) => {
      const val = el.dataset.i18n.split('.').reduce((o, k) => o?.[k], t);
      if (val) el.textContent = val;
    });
    $$('[data-i18n-aria]').forEach((el) => {
      const val = el.dataset.i18nAria.split('.').reduce((o, k) => o?.[k], t);
      if (val) {
        el.setAttribute('aria-label', val);
        if (el.hasAttribute('title')) el.setAttribute('title', val);
      }
    });
    $$('[data-i18n-placeholder]').forEach((el) => {
      const val = el.dataset.i18nPlaceholder.split('.').reduce((o, k) => o?.[k], t);
      if (val) el.placeholder = val;
    });
    $$('.field__control[aria-invalid="true"]').forEach(validateField);
    $$('.lang-switch span').forEach((s) =>
      s.setAttribute('aria-current', String(s.dataset.lang === lang)));
    revealScan();
    placePill();
  }
  function initLang() {
    const saved = read(STORE.lang);
    const lang = saved && data.ui[saved] ? saved : data.defaultLang;
    setLang(lang);
    $$('.lang-switch').forEach((b) =>
      b.addEventListener('click', () => setLang(root.lang === 'tr' ? 'en' : 'tr')));
  }

  /* Mobile menu */
  function initMenu() {
    const btn = $('.navbar__menu-btn');
    const menu = $('#mobile-menu');
    const set = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      menu.dataset.open = String(open);
      menu.inert = !open;
    };
    set(false);
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
    });
    matchMedia('(min-width: 881px)').addEventListener('change', (e) => { if (e.matches) set(false); });
  }

  /* Email copy + toast */
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.dataset.visible = 'true';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.dataset.visible = 'false'; }, 2200);
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* fallback */ }
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { /* ignore */ }
    ta.remove();
    return ok;
  }
  function initCopy() {
    $$('[data-copy-email]').forEach((b) => b.addEventListener('click', async () => {
      const ok = await copyText(b.dataset.copyEmail);
      toast(data.ui[root.lang].toast[ok ? 'copied' : 'failed']);
    }));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLang();
    initMenu();
    initCopy();
    initFilters();
    initForm();
    initPill();
    initScrollSpy();
    initTop();
    icons();
  });
})();
