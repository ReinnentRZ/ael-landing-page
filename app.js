(function () {
  'use strict';

  const WA_BASE_URL = 'https://wa.me/6285643894036';

  /**
   * Recursively freeze configuration objects so runtime tampering cannot alter pricing.
   * @template T
   * @param {T} value
   * @returns {T}
   */
  function deepFreeze(value) {
    if (value === null || typeof value !== 'object') {
      return value;
    }
    Object.keys(value).forEach((key) => {
      deepFreeze(value[key]);
    });
    return Object.freeze(value);
  }

  const PRODUCTS = deepFreeze([
    {
      id: 'canva',
      name: 'Canva Prem',
      category: 'editing',
      categoryLabel: 'Editing & Desain',
      icon: 'palette',
      badge: 'Bergaransi',
      summary: 'Member Harian 2k–6k, Bulanan 10k–35k, Designer +2k',
      prices: {
        'Member': {
          '1 Hari': 'Rp 2.000',
          '3 Hari': 'Rp 4.000',
          '7 Hari': 'Rp 6.000',
          '1 Bulan': 'Rp 10.000',
          '2 Bulan': 'Rp 12.000',
          '3 Bulan': 'Rp 15.000',
          '4 Bulan': 'Rp 18.000',
          '5 Bulan': 'Rp 22.000',
          '6 Bulan': 'Rp 25.000',
          '1 Tahun': 'Rp 35.000'
        },
        'Designer (+2k)': {
          '1 Hari': 'Rp 4.000',
          '3 Hari': 'Rp 6.000',
          '7 Hari': 'Rp 8.000',
          '1 Bulan': 'Rp 12.000',
          '2 Bulan': 'Rp 14.000',
          '3 Bulan': 'Rp 17.000',
          '4 Bulan': 'Rp 20.000',
          '5 Bulan': 'Rp 24.000',
          '6 Bulan': 'Rp 27.000',
          '1 Tahun': 'Rp 37.000'
        }
      }
    },
    {
      id: 'netflix',
      name: 'Netflix',
      category: 'streaming',
      categoryLabel: 'Streaming & Drama',
      icon: 'movie',
      badge: 'Bergaransi Full',
      summary: '1p1u 5k–125k, 1p2u 26k–80k, Semi Private 52k, Private 210k',
      prices: {
        'Sharing 1p1u': {
          '1 Hari': 'Rp 5.000',
          '2 Hari': 'Rp 7.000',
          '3 Hari': 'Rp 9.000',
          '5 Hari': 'Rp 11.000',
          '7 Hari': 'Rp 16.000',
          '1 Bulan': 'Rp 42.000',
          '2 Bulan': 'Rp 82.000',
          '3 Bulan': 'Rp 125.000'
        },
        'Sharing 1p2u': {
          '1 Bulan': 'Rp 26.000',
          '2 Bulan': 'Rp 50.000',
          '3 Bulan': 'Rp 80.000'
        },
        'Semi Private': {
          '1 Bulan': 'Rp 52.000'
        },
        'Private': {
          '1 Bulan': 'Rp 210.000'
        }
      }
    },
    {
      id: 'disney',
      name: 'Disney+',
      category: 'streaming',
      categoryLabel: 'Streaming & Drama',
      icon: 'tv',
      badge: 'Anti Limit',
      summary: 'Plan Basic 5k–32k, Plan Premium 7k–52k',
      prices: {
        'Plan Basic': {
          '1 Hari': 'Rp 5.000',
          '3 Hari': 'Rp 10.000',
          '7 Hari': 'Rp 18.000',
          '1 Bulan': 'Rp 32.000'
        },
        'Plan Premium': {
          '1 Hari': 'Rp 7.000',
          '3 Hari': 'Rp 11.000',
          '7 Hari': 'Rp 19.000',
          '1 Bulan (6u)': 'Rp 30.000',
          '1 Bulan (5u)': 'Rp 36.000',
          '1 Bulan (4u)': 'Rp 43.000',
          '1 Bulan (3u)': 'Rp 52.000'
        }
      }
    },
    {
      id: 'picsart',
      name: 'Picsart',
      category: 'editing',
      categoryLabel: 'Editing & Desain',
      icon: 'brush',
      badge: 'Bergaransi Full',
      summary: 'Sharing 4k–12k, Private 6k–15k',
      prices: {
        'Sharing': {
          '1 Hari': 'Rp 4.000',
          '3 Hari': 'Rp 5.000',
          '7 Hari': 'Rp 6.000',
          '1 Bulan': 'Rp 12.000'
        },
        'Private': {
          '1 Hari': 'Rp 6.000',
          '3 Hari': 'Rp 7.000',
          '7 Hari': 'Rp 8.000',
          '1 Bulan': 'Rp 15.000'
        }
      }
    },
    {
      id: 'vidio',
      name: 'Vidio Platinum',
      category: 'streaming',
      categoryLabel: 'Streaming & Drama',
      icon: 'live_tv',
      badge: 'Bergaransi Full',
      summary: 'Sharing 15k–30k, Private 35k–50k, 1 Year TV Only 40k',
      prices: {
        'Sharing': {
          '1 Bulan (TV Only)': 'Rp 15.000',
          '1 Bulan (Mobile)': 'Rp 20.000',
          '1 Bulan (All Device)': 'Rp 30.000'
        },
        'Private': {
          '1 Bulan (Mobile)': 'Rp 35.000',
          '1 Tahun (TV Only)': 'Rp 40.000',
          '1 Bulan (All Device)': 'Rp 50.000'
        }
      }
    },
    {
      id: 'viu',
      name: 'Viu Prem',
      category: 'streaming',
      categoryLabel: 'Streaming & Drama',
      icon: 'play_circle',
      badge: 'Anti Limit',
      summary: 'Anti Limit 3k–38k, Private Biasa 10k, Viu+ 20k',
      prices: {
        'Anti Limit': {
          '1 Hari': 'Rp 3.000',
          '3 Hari': 'Rp 4.000',
          '7 Hari': 'Rp 6.000',
          '1 Bulan': 'Rp 12.000',
          '2 Bulan': 'Rp 15.000',
          '3 Bulan': 'Rp 18.000',
          '6 Bulan': 'Rp 28.000',
          '1 Tahun': 'Rp 38.000'
        },
        'Private Biasa': {
          '1 Bulan': 'Rp 10.000'
        },
        'Viu +': {
          '1 Bulan': 'Rp 20.000'
        }
      }
    },
    {
      id: 'capcut',
      name: 'CapCut',
      category: 'editing',
      categoryLabel: 'Editing & Desain',
      icon: 'videocam',
      badge: 'Anti Limit',
      summary: 'Sharing 8k–50k, Private 13k–65k',
      prices: {
        'Sharing': {
          '1 Hari': 'Rp 8.000',
          '3 Hari': 'Rp 10.000',
          '5 Hari': 'Rp 12.000',
          '7 Hari': 'Rp 15.000',
          '1 Bulan': 'Rp 50.000'
        },
        'Private': {
          '1 Hari': 'Rp 13.000',
          '3 Hari': 'Rp 15.000',
          '5 Hari': 'Rp 17.000',
          '7 Hari': 'Rp 25.000',
          '1 Bulan': 'Rp 65.000'
        }
      }
    },
    {
      id: 'iqiyi',
      name: 'iQIYI',
      category: 'streaming',
      categoryLabel: 'Streaming & Drama',
      icon: 'smart_display',
      badge: 'Bergaransi Full',
      summary: 'Sharing Std 10k–20k, Premium 12k–35k, Private 36k–40k',
      prices: {
        'Sharing Standar': {
          '1 Bulan': 'Rp 10.000',
          '3 Bulan': 'Rp 13.000',
          '1 Tahun': 'Rp 20.000'
        },
        'Sharing Premium': {
          '1 Bulan': 'Rp 12.000',
          '1 Bulan Anlim': 'Rp 18.000',
          '3 Bulan': 'Rp 25.000',
          '1 Tahun': 'Rp 35.000'
        },
        'Private': {
          '1 Bulan Std': 'Rp 36.000',
          '1 Bulan Anlim': 'Rp 40.000'
        }
      }
    },
    {
      id: 'wetv',
      name: 'WeTV',
      category: 'streaming',
      categoryLabel: 'Streaming & Drama',
      icon: 'ondemand_video',
      badge: 'Bergaransi Full',
      summary: 'Sharing 12k–22k, Private 35k–80k',
      prices: {
        'Sharing': {
          '1 Bulan': 'Rp 12.000',
          '3 Bulan': 'Rp 22.000'
        },
        'Private': {
          '1 Bulan': 'Rp 35.000',
          '3 Bulan': 'Rp 80.000'
        }
      }
    },
    {
      id: 'prime',
      name: 'Prime Video',
      category: 'streaming',
      categoryLabel: 'Streaming & Drama',
      icon: 'video_library',
      badge: 'Anti Limit',
      summary: 'Sharing 4k–23k, Private 33k–40k',
      prices: {
        'Sharing': {
          '1 Hari': 'Rp 4.000',
          '3 Hari': 'Rp 8.000',
          '7 Hari': 'Rp 11.000',
          '1 Bulan (3u)': 'Rp 18.000',
          '1 Bulan (2u)': 'Rp 23.000'
        },
        'Private': {
          '1 Bulan (Gar Lock 1x)': 'Rp 33.000',
          '1 Bulan (Gar Lock, BF, Hold)': 'Rp 40.000'
        }
      }
    },
    {
      id: 'loklok',
      name: 'Loklok',
      category: 'streaming',
      categoryLabel: 'Streaming & Drama',
      icon: 'subscriptions',
      badge: 'Bergaransi Full',
      summary: 'Sharing Basic 23k, Standar 28k, Private 73k–95k',
      prices: {
        'Sharing Basic': {
          '1 Bulan': 'Rp 23.000'
        },
        'Sharing Standar': {
          '1 Bulan': 'Rp 28.000'
        },
        'Private': {
          '1 Bulan Dasar': 'Rp 73.000',
          '1 Bulan Std': 'Rp 95.000'
        }
      }
    },
    {
      id: 'hbo',
      name: 'HBO',
      category: 'streaming',
      categoryLabel: 'Streaming & Drama',
      icon: 'theaters',
      badge: 'Anti Limit',
      summary: 'Sharing Std 5k–25k, Ultimate 6k–28k, Private 9k–125k',
      prices: {
        'Sharing Plan Std': {
          '1 Hari Anlim': 'Rp 5.000',
          '3 Hari Anlim': 'Rp 9.000',
          '7 Hari Anlim': 'Rp 17.000',
          '1 Bulan': 'Rp 25.000'
        },
        'Sharing Plan Ultimate': {
          '1 Hari Anlim': 'Rp 6.000',
          '3 Hari Anlim': 'Rp 11.000',
          '7 Hari Anlim': 'Rp 19.000',
          '1 Bulan': 'Rp 28.000'
        },
        'Private Plan Std': {
          '1 Hari': 'Rp 9.000',
          '3 Hari': 'Rp 14.000',
          '7 Hari': 'Rp 25.000',
          '1 Bulan': 'Rp 100.000'
        },
        'Private Plan Ultimate': {
          '1 Bulan': 'Rp 125.000'
        }
      }
    }
  ]);

  const state = Object.create(null);
  PRODUCTS.forEach((product) => {
    const firstType = Object.keys(product.prices)[0];
    const firstDuration = Object.keys(product.prices[firstType])[0];
    state[product.id] = { type: firstType, duration: firstDuration };
  });

  let activeCategory = 'all';
  const grid = document.getElementById('product-grid');

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function buildWaUrl(product, type, duration, price) {
    const text = [
      '✧  ˖ ࣪ .  ᨦ  formᥙᥣιr ρᥱmbᥱᥣιᥲᥒ  ദ  . ࣪ ˖  ʚĭɞ',
      '',
      '──────ིྀ꒰˖♡۫˖꒱ིྀ──────',
      '',
      `    ࣪𓇼˙˖° aplikasi : ${product.name}`,
      '    ࣪𓇼˙˖° nomor hp : ',
      '    ࣪𓇼˙˖° email : (jika diperlukan)',
      `    ࣪𓇼˙˖° durasi : ${duration}`,
      `    ࣪𓇼˙˖° type : ${type}`,
      `    ࣪𓇼˙˖° estimasi harga : ${price}`,
      '    ࣪𓇼˙˖° lokasi login : ',
      '    ࣪𓇼˙˖° merk device : ',
      '',
      '──────ིྀ꒰˖♡۫˖꒱ིྀ──────',
      '',
      '',
      '꒰  🖇️.   thᥱ fιrst stᥱρ 🔥⊹  that must be done 🍵﹟  is to fill out the form ៸៸🍓 so thᥲt ᥲᥱrιs ᥴᥲᥒ ᥴoᥒtιᥒᥙᥱ thᥱ sᥱrvιᥴᥱ  ៹  🔮𓂃 ⩇ . ⩇⩇'
    ].join('\n');
    return `${WA_BASE_URL}?text=${encodeURIComponent(text)}`;
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    if (text !== undefined) {
      el.textContent = text;
    }
    return el;
  }

  function createIcon(iconName, className) {
    const icon = createEl('span', className, iconName);
    icon.setAttribute('aria-hidden', 'true');
    return icon;
  }

  function createPillGroup(labelText, items, selectedValue, productId, actionName, getButtonClass) {
    const wrapper = createEl('div', 'flex flex-col gap-gutter-xs');
    wrapper.appendChild(createEl('span', 'font-label text-label-sm text-moss-muted', labelText));

    const list = createEl('div', 'flex flex-wrap gap-1.5');
    items.forEach((item) => {
      const isSelected = item === selectedValue;
      const btn = createEl('button', getButtonClass(isSelected), item);
      btn.type = 'button';
      btn.dataset.action = actionName;
      btn.dataset.id = productId;
      btn.dataset.val = item;
      list.appendChild(btn);
    });

    wrapper.appendChild(list);
    return wrapper;
  }

  function createProductCard(product) {
    const sel = state[product.id];
    const types = Object.keys(product.prices);
    const durationsMap = hasOwn(product.prices, sel.type) ? product.prices[sel.type] : {};
    const validDurations = Object.keys(durationsMap);
    const currentPrice = hasOwn(durationsMap, sel.duration) ? durationsMap[sel.duration] : '';

    const article = createEl(
      'article',
      'h-full bg-warm-cream rounded-xl p-gutter-lg border border-blush-pink shadow-sm flex flex-col justify-between gap-gutter-md'
    );
    article.dataset.componentId = 'card-action';
    article.dataset.componentType = 'card';
    article.dataset.componentVariant = 'action';

    const body = createEl('div', 'flex flex-col gap-gutter-md');

    const header = createEl('header', 'flex items-start justify-between gap-gutter-sm');
    const titleGroup = createEl('div', 'flex items-center gap-gutter-sm min-w-0');

    const iconBox = createEl(
      'div',
      'w-12 h-12 rounded-md bg-blush-pink-soft flex items-center justify-center text-rose-pink-text shrink-0'
    );
    iconBox.appendChild(createIcon(product.icon, 'material-symbols-outlined text-headline-md'));

    const meta = createEl('div', 'min-w-0');
    const title = createEl('h3', 'font-title text-title-lg text-deep-moss', product.name);
    title.dataset.designTextToken = 'title-lg';
    const catLabel = createEl('p', 'font-label text-label-sm text-moss-muted', product.categoryLabel);
    catLabel.dataset.designTextToken = 'label-sm';
    meta.append(title, catLabel);

    titleGroup.append(iconBox, meta);

    const badge = createEl(
      'span',
      'px-2.5 py-1 rounded-full bg-olive-soft text-deep-moss font-label text-label-sm shrink-0',
      product.badge
    );
    header.append(titleGroup, badge);

    const summary = createEl(
      'p',
      'font-body text-body-md text-moss-muted text-balance',
      product.summary
    );
    summary.dataset.designTextToken = 'body-md';

    const typeGroup = createPillGroup(
      'Tipe Akun:',
      types,
      sel.type,
      product.id,
      'type',
      (isSelected) =>
        `px-3 py-1 rounded-full font-label text-label-sm transition-colors duration-state-change ${
          isSelected
            ? 'bg-deep-moss text-warm-cream'
            : 'bg-warm-cream-dim text-deep-moss hover:bg-blush-pink-soft'
        }`
    );

    const durationGroup = createPillGroup(
      'Durasi:',
      validDurations,
      sel.duration,
      product.id,
      'duration',
      (isSelected) =>
        `px-2.5 py-1 rounded-full font-label text-label-sm border transition-colors duration-state-change ${
          isSelected
            ? 'bg-blush-pink border-rose-pink text-deep-moss'
            : 'bg-warm-cream border-blush-border text-moss-muted hover:border-rose-pink'
        }`
    );

    body.append(header, summary, typeGroup, durationGroup);

    const footer = createEl(
      'footer',
      'flex flex-col gap-gutter-sm pt-gutter-sm border-t border-blush-pink-soft'
    );

    const priceRow = createEl('div', 'flex items-baseline justify-between gap-gutter-sm');
    const priceWrap = createEl('div', 'flex items-baseline gap-1.5');
    priceWrap.appendChild(
      createEl(
        'span',
        'px-2 py-0.5 rounded-full bg-blush-pink-soft text-rose-pink-text font-label text-label-sm',
        'Harga'
      )
    );
    const priceValue = createEl(
      'span',
      'font-headline text-headline-md text-rose-pink-text tabular-nums',
      currentPrice
    );
    priceValue.dataset.designTextToken = 'headline-md';
    priceWrap.appendChild(priceValue);

    const modalBtn = createEl(
      'button',
      'font-label text-label-sm text-rose-pink-text underline hover:text-deep-moss transition-colors duration-state-change',
      'Lihat Semua Varian'
    );
    modalBtn.type = 'button';
    modalBtn.dataset.action = 'modal';
    modalBtn.dataset.id = product.id;

    priceRow.append(priceWrap, modalBtn);

    const waLink = createEl(
      'a',
      'w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-rose-pink text-rose-ink font-label text-label-lg hover:bg-blush-pink transition-colors duration-state-change ease-state-change'
    );
    waLink.href = buildWaUrl(product, sel.type, sel.duration, currentPrice);
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.appendChild(createIcon('chat', 'material-symbols-outlined text-title-md'));
    const waLabel = createEl('span', '', 'Order via WA');
    waLabel.dataset.designTextToken = 'label-lg';
    waLink.appendChild(waLabel);

    footer.append(priceRow, waLink);
    article.append(body, footer);
    return article;
  }

  function renderProducts() {
    if (!grid) return;

    const filtered = activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

    const fragment = document.createDocumentFragment();
    filtered.forEach((product) => {
      fragment.appendChild(createProductCard(product));
    });
    grid.replaceChildren(fragment);
  }

  // Category Tabs
  document.querySelectorAll('.category-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeCategory = tab.dataset.category || 'all';
      document.querySelectorAll('.category-tab').forEach((t) => {
        const active = t === tab;
        t.setAttribute('aria-selected', String(active));
        t.className = active
          ? 'category-tab px-gutter-md py-2 rounded-full bg-rose-pink text-rose-ink font-label text-label-lg transition-colors duration-state-change'
          : 'category-tab px-gutter-md py-2 rounded-full bg-transparent text-deep-moss hover:bg-blush-pink-soft font-label text-label-lg transition-colors duration-state-change';
      });
      renderProducts();
    });
  });

  // Product Card Interactions & Modal
  const modal = document.getElementById('variant-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalWaLink = document.getElementById('modal-wa-link');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  function openVariantModal(product) {
    if (!modal || !modalTitle || !modalBody || !modalWaLink) return;

    modalTitle.textContent = `${product.name} — Semua Varian`;

    const fragment = document.createDocumentFragment();
    Object.entries(product.prices).forEach(([typeName, durationsMap]) => {
      const groupBox = createEl(
        'div',
        'flex flex-col gap-1.5 p-gutter-sm rounded-md bg-warm-cream-dim border border-blush-pink-soft'
      );

      const groupHeader = createEl(
        'div',
        'flex items-center gap-1.5 font-title text-title-md text-deep-moss'
      );
      groupHeader.appendChild(
        createIcon('check_circle', 'material-symbols-outlined text-olive-green text-title-md')
      );
      groupHeader.appendChild(createEl('span', '', typeName));

      const itemsGrid = createEl('div', 'grid grid-cols-1 sm:grid-cols-2 gap-1.5');
      Object.entries(durationsMap).forEach(([dur, price]) => {
        const itemRow = createEl(
          'div',
          'flex items-center justify-between gap-gutter-sm px-gutter-sm py-1.5 rounded-md bg-warm-cream border border-blush-pink-soft'
        );
        itemRow.appendChild(createEl('span', 'font-body text-body-md text-deep-moss', dur));
        itemRow.appendChild(
          createEl('span', 'font-label text-label-lg text-rose-pink-text tabular-nums', price)
        );
        itemsGrid.appendChild(itemRow);
      });

      groupBox.append(groupHeader, itemsGrid);
      fragment.appendChild(groupBox);
    });

    modalBody.replaceChildren(fragment);

    const sel = state[product.id];
    const price = product.prices[sel.type][sel.duration];
    modalWaLink.href = buildWaUrl(product, sel.type, sel.duration, price);
    modalWaLink.target = '_blank';
    modalWaLink.rel = 'noopener noreferrer';
    modal.classList.remove('hidden');
  }

  function closeVariantModal() {
    if (modal) {
      modal.classList.add('hidden');
    }
  }

  if (grid) {
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;

      const { action, id, val } = btn.dataset;
      const product = PRODUCTS.find((item) => item.id === id);
      if (!product || !hasOwn(state, id)) return;

      if (action === 'type' && val && hasOwn(product.prices, val)) {
        state[id].type = val;
        state[id].duration = Object.keys(product.prices[val])[0];
        renderProducts();
      } else if (
        action === 'duration' &&
        val &&
        hasOwn(product.prices[state[id].type], val)
      ) {
        state[id].duration = val;
        renderProducts();
      } else if (action === 'modal') {
        openVariantModal(product);
      }
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeVariantModal);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeVariantModal();
      }
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeVariantModal();
    }
  });

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!isHidden));
    });
  }

  renderProducts();
})();
