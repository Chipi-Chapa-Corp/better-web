// ==UserScript==
// @name             Better Web — Bazoš.cz (JS)
// @namespace        https://github.com/Chipi-Chapa-Corp/better-web
// @version          3.1.0
// @description      Compact Bazoš.cz with inline header search, micro price spectrum, concave-cutout cards, click photo arrows, Side-Peek inspector, Bento homepage, and polished utility pages
// @match            *://*.bazos.cz/*
// @match            *://bazos.cz/*
// @run-at           document-end
// @grant            none
// ==/UserScript==

(() => {
  const ICONS = {
    heart: '<svg class="bw-ico" viewBox="0 0 24 24"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    heartBig: '<svg viewBox="0 0 24 24"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    user: '<svg class="bw-ico" viewBox="0 0 24 24"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    plus: '<svg class="bw-ico" viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
    search: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    grid: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
    rows: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>',
    pin: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    cash: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>',
    chevDown: '<svg class="bw-ico bw-ico-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
    chevUp: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><path d="m18 15-6-6-6 6"/></svg>',
    chevLeft: '<svg class="bw-ico" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>',
    chevRight: '<svg class="bw-ico" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>',
    bell: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
    sort: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="m21 8-4-4-4 4"/><path d="M17 4v16"/></svg>',
    dots: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>',
    phone: '<svg class="bw-ico" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    mail: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    map: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/></svg>',
    star: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    image: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>',
    calendar: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
    eye: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    close: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    external: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>',
    sun: '<svg class="bw-ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg class="bw-ico" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    rss: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>',
    check: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>',
    laptop: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg>',
    cpu: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>',
    drive: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/></svg>',
    monitor: '<svg class="bw-ico bw-ico-sm" viewBox="0 0 24 24"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>',
  };

  const SUBCAT_ICONS = {
    notebook: ICONS.laptop,
    graficka: ICONS.cpu,
    procesor: ICONS.cpu,
    hdd: ICONS.drive,
    monitor: ICONS.monitor,
  };

  const FEATURED_HOME_CATS = new Set(['Auto', 'Reality', 'PC', 'Mobily']);

  const el = (tag, attrs = {}, children = []) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') node.className = v;
      else if (k === 'html') node.innerHTML = v;
      else if (k === 'text') node.textContent = v;
      else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    }
    for (const child of children) {
      if (child) node.append(child);
    }
    return node;
  };

  const svg = (markup) => {
    const t = document.createElement('template');
    t.innerHTML = markup;
    return t.content.firstElementChild;
  };

  const rubrikaIcon = (val) => {
    if (!val || val === 'www') return svg(ICONS.grid);
    return el('img', {
      class: 'bw-rubrika-ico',
      src: `https://www.bazos.cz/obrazky/${val}.svg`,
      alt: '',
    });
  };

  const fullResUrl = (thumbUrl) => thumbUrl.replace(/\/img\/(\d+)t\//, '/img/$1/');
  const adIdFromHref = (href) => (href.match(/\/inzerat\/(\d+)\//) || [])[1] || href;
  const parsePriceNum = (raw) => {
    if (!/\d/.test(raw)) return null;
    const n = parseInt(raw.replace(/\D/g, ''), 10);
    return Number.isFinite(n) && n > 0 ? n : null;
  };

  const getCookie = (name) => {
    const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return m ? decodeURIComponent(m[1]) : null;
  };

  const setPref = (name, value) => {
    document.cookie = `${name}=${encodeURIComponent(value)}; domain=.bazos.cz; path=/; max-age=31536000; SameSite=Lax`;
    localStorage.setItem(name, value);
  };

  const getPref = (name) => getCookie(name) || localStorage.getItem(name);

  const loadSeenSet = () => {
    try {
      return new Set(JSON.parse(localStorage.getItem('bw_bazos_seen') || '[]'));
    } catch {
      return new Set();
    }
  };

  const seenSet = loadSeenSet();
  const markSeen = (id) => {
    if (!id || seenSet.has(id)) return;
    seenSet.add(id);
    localStorage.setItem('bw_bazos_seen', JSON.stringify([...seenSet].slice(-400)));
  };

  const clearSuggestions = (target) => {
    const q = document.getElementById('vysledek');
    const psc = document.getElementById('vysledekpsc');
    if (q && (!target || (!q.contains(target) && target.id !== 'hledat'))) q.innerHTML = '';
    if (psc && (!target || (!psc.contains(target) && target.id !== 'hlokalita'))) psc.innerHTML = '';
  };

  const closeAllMenus = (e) => {
    document.querySelectorAll('.bw-dd-menu').forEach((m) => { m.hidden = true; });
    document.querySelectorAll('[aria-expanded="true"]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    clearSuggestions(e ? e.target : null);
  };

  document.addEventListener('click', closeAllMenus);
  document.addEventListener('click', (e) => {
    const psc = document.getElementById('vysledekpsc');
    if (psc && psc.contains(e.target)) setTimeout(() => { psc.innerHTML = ''; }, 0);
    const q = document.getElementById('vysledek');
    if (q && q.contains(e.target)) setTimeout(() => { q.innerHTML = ''; }, 0);
  });

  const wireDropdown = (trigger, menu) => {
    trigger.setAttribute('aria-expanded', 'false');
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = menu.hidden;
      closeAllMenus();
      menu.hidden = !willOpen;
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  };

  const initTheme = () => {
    const saved = getPref('bw_bazos_theme');
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.setAttribute('data-bw-theme', saved);
      if (!getCookie('bw_bazos_theme')) setPref('bw_bazos_theme', saved);
    }
  };

  const isDarkActive = () => {
    const attr = document.documentElement.getAttribute('data-bw-theme');
    if (attr === 'dark') return true;
    if (attr === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  };

  const enhanceOverlayModal = () => {
    const ov = document.getElementById('overlay');
    if (!ov) return;

    const closeModal = () => {
      const nativeClose = ov.querySelector('[onclick*="overlay"]');
      if (nativeClose && !nativeClose.classList.contains('bw-overlay-close')) {
        nativeClose.click();
      } else {
        ov.style.display = 'none';
      }
    };

    ov.addEventListener('click', (e) => {
      if (e.target === ov) closeModal();
    });

    const polish = () => {
      const box = ov.querySelector(':scope > div');
      if (!box || box.dataset.bwPolished === '1') return;
      const inp = box.querySelector('input[type="text"], input[type="email"], input:not([type])');
      const submitBtn = box.querySelector('button:not(.bw-overlay-close), input[type="submit"]');
      if (!inp || !submitBtn) return;

      box.dataset.bwPolished = '1';
      const titleNode = box.querySelector('b');
      const titleText = titleNode ? titleNode.textContent.trim() : 'Upozornění';
      const rawText = box.textContent
        .replace(titleText, '')
        .replace(/\[?x\]?/gi, '')
        .replace(/E-mail:?/gi, '')
        .replace(/Vaše telefonní číslo\s*\*?/gi, '')
        .replace(submitBtn.textContent || submitBtn.value || '', '')
        .replace(/^\s*[-–]\s*/, '')
        .replace(/\s*[-–]\s*$/, '')
        .replace(/\s+/g, ' ')
        .trim();

      if (!inp.placeholder) {
        inp.placeholder = /mail/i.test(inp.name + box.textContent) ? 'vas@email.cz' : '+420 777 123 456';
      }

      const hiddenNodes = [...box.querySelectorAll('input[type="hidden"], [onclick*="overlay"]')];
      const nativeForm = box.querySelector('form');
      const row = el('div', { class: 'bw-ov-row' }, [inp, submitBtn]);

      box.textContent = '';
      box.append(
        el('b', { text: titleText }),
        el('button', {
          type: 'button',
          class: 'bw-overlay-close',
          'aria-label': 'Zavřít',
          html: ICONS.close,
          onclick: closeModal,
        }),
        rawText ? el('p', { class: 'bw-ov-sub', text: rawText }) : null
      );
      if (nativeForm) {
        nativeForm.textContent = '';
        nativeForm.append(row);
        hiddenNodes.forEach((n) => {
          if (n.tagName === 'INPUT') nativeForm.append(n);
        });
        box.append(nativeForm);
      } else {
        box.append(row);
      }
      const hiddenClose = hiddenNodes.filter((n) => n.tagName !== 'INPUT');
      if (hiddenClose.length) box.append(el('div', { hidden: '' }, hiddenClose));
    };

    new MutationObserver(polish).observe(ov, { childList: true, subtree: true });
    polish();
  };

  const enhanceHeaderAndSearch = () => {
    const header = document.querySelector('.listalogor');
    const logoLink = document.querySelector('.listalogol a');
    if (logoLink) {
      logoLink.innerHTML = 'bazoš<span>.cz</span>';
      logoLink.classList.add('bw-logo');
    }

    const nav = document.querySelector('.listalogop');
    if (nav) {
      nav.querySelectorAll('a').forEach((a) => {
        const href = a.getAttribute('href') || '';
        if (href.includes('oblibene')) {
          a.className = 'bw-nav-btn';
          a.title = 'Oblíbené inzeráty';
          a.innerHTML = `${ICONS.heart}<span>Oblíbené</span>`;
        } else if (href.includes('moje-inzeraty')) {
          a.className = 'bw-nav-btn';
          a.title = 'Moje inzeráty';
          a.innerHTML = `${ICONS.user}<span>Moje</span>`;
        } else if (href.includes('pridat-inzerat')) {
          a.className = 'bw-cta';
          a.innerHTML = `${ICONS.plus}<span>Přidat</span>`;
        }
      });

      const themeBtn = el('button', {
        type: 'button',
        class: 'bw-nav-btn',
        title: 'Přepnout motiv',
        'aria-label': 'Přepnout motiv',
      });
      const renderThemeIcon = () => {
        themeBtn.innerHTML = isDarkActive() ? ICONS.sun : ICONS.moon;
      };
      renderThemeIcon();
      themeBtn.addEventListener('click', () => {
        const next = isDarkActive() ? 'light' : 'dark';
        document.documentElement.setAttribute('data-bw-theme', next);
        setPref('bw_bazos_theme', next);
        renderThemeIcon();
      });

      const addBtn = nav.querySelector('.bw-cta');
      if (addBtn) nav.insertBefore(themeBtn, addBtn);
      else nav.append(themeBtn);
    }

    const form = document.getElementById('formt');
    const rubriky = form && form.querySelector('.rubriky');
    if (!form || !rubriky) return;

    const searchWrap = rubriky.querySelector('.vysokoli');
    const searchInput = document.getElementById('hledat');
    const select = rubriky.querySelector('select[name="rubriky"]');
    const locWrap = rubriky.querySelector('.vysokolipsc');
    const locInput = document.getElementById('hlokalita');
    const radiusInput = rubriky.querySelector('input[name="humkreis"]');
    const minInput = rubriky.querySelector('input[name="cenaod"]');
    const maxInput = rubriky.querySelector('input[name="cenado"]');
    const hiddenInputs = [...rubriky.querySelectorAll('input[type="hidden"]')];

    if (!searchInput || !select) return;

    const currentOpt = select.options[select.selectedIndex];
    const catName = currentOpt ? currentOpt.textContent.trim() : '';
    const catVal = currentOpt ? currentOpt.value : 'www';
    searchInput.placeholder = catName && !/všechny/i.test(catName) ? `Hledat v ${catName}…` : 'Hledat na Bazoši…';

    if (locInput) {
      locInput.placeholder = 'Lokalita';
      locInput.addEventListener('blur', () => {
        setTimeout(() => {
          const psc = document.getElementById('vysledekpsc');
          if (psc && document.activeElement !== locInput) psc.innerHTML = '';
        }, 180);
      });
    }
    searchInput.addEventListener('blur', () => {
      setTimeout(() => {
        const q = document.getElementById('vysledek');
        if (q && document.activeElement !== searchInput) q.innerHTML = '';
      }, 180);
    });
    if (minInput) minInput.placeholder = 'Od';
    if (maxInput) maxInput.placeholder = 'Do Kč';

    form.classList.add('bw-header-form');

    const cmd = el('div', { class: 'bw-cmd' });
    cmd.append(el('div', { class: 'bw-cmd-q' }, [svg(ICONS.search), searchWrap || searchInput]));

    select.style.display = 'none';
    const ddIconSlot = el('span', { style: 'display:inline-flex;align-items:center' }, [rubrikaIcon(catVal)]);
    const ddLabel = el('span', { text: catName || 'Rubrika' });
    const ddTrigger = el('button', { type: 'button', class: 'bw-cmd-pill' }, [
      ddIconSlot,
      ddLabel,
      svg(ICONS.chevDown),
    ]);
    const ddMenu = el('div', { class: 'bw-dd-menu', hidden: '' });
    [...select.options].forEach((opt) => {
      ddMenu.append(el('button', {
        type: 'button',
        class: opt.selected ? 'selected' : '',
        onclick: () => {
          select.value = opt.value;
          ddLabel.textContent = opt.textContent;
          ddIconSlot.textContent = '';
          ddIconSlot.append(rubrikaIcon(opt.value));
          closeAllMenus();
          form.submit();
        },
      }, [rubrikaIcon(opt.value), el('span', { text: opt.textContent })]));
    });
    wireDropdown(ddTrigger, ddMenu);
    cmd.append(el('div', { class: 'bw-dd-wrap' }, [select, ddTrigger, ddMenu]));

    cmd.append(el('div', { class: 'bw-cmd-sep loc-sep' }));
    const locField = el('div', { class: 'bw-cmd-loc' }, [svg(ICONS.pin), locWrap || locInput]);
    if (radiusInput) {
      radiusInput.removeAttribute('style');
      locField.append(el('span', { class: 'bw-radius-wrap' }, [
        document.createTextNode('+'),
        radiusInput,
        document.createTextNode('km'),
      ]));
    }
    cmd.append(locField);

    if (minInput && maxInput) {
      cmd.append(el('div', { class: 'bw-cmd-sep price-sep' }));
      cmd.append(el('div', { class: 'bw-cmd-price' }, [
        svg(ICONS.cash),
        minInput,
        el('span', { text: '–' }),
        maxInput,
      ]));
    }

    cmd.append(el('button', {
      type: 'submit',
      class: 'bw-cmd-go',
      'aria-label': 'Hledat',
      html: ICONS.chevRight,
    }));

    rubriky.textContent = '';
    rubriky.append(cmd);
    hiddenInputs.forEach((h) => rubriky.append(h));

    if (header && nav) {
      header.insertBefore(form, nav);
    }
  };

  const buildSubcatsWidget = () => {
    const links = [...document.querySelectorAll('.menuleft .barvaleva a')];
    if (!links.length) return null;

    const currentPath = location.pathname;
    const isRoot = currentPath === '/' || currentPath === '' || currentPath.startsWith('/search.php');
    const wrap = el('div', { class: 'bw-subcats-wrap' });
    const scroll = el('div', { class: 'bw-subcats-scroll' });

    scroll.append(el('a', {
      href: '/',
      class: `bw-pill${isRoot ? ' active' : ''}`,
      text: 'Vše',
    }));

    const visibleCount = 6;
    const overflow = [];

    links.forEach((link, i) => {
      const href = link.getAttribute('href') || '';
      const slug = href.replace(/^\/|\/$/g, '');
      const active = href !== '/' && currentPath === href;
      if (i < visibleCount || active) {
        const pill = el('a', { href, class: `bw-pill${active ? ' active' : ''}` });
        if (SUBCAT_ICONS[slug]) pill.append(svg(SUBCAT_ICONS[slug]));
        pill.append(el('span', { text: link.textContent.trim() }));
        scroll.append(pill);
      } else {
        overflow.push(link);
      }
    });

    wrap.append(scroll);

    if (overflow.length) {
      const moreBtn = el('button', { type: 'button', class: 'bw-pill' }, [
        el('span', { text: 'Více' }),
        svg(ICONS.chevDown),
      ]);
      const moreMenu = el('div', { class: 'bw-dd-menu right', hidden: '' });
      overflow.forEach((link) => {
        moreMenu.append(el('a', {
          href: link.getAttribute('href') || '#',
          text: link.textContent.trim(),
        }));
      });
      wireDropdown(moreBtn, moreMenu);
      wrap.append(el('div', { class: 'bw-dd-wrap' }, [moreBtn, moreMenu]));
    }

    return wrap;
  };

  const formatShortDate = (raw) => {
    const m = raw.match(/\[(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})\]/);
    if (!m) return '';
    return `${m[1]}. ${m[2]}.`;
  };

  const createLightbox = () => {
    let list = [];
    let idx = 0;
    const counter = el('span');
    const img = el('img', { alt: '' });
    const thumbs = el('div', { class: 'bw-lb-thumbs' });

    const set = (next) => {
      if (!list.length) return;
      idx = (next + list.length) % list.length;
      img.src = list[idx];
      counter.textContent = `${idx + 1} / ${list.length}`;
      [...thumbs.children].forEach((t, i) => t.classList.toggle('active', i === idx));
    };

    const lb = el('div', { class: 'bw-lightbox', hidden: '' }, [
      el('div', { class: 'bw-lb-top' }, [
        counter,
        el('button', {
          type: 'button',
          class: 'bw-lb-close',
          onclick: () => { lb.hidden = true; },
        }, [svg(ICONS.close), el('span', { text: 'Zavřít' })]),
      ]),
      el('div', { class: 'bw-lb-stage' }, [
        el('button', { type: 'button', class: 'bw-gal-arrow prev', html: ICONS.chevLeft, onclick: () => set(idx - 1) }),
        img,
        el('button', { type: 'button', class: 'bw-gal-arrow next', html: ICONS.chevRight, onclick: () => set(idx + 1) }),
      ]),
      thumbs,
    ]);
    document.body.append(lb);

    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') lb.hidden = true;
      else if (e.key === 'ArrowLeft') set(idx - 1);
      else if (e.key === 'ArrowRight') set(idx + 1);
    });

    return {
      isOpen: () => !lb.hidden,
      open: (photos, start = 0) => {
        list = photos;
        thumbs.textContent = '';
        list.forEach((src, i) => {
          thumbs.append(el('img', { src, alt: `${i + 1}`, onclick: () => set(i) }));
        });
        set(start);
        lb.hidden = false;
      },
    };
  };

  const lightbox = createLightbox();

  const detailCache = new Map();
  const fetchAdDetail = async (url) => {
    if (detailCache.has(url)) return detailCache.get(url);
    const res = await fetch(url, { credentials: 'same-origin' });
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');

    const photos = [];
    doc.querySelectorAll('.carousel-cell-image').forEach((im) => {
      const u = im.getAttribute('data-flickity-lazyload') || im.getAttribute('src');
      if (u && !photos.includes(u)) photos.push(u);
    });
    if (!photos.length) {
      doc.querySelectorAll('.obrazekflithumb').forEach((im) => {
        const u = im.getAttribute('src');
        if (u) {
          const full = fullResUrl(u);
          if (!photos.includes(full)) photos.push(full);
        }
      });
    }

    const popis = doc.querySelector('.popisdetail');
    const leftTable = doc.querySelector('.listadvlevo');
    const sellerEl = leftTable && leftTable.querySelector('.paction');
    const mapLink = leftTable && leftTable.querySelector('a[href*="maps"]');
    const cityLink = leftTable && leftTable.querySelector('a[href*="/inzeraty/"]');
    const telEl = leftTable && leftTable.querySelector('.teldetail');
    const telOnclick = telEl ? telEl.getAttribute('onclick') || '' : '';
    const telMatch = telOnclick.match(/odeslatrequest\('([^']+)','([^']+)'/);

    const data = {
      photos,
      descriptionHtml: popis ? popis.innerHTML : '',
      seller: sellerEl ? sellerEl.textContent.trim() : '',
      location: [mapLink ? mapLink.textContent.trim() : '', cityLink ? cityLink.textContent.trim() : ''].filter(Boolean).join(' '),
      mapHref: mapLink ? mapLink.href : '',
      telLabel: telEl ? telEl.textContent.trim() : '',
      telEndpoint: telMatch ? telMatch[1] : '',
      telParams: telMatch ? telMatch[2] : '',
    };
    detailCache.set(url, data);
    return data;
  };

  const createSidePeek = () => {
    let items = [];
    let curIdx = -1;
    let photos = [];
    let photoIdx = 0;
    let pageMedian = null;

    const img = el('img', { alt: '' });
    const counter = el('span', { class: 'bw-gal-counter' });
    const prevPhotoBtn = el('button', { type: 'button', class: 'bw-gal-arrow prev', html: ICONS.chevLeft });
    const nextPhotoBtn = el('button', { type: 'button', class: 'bw-gal-arrow next', html: ICONS.chevRight });
    const photoWrap = el('div', { class: 'bw-peek-photo' }, [img, prevPhotoBtn, nextPhotoBtn, counter]);

    const priceEl = el('div', { class: 'bw-peek-price' });
    const medianBadge = el('span', { class: 'bw-median-badge', hidden: '' });
    const priceRow = el('div', { class: 'bw-peek-price-row' }, [priceEl, medianBadge]);
    const titleEl = el('h2', { class: 'bw-peek-title' });
    const metaEl = el('div', { class: 'bw-peek-meta' });
    const proseEl = el('div', { class: 'bw-peek-prose' });

    const phoneBtn = el('button', { type: 'button', class: 'bw-btn-primary' });
    const mapBtn = el('a', { class: 'bw-mini-btn', target: '_blank', rel: 'noopener' }, [svg(ICONS.map), el('span', { text: 'Mapa' })]);
    const openBtn = el('a', { class: 'bw-mini-btn' }, [svg(ICONS.external), el('span', { text: 'Celý inzerát' })]);
    const mailBtn = el('a', { class: 'bw-mini-btn' }, [svg(ICONS.mail), el('span', { text: 'E-mail' })]);
    const extTopBtn = el('a', { class: 'bw-peek-btn', title: 'Otevřít celou stránku', html: ICONS.external });

    const renderPhoto = () => {
      if (!photos.length) {
        photoWrap.hidden = true;
        return;
      }
      photoWrap.hidden = false;
      img.src = photos[photoIdx];
      counter.textContent = `${photoIdx + 1} / ${photos.length}`;
      const multi = photos.length > 1;
      prevPhotoBtn.hidden = !multi;
      nextPhotoBtn.hidden = !multi;
    };

    prevPhotoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      photoIdx = (photoIdx + photos.length - 1) % photos.length;
      renderPhoto();
    });
    nextPhotoBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      photoIdx = (photoIdx + 1) % photos.length;
      renderPhoto();
    });
    photoWrap.addEventListener('click', () => {
      if (photos.length) lightbox.open(photos, photoIdx);
    });

    const close = () => {
      document.documentElement.classList.remove('bw-peek-open');
      items.forEach((it) => it.card.classList.remove('bw-active-peek'));
      curIdx = -1;
    };

    const openIndex = async (idx) => {
      if (!items.length) return;
      curIdx = (idx + items.length) % items.length;
      const item = items[curIdx];
      markSeen(item.id);
      item.card.classList.add('bw-seen');
      if (!item.card.querySelector('.bw-seen-tag')) {
        const photoBox = item.card.querySelector('.bw-card-photo');
        if (photoBox) photoBox.append(el('span', { class: 'bw-seen-tag', text: 'Viděno' }));
      }
      items.forEach((it, i) => it.card.classList.toggle('bw-active-peek', i === curIdx));
      document.documentElement.classList.add('bw-peek-open');

      photos = item.thumbFull ? [item.thumbFull] : [];
      photoIdx = 0;
      renderPhoto();

      priceEl.textContent = item.price;
      if (pageMedian && item.priceNum) {
        const diff = Math.round(((item.priceNum - pageMedian) / pageMedian) * 100);
        medianBadge.hidden = false;
        medianBadge.className = `bw-median-badge${diff > 10 ? ' high' : ''}`;
        medianBadge.textContent = diff <= -10
          ? `${diff} % pod mediánem`
          : (diff >= 10 ? `+${diff} % nad mediánem` : 'Kolem mediánu');
      } else {
        medianBadge.hidden = true;
      }

      titleEl.textContent = item.title;
      metaEl.textContent = '';
      if (item.city) metaEl.append(el('span', {}, [svg(ICONS.pin), el('span', { text: item.city })]));
      if (item.date) metaEl.append(el('span', {}, [svg(ICONS.calendar), el('span', { text: item.date })]));
      proseEl.textContent = item.excerpt;

      openBtn.href = item.href;
      mailBtn.href = `${item.href}#overlaymail`;
      extTopBtn.href = item.href;
      mapBtn.href = `https://mapy.cz/zakladni?q=${encodeURIComponent(item.city)}`;
      phoneBtn.innerHTML = `${ICONS.phone}<span>Zobrazit telefon</span>`;
      phoneBtn.onclick = () => { location.href = item.href; };

      const reqIdx = curIdx;
      try {
        const full = await fetchAdDetail(item.href);
        if (reqIdx !== curIdx) return;
        if (full.photos.length) {
          photos = full.photos;
          photoIdx = 0;
          renderPhoto();
        }
        if (full.descriptionHtml) proseEl.innerHTML = full.descriptionHtml;
        metaEl.textContent = '';
        if (full.location || item.city) {
          metaEl.append(el('span', {}, [svg(ICONS.pin), el('span', { text: full.location || item.city })]));
        }
        if (full.seller) metaEl.append(el('span', {}, [svg(ICONS.user), el('span', { text: full.seller })]));
        if (full.mapHref) mapBtn.href = full.mapHref;

        if (full.telEndpoint && full.telParams) {
          phoneBtn.innerHTML = `${ICONS.phone}<span>${full.telLabel || 'Zobrazit telefon'}</span>`;
          phoneBtn.onclick = async () => {
            phoneBtn.innerHTML = `${ICONS.phone}<span>Načítám…</span>`;
            try {
              const r = await fetch(full.telEndpoint, {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: full.telParams,
              });
              const raw = await r.text();
              if (/<input|<form/i.test(raw)) {
                location.href = item.href;
                return;
              }
              const txt = raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
              phoneBtn.innerHTML = `${ICONS.phone}<span>${txt || 'Otevřít inzerát'}</span>`;
            } catch {
              location.href = item.href;
            }
          };
        }
      } catch {
        proseEl.textContent = item.excerpt;
      }
    };

    const sheet = el('aside', { class: 'bw-peek' }, [
      el('div', { class: 'bw-peek-top' }, [
        el('div', { class: 'bw-peek-group' }, [
          el('button', { type: 'button', class: 'bw-peek-btn', title: 'Předchozí (↑)', html: ICONS.chevUp, onclick: () => openIndex(curIdx - 1) }),
          el('button', { type: 'button', class: 'bw-peek-btn', title: 'Další (↓)', html: ICONS.chevDown, onclick: () => openIndex(curIdx + 1) }),
        ]),
        el('div', { class: 'bw-peek-group' }, [
          extTopBtn,
          el('button', { type: 'button', class: 'bw-peek-btn', title: 'Zavřít (Esc)', html: ICONS.close, onclick: close }),
        ]),
      ]),
      el('div', { class: 'bw-peek-body' }, [photoWrap, priceRow, titleEl, metaEl, proseEl]),
      el('div', { class: 'bw-peek-foot' }, [
        phoneBtn,
        el('div', { class: 'bw-action-strip three' }, [mailBtn, mapBtn, openBtn]),
      ]),
    ]);
    document.body.append(sheet);

    document.addEventListener('keydown', (e) => {
      if (lightbox.isOpen() || (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) return;
      if (!document.documentElement.classList.contains('bw-peek-open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowDown') { e.preventDefault(); openIndex(curIdx + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); openIndex(curIdx - 1); }
      else if (e.key === 'ArrowRight' && photos.length > 1) { photoIdx = (photoIdx + 1) % photos.length; renderPhoto(); }
      else if (e.key === 'ArrowLeft' && photos.length > 1) { photoIdx = (photoIdx + photos.length - 1) % photos.length; renderPhoto(); }
    });

    return {
      setMedian: (m) => { pageMedian = m; },
      register: (item) => {
        const index = items.push(item) - 1;
        return () => openIndex(index);
      },
    };
  };

  const sidePeek = createSidePeek();

  const wireCardGallery = (photoLink, img, fullFirst) => {
    if (!/\/img\/1\//.test(fullFirst)) return;
    const verified = [fullFirst];
    let cur = 0;
    let probed = false;

    const prevBtn = el('button', {
      type: 'button',
      class: 'bw-card-arrow prev',
      'aria-label': 'Předchozí fotka',
      html: ICONS.chevLeft,
      hidden: '',
    });
    const nextBtn = el('button', {
      type: 'button',
      class: 'bw-card-arrow next',
      'aria-label': 'Další fotka',
      html: ICONS.chevRight,
      hidden: '',
    });
    const badge = el('span', { class: 'bw-card-count', hidden: '' });

    const sync = () => {
      const multi = verified.length > 1;
      prevBtn.hidden = !multi;
      nextBtn.hidden = !multi;
      badge.hidden = !multi;
      if (multi) badge.textContent = `${cur + 1}/${verified.length}`;
    };

    const step = (delta, e) => {
      e.preventDefault();
      e.stopPropagation();
      cur = (cur + delta + verified.length) % verified.length;
      img.src = verified[cur];
      sync();
    };

    prevBtn.addEventListener('click', (e) => step(-1, e));
    nextBtn.addEventListener('click', (e) => step(1, e));
    photoLink.append(prevBtn, nextBtn, badge);

    photoLink.addEventListener('mouseenter', () => {
      if (probed) return;
      probed = true;
      [2, 3, 4, 5].forEach((n) => {
        const u = fullFirst.replace('/img/1/', `/img/${n}/`);
        const test = new Image();
        test.onload = () => {
          if (test.naturalWidth > 40 && !verified.includes(u)) {
            verified.push(u);
            verified.sort((a, b) => {
              const na = parseInt((a.match(/\/img\/(\d+)\//) || [])[1] || '0', 10);
              const nb = parseInt((b.match(/\/img\/(\d+)\//) || [])[1] || '0', 10);
              return na - nb;
            });
            sync();
          }
        };
        test.src = u;
      });
    }, { once: true });
  };

  const buildCardFromRow = (row) => {
    const titleLink = row.querySelector('.nadpis a, .inzeratynadpis > span a');
    if (!titleLink) return null;

    const href = titleLink.href;
    const id = adIdFromHref(href);
    const titleText = titleLink.textContent.trim();
    const imgEl = row.querySelector('img.obrazek');
    const popisEl = row.querySelector('.popis');
    const cenaEl = row.querySelector('.inzeratycena');
    const lokEl = row.querySelector('.inzeratylok');
    const dateEl = row.querySelector('.velikost10');
    const akceSpans = [...row.querySelectorAll('.inzeratyakce .paction, .inzeratyakce a')];

    const rawPrice = cenaEl ? cenaEl.textContent.replace(/\s+/g, ' ').trim() : '';
    const priceNum = parsePriceNum(rawPrice);
    const isMutedPrice = !priceNum || /v textu|dohodou|nabídněte|zdarma/i.test(rawPrice);
    const displayPrice = /^v textu$/i.test(rawPrice) ? 'Cena v textu' : rawPrice;
    const city = lokEl ? (lokEl.innerHTML.split(/<br\s*\/?>/i)[0] || '').replace(/<[^>]+>/g, '').trim() : '';
    const shortDate = dateEl ? formatShortDate(dateEl.textContent) : '';
    const excerpt = popisEl ? popisEl.textContent.replace(/\s+/g, ' ').trim() : '';

    const photoLink = el('a', { href, class: 'bw-card-photo' });
    let thumbFull = '';
    if (imgEl && imgEl.getAttribute('src')) {
      const origSrc = imgEl.getAttribute('src');
      thumbFull = fullResUrl(origSrc);
      const hiImg = el('img', { src: thumbFull, alt: titleText, loading: 'lazy' });
      hiImg.addEventListener('error', () => {
        if (hiImg.src !== origSrc) hiImg.src = origSrc;
      }, { once: true });
      photoLink.append(hiImg);
      wireCardGallery(photoLink, hiImg, thumbFull);
    } else {
      photoLink.append(el('div', { class: 'bw-card-noimg', html: ICONS.image }));
    }

    photoLink.append(el('div', { class: 'bw-price-notch' }, [
      el('span', { class: `bw-price-val${isMutedPrice ? ' muted' : ''}`, text: displayPrice }),
    ]));

    const isSeen = seenSet.has(id);
    if (isSeen) photoLink.append(el('span', { class: 'bw-seen-tag', text: 'Viděno' }));

    const card = el('article', { class: `bw-card${isSeen ? ' bw-seen' : ''}`, 'data-id': id }, [photoLink]);

    const titleAnchor = el('a', { href, class: 'bw-card-title', text: titleText });
    card.append(el('div', { class: 'bw-card-body' }, [
      titleAnchor,
      el('div', { class: 'bw-card-excerpt', text: excerpt }),
      el('div', { class: 'bw-card-foot' }, [
        el('span', { class: 'bw-card-loc' }, [svg(ICONS.pin), el('span', { text: city })]),
        el('span', { class: 'bw-card-right', text: shortDate }),
      ]),
    ]));

    if (akceSpans.length) {
      const menuBtn = el('button', {
        type: 'button',
        class: 'bw-card-menu-btn',
        'aria-label': 'Možnosti inzerátu',
        html: ICONS.dots,
      });
      const menu = el('div', { class: 'bw-dd-menu right', hidden: '' });
      akceSpans.forEach((span) => {
        menu.append(el('button', {
          type: 'button',
          text: span.textContent.trim(),
          onclick: (e) => {
            e.stopPropagation();
            closeAllMenus();
            span.click();
          },
        }));
      });
      wireDropdown(menuBtn, menu);
      card.append(el('div', { hidden: '' }, akceSpans), el('div', { class: 'bw-dd-wrap bw-card-menu-wrap' }, [menuBtn, menu]));
    }

    let openPeek = null;
    const sameOrigin = new URL(href, location.href).origin === location.origin;
    if (sameOrigin) {
      openPeek = sidePeek.register({
        id,
        href,
        title: titleText,
        price: displayPrice,
        priceNum,
        city,
        date: shortDate,
        excerpt,
        thumbFull,
        card,
      });
      card.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (e.target.closest('.bw-card-menu-wrap, .bw-card-arrow')) return;
        e.preventDefault();
        openPeek();
      });
    }

    return { card, priceNum, displayPrice, titleText, thumbFull, openPeek, href };
  };

  const formatCompactPrice = (n) => (n >= 1000 ? `${Math.round(n / 1000)} tis.` : `${n} Kč`);

  const enhanceListingPage = () => {
    const main = document.querySelector('.maincontent');
    const flexmain = document.querySelector('.flexmain');
    const rows = [...document.querySelectorAll('.maincontent > .inzeraty.inzeratyflex')];
    if (!main || !rows.length || document.querySelector('.popisdetail')) return false;

    const savedLayout = getPref('bw_bazos_layout') || 'grid';
    const alertBtnNative = [...main.querySelectorAll(':scope > button')].find((b) =>
      /e-mailem/i.test(b.textContent)
    );
    if (alertBtnNative) alertBtnNative.style.display = 'none';

    const pricedVals = rows
      .map((r) => parsePriceNum(r.querySelector('.inzeratycena')?.textContent || ''))
      .filter((v) => v !== null)
      .sort((a, b) => a - b);
    const hasSpectrum = pricedVals.length >= 3 && pricedVals[pricedVals.length - 1] > pricedVals[0];
    const minP = hasSpectrum ? pricedVals[0] : null;
    const maxP = hasSpectrum ? pricedVals[pricedVals.length - 1] : null;
    const medP = hasSpectrum ? pricedVals[Math.floor(pricedVals.length / 2)] : null;
    const dealThreshold = medP ? medP * 0.85 : null;
    sidePeek.setMedian(medP);

    const feed = el('div', { class: 'bw-feed', 'data-layout': savedLayout });
    const entries = [];
    rows.forEach((row) => {
      const entry = buildCardFromRow(row);
      if (entry) {
        entries.push(entry);
        feed.append(entry.card);
      }
      row.remove();
    });

    main.querySelectorAll(':scope > .inzeraty, :scope > .container, :scope > #container_two').forEach((n) => {
      if (!n.textContent.trim()) n.remove();
    });

    const toolbar = el('div', { class: 'bw-toolbar' });
    const subcats = buildSubcatsWidget();
    if (subcats) toolbar.append(subcats);

    const rightTools = el('div', { class: 'bw-toolbar-right' });

    if (hasSpectrum) {
      const posPct = (p) => 4 + Math.pow((p - minP) / Math.max(1, maxP - minP), 0.52) * 92;
      const microTip = el('div', { class: 'bw-micro-tip', hidden: '' });
      const microTrack = el('div', { class: 'bw-micro-track' }, [
        el('div', { class: 'bw-micro-rail' }),
        el('span', { class: 'bw-micro-med', style: `left:${posPct(medP)}%` }),
      ]);

      const tickMap = new Map();
      const highlightTick = (idx) => {
        tickMap.forEach((t, i) => t.classList.toggle('hot', i === idx));
      };
      const spotlightEntry = (idx) => {
        highlightTick(idx);
        if (idx >= 0) {
          const item = entries[idx];
          feed.classList.add('bw-spotlight');
          entries.forEach((en, i) => en.card.classList.toggle('bw-spot', i === idx));
          microTip.innerHTML = `${item.thumbFull ? `<img src="${item.thumbFull}" alt="">` : ''}<div><div class="bw-micro-tip-p">${item.displayPrice}</div><div class="bw-micro-tip-t">${item.titleText}</div></div>`;
          microTip.hidden = false;
        } else {
          feed.classList.remove('bw-spotlight');
          entries.forEach((en) => en.card.classList.remove('bw-spot'));
          microTip.hidden = true;
        }
      };

      entries.forEach((entry, idx) => {
        if (!entry.priceNum) return;
        const isDeal = entry.priceNum <= dealThreshold;
        const tick = el('button', {
          type: 'button',
          class: `bw-m-tick${isDeal ? ' deal' : ''}`,
          style: `left:${posPct(entry.priceNum)}%`,
          onmouseenter: () => spotlightEntry(idx),
          onmouseleave: () => spotlightEntry(-1),
          onclick: () => (entry.openPeek ? entry.openPeek() : (location.href = entry.href)),
        }, [el('span')]);
        microTrack.append(tick);
        tickMap.set(idx, tick);

        entry.card.addEventListener('mouseenter', () => highlightTick(idx));
        entry.card.addEventListener('mouseleave', () => highlightTick(-1));
      });

      let dealsOnly = false;
      const dealToggle = el('button', {
        type: 'button',
        class: 'bw-deal-toggle',
        title: 'Zobrazit jen inzeráty do mediánu stránky',
        onclick: () => {
          dealsOnly = !dealsOnly;
          dealToggle.classList.toggle('on', dealsOnly);
          entries.forEach((entry, idx) => {
            const ok = !dealsOnly || (entry.priceNum && entry.priceNum <= medP);
            entry.card.classList.toggle('bw-dim', !ok);
            const t = tickMap.get(idx);
            if (t) t.classList.toggle('dim', !ok);
          });
        },
      }, [el('span', { class: 'bw-deal-dot' }), el('span', { text: `≤ ${formatCompactPrice(medP)}` })]);

      rightTools.append(el('div', { class: 'bw-micro-spec', title: 'Cenové spektrum této stránky' }, [
        dealToggle,
        microTrack,
        microTip,
      ]));
    }

    let hideSeen = false;
    const onlyNewBtn = el('button', {
      type: 'button',
      class: 'bw-pill icon-only',
      title: 'Skrýt již zobrazené (Jen nové)',
      'aria-label': 'Jen nové',
      onclick: () => {
        hideSeen = !hideSeen;
        onlyNewBtn.classList.toggle('on', hideSeen);
        entries.forEach(({ card }) => {
          card.hidden = hideSeen && card.classList.contains('bw-seen') && !card.classList.contains('bw-active-peek');
        });
      },
    }, [svg(ICONS.eye)]);
    rightTools.append(onlyNewBtn);

    if (alertBtnNative) {
      rightTools.append(el('button', {
        type: 'button',
        class: 'bw-pill icon-only',
        title: 'Hlídat nové inzeráty e-mailem',
        'aria-label': 'Hlídat',
        onclick: () => alertBtnNative.click(),
      }, [svg(ICONS.bell)]));
    }

    const form = document.getElementById('formt');
    const orderInput = document.getElementById('order');
    if (form && orderInput) {
      const sortLabels = { '': 'Nejnovější', '0': 'Nejnovější', '1': 'Nejlevnější', '3': 'Nejzobrazovanější' };
      const curOrder = new URLSearchParams(location.search).get('order') || orderInput.value || '';
      const sortBtn = el('button', { type: 'button', class: 'bw-pill' }, [
        svg(ICONS.sort),
        el('span', { text: sortLabels[curOrder] || 'Nejnovější' }),
        svg(ICONS.chevDown),
      ]);
      const sortMenu = el('div', { class: 'bw-dd-menu right', hidden: '' });
      [
        { val: '', label: 'Nejnovější' },
        { val: '1', label: 'Nejlevnější' },
        { val: '3', label: 'Nejzobrazovanější' },
      ].forEach(({ val, label }) => {
        sortMenu.append(el('button', {
          type: 'button',
          class: curOrder === val ? 'selected' : '',
          text: label,
          onclick: () => {
            orderInput.value = val;
            form.submit();
          },
        }));
      });
      wireDropdown(sortBtn, sortMenu);
      rightTools.append(el('div', { class: 'bw-dd-wrap' }, [sortBtn, sortMenu]));
    }

    const gridBtn = el('button', { type: 'button', title: 'Mřížka', 'aria-label': 'Mřížka', 'aria-pressed': String(savedLayout === 'grid') }, [svg(ICONS.grid)]);
    const rowsBtn = el('button', { type: 'button', title: 'Řádky', 'aria-label': 'Řádky', 'aria-pressed': String(savedLayout === 'rows') }, [svg(ICONS.rows)]);
    const setLayout = (mode) => {
      feed.setAttribute('data-layout', mode);
      gridBtn.setAttribute('aria-pressed', String(mode === 'grid'));
      rowsBtn.setAttribute('aria-pressed', String(mode === 'rows'));
      setPref('bw_bazos_layout', mode);
    };
    gridBtn.addEventListener('click', () => setLayout('grid'));
    rowsBtn.addEventListener('click', () => setLayout('rows'));
    rightTools.append(el('div', { class: 'bw-layout-seg', role: 'group', 'aria-label': 'Zobrazení' }, [gridBtn, rowsBtn]));

    toolbar.append(rightTools);

    if (flexmain) flexmain.parentElement.insertBefore(toolbar, flexmain);
    else main.prepend(toolbar);

    const pagination = main.querySelector('.strankovani');
    if (pagination) main.insertBefore(feed, pagination);
    else main.append(feed);

    return true;
  };

  const enhanceDetailPage = () => {
    const popis = document.querySelector('.popisdetail');
    const main = document.querySelector('.maincontent');
    const flexmain = document.querySelector('.flexmain');
    if (!popis || !main) return false;

    markSeen(adIdFromHref(location.pathname));

    const subcats = buildSubcatsWidget();
    if (subcats && flexmain) {
      flexmain.parentElement.insertBefore(el('div', { class: 'bw-toolbar' }, [subcats]), flexmain);
    }

    const rawPhotos = [];
    document.querySelectorAll('.carousel-cell-image').forEach((img) => {
      const u = img.getAttribute('data-flickity-lazyload') || img.getAttribute('src');
      if (u && !rawPhotos.includes(u)) rawPhotos.push(u);
    });
    if (!rawPhotos.length) {
      document.querySelectorAll('.obrazekflithumb').forEach((img) => {
        const u = img.getAttribute('src');
        if (u) {
          const full = fullResUrl(u);
          if (!rawPhotos.includes(full)) rawPhotos.push(full);
        }
      });
    }

    const titleEl = document.querySelector('.nadpisdetail, .inzeratydetnadpis h1');
    const titleText = titleEl ? titleEl.textContent.trim() : document.title.split('|')[0].trim();
    const dateMatch = main.textContent.match(/\[(\d{1,2}\.\s*\d{1,2}\.\s*\d{4})\]/);
    const dateText = dateMatch ? dateMatch[1] : '';

    const leftTable = document.querySelector('.listadvlevo');
    const rightTable = document.querySelector('.listadvpravo');
    const sellerNameEl = leftTable && leftTable.querySelector('.paction');
    const sellerName = sellerNameEl ? sellerNameEl.textContent.trim() : '';
    const telRow = document.getElementById('overlaytel');
    const telSpan = leftTable && leftTable.querySelector('.teldetail');
    const mapLink = leftTable && leftTable.querySelector('a[href*="maps"]');
    const cityLink = leftTable && leftTable.querySelector('a[href*="/inzeraty/"]');
    const fullLoc = [mapLink ? mapLink.textContent.trim() : '', cityLink ? cityLink.textContent.trim() : ''].filter(Boolean).join(' ');

    let viewsText = '';
    let priceText = '';
    if (leftTable) {
      leftTable.querySelectorAll('tr').forEach((tr) => {
        const cells = tr.querySelectorAll('td');
        if (cells.length >= 2) {
          const k = cells[0].textContent.trim();
          const v = cells[cells.length - 1].textContent.replace(/\s+/g, ' ').trim();
          if (/vidělo/i.test(k)) viewsText = v.replace(/\s*lidí/i, '');
          if (/cena/i.test(k)) priceText = /^v textu$/i.test(v) ? 'Cena v textu' : v;
        }
      });
    }

    const detail = el('div', { class: 'bw-detail' });

    if (rawPhotos.length) {
      const slotCount = Math.min(rawPhotos.length, 3);
      const gallery = el('div', { class: 'bw-gallery', 'data-count': String(slotCount) });
      const slotImgs = [];
      let curIdx = 0;

      const makeSlot = (offset) => {
        const img = el('img', { src: rawPhotos[offset], alt: titleText });
        slotImgs.push(img);
        return el('div', {
          class: 'bw-gallery-slot',
          onclick: () => lightbox.open(rawPhotos, (curIdx + offset) % rawPhotos.length),
        }, [img]);
      };

      gallery.append(makeSlot(0));
      if (slotCount === 2) gallery.append(makeSlot(1));
      else if (slotCount === 3) gallery.append(el('div', { class: 'bw-gallery-side' }, [makeSlot(1), makeSlot(2)]));

      const counterText = el('span', { text: `1 / ${rawPhotos.length}` });
      gallery.append(el('span', { class: 'bw-gal-counter' }, [svg(ICONS.image), counterText]));

      const setIdx = (next) => {
        curIdx = (next + rawPhotos.length) % rawPhotos.length;
        slotImgs.forEach((img, offset) => {
          img.src = rawPhotos[(curIdx + offset) % rawPhotos.length];
        });
        counterText.textContent = `${curIdx + 1} / ${rawPhotos.length}`;
      };

      if (rawPhotos.length > 1) {
        gallery.append(
          el('button', { type: 'button', class: 'bw-gal-arrow prev', html: ICONS.chevLeft, onclick: (e) => { e.stopPropagation(); setIdx(curIdx - 1); } }),
          el('button', { type: 'button', class: 'bw-gal-arrow next', html: ICONS.chevRight, onclick: (e) => { e.stopPropagation(); setIdx(curIdx + 1); } }),
          el('div', { class: 'bw-gal-notch' }, [
            el('button', { type: 'button', class: 'bw-see-all', onclick: (e) => { e.stopPropagation(); lightbox.open(rawPhotos, curIdx); } }, [
              svg(ICONS.grid),
              el('span', { text: `Všechny fotky (${rawPhotos.length})` }),
            ]),
          ])
        );
      }
      detail.append(gallery);
    }

    const metaRow = el('div', { class: 'bw-detail-meta' });
    if (fullLoc) metaRow.append(el('span', {}, [svg(ICONS.pin), el('span', { text: fullLoc })]));
    if (dateText) metaRow.append(el('span', {}, [svg(ICONS.calendar), el('span', { text: dateText })]));
    if (viewsText) metaRow.append(el('span', {}, [svg(ICONS.eye), el('span', { text: viewsText })]));

    const prose = el('div', { class: 'bw-detail-prose' });
    prose.innerHTML = popis.innerHTML;

    const leftCol = el('div', {}, [
      el('h1', { class: 'bw-detail-title', text: titleText }),
      metaRow,
      prose,
    ]);

    const sellerBox = el('aside', { class: 'bw-seller-box' });
    sellerBox.append(el('div', { class: 'bw-seller-price', text: priceText }));

    const infoBlock = el('div', { class: 'bw-seller-info' });
    if (sellerName) infoBlock.append(el('div', {}, [svg(ICONS.user), el('strong', { text: sellerName })]));
    if (fullLoc) infoBlock.append(el('div', {}, [svg(ICONS.pin), el('span', { text: fullLoc })]));
    sellerBox.append(infoBlock);

    if (telSpan) {
      const phoneBtn = el('div', { class: 'bw-btn-primary', id: 'overlaytel' }, [svg(ICONS.phone), telSpan]);
      if (telRow) telRow.removeAttribute('id');
      phoneBtn.addEventListener('click', (e) => {
        if (e.target !== telSpan && telSpan.isConnected) telSpan.click();
      });
      sellerBox.append(phoneBtn);
    }

    const contactForm = document.querySelector('.kontaktniformular');
    if (contactForm) {
      sellerBox.append(el('button', {
        type: 'button',
        class: 'bw-btn-secondary',
        onclick: () => contactForm.scrollIntoView({ behavior: 'smooth', block: 'center' }),
      }, [svg(ICONS.mail), el('span', { text: 'Napsat e-mail' })]));
    }

    const favNative = document.querySelector('#favour a, #favour span');
    const ratingNative = rightTable && [...rightTable.querySelectorAll('.paction')].find((s) => /všechny inzeráty|hodnocení/i.test(s.textContent));
    const manageNative = document.querySelector('.inzeratydetdel .paction, .inzeratydetdel a');
    const otherActions = rightTable
      ? [...rightTable.querySelectorAll('.paction, a')].filter((n) => n !== favNative && n !== ratingNative)
      : [];

    const moreMenu = el('div', { class: 'bw-dd-menu right up', hidden: '' });
    const addMenuOpt = (label, target) => {
      if (!target) return;
      moreMenu.append(el('button', { type: 'button', text: label, onclick: () => { closeAllMenus(); target.click(); } }));
    };
    if (ratingNative) addMenuOpt(ratingNative.textContent.trim(), ratingNative);
    if (manageNative) addMenuOpt(manageNative.textContent.trim(), manageNative);
    otherActions.forEach((node) => addMenuOpt(node.textContent.trim(), node));

    const stripItems = [
      el('button', { type: 'button', class: 'bw-mini-btn', onclick: () => favNative && favNative.click() }, [svg(ICONS.heart), el('span', { text: 'Uložit' })]),
      el('a', { href: mapLink ? mapLink.href : `https://mapy.cz/zakladni?q=${encodeURIComponent(fullLoc)}`, target: '_blank', rel: 'noopener', class: 'bw-mini-btn' }, [svg(ICONS.map), el('span', { text: 'Mapa' })]),
      el('button', { type: 'button', class: 'bw-mini-btn', onclick: () => (ratingNative || sellerNameEl)?.click() }, [svg(ICONS.star), el('span', { text: 'Prodejce' })]),
    ];
    if (moreMenu.children.length) {
      const moreBtn = el('button', { type: 'button', class: 'bw-mini-btn', 'aria-label': 'Další možnosti', html: ICONS.dots });
      wireDropdown(moreBtn, moreMenu);
      stripItems.push(moreBtn, moreMenu);
    }
    sellerBox.append(el('div', { class: `bw-action-strip${moreMenu.children.length ? '' : ' three'}` }, stripItems));

    detail.append(el('div', { class: 'bw-detail-split' }, [leftCol, sellerBox]));

    const hiddenActionForm = document.querySelector('form[name="formaction"]');
    const similarRows = [...main.querySelectorAll('.inzeraty.inzeratyflex')];
    const hiddenNative = el('div', { hidden: '' });
    if (hiddenActionForm) hiddenNative.append(hiddenActionForm);
    if (favNative) hiddenNative.append(favNative);
    if (ratingNative) hiddenNative.append(ratingNative);
    if (manageNative) hiddenNative.append(manageNative);
    if (sellerNameEl) hiddenNative.append(sellerNameEl);
    otherActions.forEach((n) => hiddenNative.append(n));

    const preserved = [detail, hiddenNative];
    if (contactForm) preserved.push(contactForm);

    if (similarRows.length) {
      const simFeed = el('div', { class: 'bw-feed', 'data-layout': 'grid' });
      similarRows.forEach((r) => {
        const entry = buildCardFromRow(r);
        if (entry) simFeed.append(entry.card);
      });
      preserved.push(el('h2', { class: 'bw-similar-heading', text: 'Podobné inzeráty' }), simFeed);
    }

    main.textContent = '';
    preserved.forEach((n) => main.append(n));
    return true;
  };

  const enhanceUtilityPages = () => {
    const main = document.querySelector('.maincontent');
    if (!main) return false;
    const text = main.textContent || '';

    if (/nemá žádné oblíbené/i.test(text) && !main.querySelector('form[name="formovereni"]')) {
      main.textContent = '';
      main.append(el('div', { class: 'bw-empty' }, [
        el('div', { class: 'bw-empty-icon', html: ICONS.heartBig }),
        el('h1', { text: 'Žádné oblíbené inzeráty' }),
        el('a', { href: 'https://www.bazos.cz/', class: 'bw-empty-cta' }, [
          svg(ICONS.search),
          el('span', { text: 'Procházet inzeráty' }),
        ]),
      ]));
      return true;
    }

    const mojeForm = main.querySelector('form[name="formm"]');
    if (mojeForm) {
      const mailInp = mojeForm.querySelector('input[name="mail"]');
      const telInp = mojeForm.querySelector('input[name="telefon"]');
      const submitInp = mojeForm.querySelector('input[type="submit"]');
      const verifyBox = main.querySelector('.oranzovy');

      const verifiedMatch = text.match(/Ověřený telefon:\s*([+\d\s]+)/i);
      const delLink = [...main.querySelectorAll('a')].find((a) => /smazat ověření/i.test(a.textContent));

      if (mailInp) mailInp.placeholder = 'E-mail';
      if (telInp) telInp.placeholder = 'Telefon';

      const statusRight = verifiedMatch
        ? el('div', { class: 'bw-verified-inline' }, [
          el('span', { text: 'Ověřený telefon' }),
          el('strong', { text: verifiedMatch[1].trim() }),
          delLink ? el('a', { href: delLink.href, class: 'bw-verified-del', text: 'Smazat' }) : null,
        ])
        : null;

      mojeForm.textContent = '';
      mojeForm.append(el('div', { class: 'bw-moje-bar' }, [
        mailInp ? el('div', { class: 'bw-moje-slot' }, [svg(ICONS.mail), mailInp]) : null,
        mailInp && telInp ? el('div', { class: 'bw-cmd-sep' }) : null,
        telInp ? el('div', { class: 'bw-moje-slot' }, [svg(ICONS.phone), telInp]) : null,
        submitInp,
      ]));

      const wrap = el('div', { class: 'bw-moje' }, [
        el('div', { class: 'bw-moje-head' }, [
          el('h1', { text: 'Moje inzeráty' }),
          statusRight,
        ]),
        mojeForm,
      ]);

      const preserved = [wrap];
      if (verifyBox) preserved.push(verifyBox);
      main.textContent = '';
      preserved.forEach((n) => main.append(n));
      return true;
    }

    const dropzone = main.querySelector('#dropzonea, .dropzone');
    const boxes = [...main.querySelectorAll('.oranzovy')];
    if (dropzone && boxes.length >= 2) {
      const photoBox = boxes.find((b) => b.contains(dropzone));
      const formBox = boxes.find((b) => b !== photoBox && b.querySelector('select, textarea, input[name="nadpis"]'));
      const introBox = boxes.find((b) => b !== photoBox && b !== formBox && /vložit inzerát/i.test(b.textContent));

      if (photoBox && formBox) {
        if (introBox) introBox.style.display = 'none';
        const form = formBox.querySelector('form') || formBox.closest('form') || formBox;
        const pick = (sel) => form.querySelector(sel);

        const rubrika = pick('select[name="rubrika"], select[name="rubriky"]');
        const kategorie = pick('select[name="kategorie"], select[name="category"]');
        const nadpis = pick('input[name="nadpis"]');
        const popis = pick('textarea[name="popis"], textarea[name="text"]');
        const cena = pick('input[name="cena"]');
        const cenatyp = pick('select[name="cenatyp"]');
        const psc = pick('input[name="lokalita"], input[name="psc"]');
        const pscSug = form.querySelector('#vysledekpscinsert, #vysledekpsc');
        const jmeno = pick('input[name="jmeno"]');
        const telefon = pick('input[name="telefoni"], input[name="telefon"]');
        const mail = pick('input[name="maili"], input[name="mail"]');
        const heslo = pick('input[name="heslobazar"], input[name="heslo"]');
        const submit = pick('input[type="submit"], button[type="submit"]');
        const aiBtn = photoBox.querySelector('.aibutton');

        if (nadpis) nadpis.placeholder = 'Název inzerátu';
        if (popis) popis.placeholder = 'Popište stav, výbavu, způsob předání…';
        if (cena) cena.placeholder = 'Kč';
        if (psc) psc.placeholder = 'PSČ nebo obec';
        if (jmeno) jmeno.placeholder = 'Vaše jméno';
        if (telefon) telefon.placeholder = '+420 777 123 456';
        if (mail) mail.placeholder = 'vas@email.cz';
        if (heslo) heslo.placeholder = 'Heslo pro úpravu / smazání';

        const field = (label, node, extra) => (node ? el('div', { class: 'bw-cfield' }, [el('label', { text: label }), node, extra]) : null);

        const known = new Set([rubrika, kategorie, nadpis, popis, cena, cenatyp, psc, jmeno, telefon, mail, heslo, submit].filter(Boolean));
        const hiddenInputs = [...form.querySelectorAll('input[type="hidden"]')];

        const detailsCard = el('div', { class: 'bw-compose-card' });
        if (rubrika || kategorie) {
          detailsCard.append(el('div', { class: 'bw-compose-row-2' }, [
            field('Rubrika', rubrika),
            field('Kategorie', kategorie),
          ]));
        }
        if (nadpis) detailsCard.append(field('Nadpis', nadpis));
        if (popis) detailsCard.append(field('Popis', popis));
        if (cena || cenatyp || psc) {
          detailsCard.append(el('div', { class: 'bw-compose-row-price' }, [
            field('Cena (Kč)', cena),
            field('Typ ceny', cenatyp),
            field('Lokalita', psc, pscSug),
          ]));
        }

        const contactCard = (jmeno || telefon || mail || heslo)
          ? el('div', { class: 'bw-compose-card' }, [
            el('div', { class: 'bw-compose-row-2' }, [
              field('Jméno', jmeno),
              field('Telefon', telefon),
              field('E-mail', mail),
              field('Heslo pro správu', heslo),
            ]),
          ])
          : null;

        const extraNodes = [...form.querySelectorAll('input:not([type="hidden"]), select, textarea')].filter((n) => !known.has(n));
        if (extraNodes.length) {
          const extraWrap = el('div', { class: 'bw-compose-card' });
          extraNodes.forEach((n) => extraWrap.append(n));
          detailsCard.append(extraWrap);
        }

        const mainCol = el('div', { class: 'bw-compose-main' }, [
          detailsCard,
          contactCard,
          submit ? el('div', { class: 'bw-compose-submit' }, [submit]) : null,
        ]);

        const sideCol = el('div', { class: 'bw-compose-side' }, [
          el('div', { class: 'bw-compose-side-head' }, [
            el('strong', { text: 'Fotky' }),
            el('span', { text: 'První je hlavní, max 20' }),
          ]),
          dropzone,
          aiBtn,
        ]);

        form.textContent = '';
        hiddenInputs.forEach((h) => form.append(h));
        form.append(mainCol);

        const compose = el('div', { class: 'bw-compose-wrap' }, [
          el('h1', { text: 'Nový inzerát' }),
          el('div', { class: 'bw-compose-grid' }, [form, sideCol]),
        ]);

        main.prepend(compose);
        if (photoBox !== form) photoBox.style.display = 'none';
        if (formBox !== form) formBox.style.display = 'none';
        return true;
      }
    }

    return false;
  };

  const enhanceHomePage = () => {
    const rows = [...document.querySelectorAll('.icontblrow')];
    if (!rows.length) return false;

    const tiles = [];
    rows.forEach((row) => {
      row.querySelectorAll('.icontblcell').forEach((cell) => {
        const mainLink = cell.querySelector('.nadpisnahlavni a');
        const img = cell.querySelector('img.imgmain');
        const subLinks = [...cell.querySelectorAll('a')].filter((a) => a !== mainLink && !a.querySelector('img'));
        if (!mainLink) return;

        const name = mainLink.textContent.trim();
        const isFeat = FEATURED_HOME_CATS.has(name);

        const chipsWrap = el('div', { class: 'bw-cat-tile-chips' });
        subLinks.slice(0, 3).forEach((a) => {
          chipsWrap.append(el('a', { href: a.href, class: 'bw-cat-chip', text: a.textContent.trim() }));
        });

        tiles.push({
          isFeat,
          node: el('div', {
            class: `bw-cat-tile${isFeat ? ' feat' : ''}`,
            onclick: (e) => { if (!e.target.closest('a')) location.href = mainLink.href; },
          }, [
            el('div', { class: 'bw-cat-tile-head' }, [
              el('a', { href: mainLink.href, class: 'bw-cat-tile-name', text: name }),
              img ? el('img', { src: img.getAttribute('src'), alt: '' }) : null,
            ]),
            chipsWrap,
          ]),
        });
      });
    });

    const grid = el('div', { class: 'bw-home-grid' });
    tiles.filter((t) => t.isFeat).forEach((t) => grid.append(t.node));
    tiles.filter((t) => !t.isFeat).forEach((t) => grid.append(t.node));

    rows[0].parentElement.insertBefore(grid, rows[0]);
    rows.forEach((r) => r.remove());
    return true;
  };

  const enhanceFooter = () => {
    const sirka = document.querySelector('.sirka');
    if (!sirka) return;

    const keepLabels = new Set(['Nápověda', 'Hodnocení', 'Kontakt', 'Podmínky', 'RSS']);
    const countryMap = {
      'Česká republika': 'CZ',
      'Slovensko': 'SK',
      'Polsko': 'PL',
      'Rakousko': 'AT',
    };

    const leftGroup = el('div', { class: 'bw-footer-group' });
    const rightGroup = el('div', { class: 'bw-footer-group' });
    const toRemove = [];
    let pastMain = false;

    [...sirka.childNodes].forEach((node) => {
      if (node.nodeType === 1 && (node.classList.contains('flexmain') || node.classList.contains('bw-home-grid'))) {
        pastMain = true;
        return;
      }
      if (!pastMain) return;
      toRemove.push(node);

      if (node.nodeType === 1 && node.tagName === 'A') {
        const txt = node.textContent.trim();
        if (keepLabels.has(txt)) {
          const link = el('a', { href: node.href });
          if (txt === 'RSS') link.append(svg(ICONS.rss));
          link.append(el('span', { text: txt }));
          leftGroup.append(link);
        } else if (countryMap[txt]) {
          const code = countryMap[txt];
          rightGroup.append(el('a', {
            href: node.href,
            class: code === 'CZ' ? 'bw-country-active' : '',
            text: code,
          }));
        }
      }
    });

    if (leftGroup.children.length || rightGroup.children.length) {
      toRemove.forEach((n) => n.remove());
      sirka.append(el('footer', { class: 'bw-footer' }, [leftGroup, rightGroup]));
    }
  };

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !(document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) {
      const input = document.getElementById('hledat');
      if (input) {
        e.preventDefault();
        input.focus();
      }
    } else if (e.key === 'Escape') {
      closeAllMenus();
      clearSuggestions();
    }
  });

  initTheme();
  enhanceHeaderAndSearch();
  enhanceOverlayModal();
  if (!enhanceDetailPage()) {
    if (!enhanceListingPage()) {
      if (!enhanceUtilityPages()) {
        enhanceHomePage();
      }
    }
  }
  enhanceFooter();
})();
