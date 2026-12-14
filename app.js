(function () {
  'use strict';

  const WA_BASE_URL = 'https://wa.me/6285643894036';
  const SVG_NS = 'http://www.w3.org/2000/svg';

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

  // Inline SVG paths replace the external Material Symbols font to save bandwidth and eliminate FOIT.
  const ICON_PATHS = {
    design: [
      'M12 3a9 9 0 0 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4c2.5 0 4.6-2 4.6-4.5C22 6.4 17.5 3 12 3z',
      'M7.5 11.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
      'M10.5 7.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
      'M15.5 7.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2z'
    ],
    videoEdit: [
      'M3 7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
      'M16 10l5-3v10l-5-3z'
    ],
    cinema: [
      'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
      'M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4'
    ],
    screen: [
      'M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
      'M8 20h8M12 17v3'
    ],
    stream: [
      'M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z',
      'M10 8.5l6 3.5-6 3.5z'
    ],
    chat: [
      'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z'
    ]
  };

  const PRODUCT_ICON_KIND = {
    palette: 'design',
    brush: 'design',
    videocam: 'videoEdit',
    movie: 'cinema',
    theaters: 'cinema',
    tv: 'screen',
    live_tv: 'screen',
    ondemand_video: 'screen',
    play_circle: 'stream',
    smart_display: 'stream',
    video_library: 'stream',
    subscriptions: 'stream',
    chat: 'chat'
  };

  const state = Object.create(null);
  PRODUCTS.forEach((product) => {
    const firstType = Object.keys(product.prices)[0];
    const firstDuration = Object.keys(product.prices[firstType])[0];
    state[product.id] = { type: firstType, duration: firstDuration };
  });

  let activeCategory = 'all';
  const grid = document.getElementById('product-grid');
  const catalogStatus = document.getElementById('catalog-status');
  const tabs = Array.from(document.querySelectorAll('.category-tab'));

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

  function createSvgIcon(iconName) {
    const kind = PRODUCT_ICON_KIND[iconName] || 'stream';
    const paths = ICON_PATHS[kind];
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    paths.forEach((d) => {
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', d);
      svg.appendChild(path);
    });
    return svg;
  }

  function getSelectionDetails(product) {
    const sel = state[product.id];
    const durationsMap = hasOwn(product.prices, sel.type) ? product.prices[sel.type] : {};
    const validDurations = Object.keys(durationsMap);
    const currentPrice = hasOwn(durationsMap, sel.duration) ? durationsMap[sel.duration] : '';
    return { sel, validDurations, currentPrice };
  }

  function buildOptionButtons(items, selectedValue, productId, actionName, modifierClass) {
    return items.map((item) => {
      const isSelected = item === selectedValue;
      const btn = createEl('button', `option-btn ${modifierClass}`, item);
      btn.type = 'button';
      btn.dataset.action = actionName;
      btn.dataset.id = productId;
      btn.dataset.val = item;
      btn.setAttribute('aria-pressed', String(isSelected));
      return btn;
    });
  }

  function createOptionGroup(labelText, items, selectedValue, productId, actionName, modifierClass, listRole) {
    const wrapper = createEl('div', 'option-group');
    const labelId = `${productId}-${actionName}-label`;
    const label = createEl('span', 'option-label', labelText);
    label.id = labelId;

    const list = createEl('div', 'option-list');
    list.setAttribute('role', 'group');
    list.setAttribute('aria-labelledby', labelId);
    if (listRole) {
      list.dataset.role = listRole;
    }

    list.append(...buildOptionButtons(items, selectedValue, productId, actionName, modifierClass));
    wrapper.append(label, list);
    return wrapper;
  }

  function createProductCard(product) {
    const { sel, validDurations, currentPrice } = getSelectionDetails(product);
    const types = Object.keys(product.prices);

    const article = createEl('article', 'product-card');
    article.dataset.productId = product.id;

    const top = createEl('div', 'product-card-top');
    const header = createEl('header', 'product-head');
    const identity = createEl('div', 'product-identity');

    const iconBox = createEl('div', 'product-icon');
    iconBox.appendChild(createSvgIcon(product.icon));

    const meta = createEl('div');
    meta.append(
      createEl('h3', 'product-name', product.name),
      createEl('p', 'product-category', product.categoryLabel)
    );
    identity.append(iconBox, meta);

    const badge = createEl('span', 'product-badge', product.badge);
    header.append(identity, badge);

    const summary = createEl('p', 'product-summary', product.summary);

    const typeGroup = createOptionGroup(
      'Tipe Akun',
      types,
      sel.type,
      product.id,
      'type',
      'option-btn--type',
      'type-list'
    );

    const durationGroup = createOptionGroup(
      'Durasi',
      validDurations,
      sel.duration,
      product.id,
      'duration',
      'option-btn--duration',
      'duration-list'
    );

    top.append(header, summary, typeGroup, durationGroup);

    const footer = createEl('footer', 'product-footer');
    const priceRow = createEl('div', 'price-row');
    const priceValue = createEl('span', 'price-value', currentPrice);
    priceValue.dataset.role = 'price-value';

    const modalBtn = createEl('button', 'variant-link-btn', 'Semua Varian');
    modalBtn.type = 'button';
    modalBtn.dataset.action = 'modal';
    modalBtn.dataset.id = product.id;
    modalBtn.setAttribute('aria-label', `Lihat semua varian ${product.name}`);

    priceRow.append(priceValue, modalBtn);

    const waLink = createEl('a', 'btn btn-primary btn-full');
    waLink.dataset.role = 'wa-link';
    waLink.href = buildWaUrl(product, sel.type, sel.duration, currentPrice);
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.setAttribute(
      'aria-label',
      `Order ${product.name} (${sel.type}, ${sel.duration}) via WhatsApp`
    );
    waLink.append(createSvgIcon('chat'), createEl('span', '', 'Order via WA'));

    footer.append(priceRow, waLink);
    article.append(top, footer);
    return article;
  }

  // Update only the changed card in place so keyboard focus stays on the activated button.
  function syncCardSelection(card, product, rebuildDurations) {
    const { sel, validDurations, currentPrice } = getSelectionDetails(product);

    card.querySelectorAll('button[data-action="type"]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.val === sel.type));
    });

    if (rebuildDurations) {
      const durationList = card.querySelector('[data-role="duration-list"]');
      if (durationList) {
        durationList.replaceChildren(
          ...buildOptionButtons(
            validDurations,
            sel.duration,
            product.id,
            'duration',
            'option-btn--duration'
          )
        );
      }
    } else {
      card.querySelectorAll('button[data-action="duration"]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.val === sel.duration));
      });
    }

    const priceEl = card.querySelector('[data-role="price-value"]');
    if (priceEl) {
      priceEl.textContent = currentPrice;
    }

    const waEl = card.querySelector('[data-role="wa-link"]');
    if (waEl) {
      waEl.href = buildWaUrl(product, sel.type, sel.duration, currentPrice);
      waEl.setAttribute(
        'aria-label',
        `Order ${product.name} (${sel.type}, ${sel.duration}) via WhatsApp`
      );
    }
  }

  function renderProducts() {
    if (!grid) return [];

    const filtered = activeCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);

    const fragment = document.createDocumentFragment();
    filtered.forEach((product) => {
      fragment.appendChild(createProductCard(product));
    });
    grid.replaceChildren(fragment);
    return filtered;
  }

  function activateTab(tab, shouldFocus) {
    if (!tab) return;
    activeCategory = tab.dataset.category || 'all';

    tabs.forEach((t) => {
      const active = t === tab;
      t.setAttribute('aria-selected', String(active));
      t.setAttribute('tabindex', active ? '0' : '-1');
      t.classList.toggle('is-active', active);
    });

    if (grid && tab.id) {
      grid.setAttribute('aria-labelledby', tab.id);
    }

    const filtered = renderProducts();
    if (catalogStatus) {
      catalogStatus.textContent = `Menampilkan ${filtered.length} aplikasi pada kategori ${tab.textContent.trim()}.`;
    }
    if (shouldFocus) {
      tab.focus();
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab, false));
    tab.addEventListener('keydown', (e) => {
      let nextIndex = -1;
      if (e.key === 'ArrowRight') {
        nextIndex = (index + 1) % tabs.length;
      } else if (e.key === 'ArrowLeft') {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (e.key === 'Home') {
        nextIndex = 0;
      } else if (e.key === 'End') {
        nextIndex = tabs.length - 1;
      }
      if (nextIndex !== -1) {
        e.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });

  // Hero quick-ledger links jump directly to the matching product card.
  document.querySelectorAll('[data-jump-product]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.dataset.jumpProduct;
      if (!id || !grid) return;

      if (activeCategory !== 'all') {
        const allTab = document.getElementById('tab-all');
        activateTab(allTab, false);
      }

      const card = grid.querySelector(`article[data-product-id="${id}"]`);
      if (!card) return;

      e.preventDefault();
      card.scrollIntoView({ behavior: 'auto', block: 'center' });
      const firstControl = card.querySelector('button[data-action="type"]');
      if (firstControl) {
        firstControl.focus({ preventScroll: true });
      }
    });
  });

  // Modal focus management
  const modal = document.getElementById('variant-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalBody = document.getElementById('modal-body');
  const modalWaLink = document.getElementById('modal-wa-link');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  let releaseFocusTrap = null;
  let lastModalTrigger = null;

  function trapModalFocus(container, onClose) {
    const focusable = Array.from(
      container.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      )
    );
    if (focusable.length === 0) return () => {};

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    function onKeydown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    container.addEventListener('keydown', onKeydown);
    first.focus();
    return () => container.removeEventListener('keydown', onKeydown);
  }

  function closeVariantModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');

    if (releaseFocusTrap) {
      releaseFocusTrap();
      releaseFocusTrap = null;
    }
    if (lastModalTrigger && lastModalTrigger.isConnected) {
      lastModalTrigger.focus();
    }
    lastModalTrigger = null;
  }

  function openVariantModal(product, triggerEl) {
    if (!modal || !modalTitle || !modalBody || !modalWaLink) return;

    lastModalTrigger = triggerEl || document.activeElement;
    modalTitle.textContent = `${product.name}: Semua Varian`;
    if (modalSubtitle) {
      modalSubtitle.textContent = `${product.categoryLabel} · ${product.badge}`;
    }

    const fragment = document.createDocumentFragment();
    Object.entries(product.prices).forEach(([typeName, durationsMap]) => {
      const groupBox = createEl('div', 'modal-group');
      groupBox.appendChild(createEl('div', 'modal-group-title', typeName));

      const itemsGrid = createEl('div', 'modal-items');
      Object.entries(durationsMap).forEach(([dur, price]) => {
        const itemRow = createEl('div', 'modal-item');
        itemRow.append(
          createEl('span', 'modal-item-dur', dur),
          createEl('span', 'modal-item-price', price)
        );
        itemsGrid.appendChild(itemRow);
      });

      groupBox.appendChild(itemsGrid);
      fragment.appendChild(groupBox);
    });

    modalBody.replaceChildren(fragment);

    const { sel, currentPrice } = getSelectionDetails(product);
    modalWaLink.href = buildWaUrl(product, sel.type, sel.duration, currentPrice);
    modalWaLink.setAttribute(
      'aria-label',
      `Order ${product.name} (${sel.type}, ${sel.duration}) via WhatsApp`
    );

    modal.hidden = false;
    document.body.classList.add('modal-open');

    if (releaseFocusTrap) {
      releaseFocusTrap();
    }
    releaseFocusTrap = trapModalFocus(modal, closeVariantModal);
  }

  if (grid) {
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;

      const { action, id, val } = btn.dataset;
      const product = PRODUCTS.find((item) => item.id === id);
      if (!product || !hasOwn(state, id)) return;

      const card = btn.closest('article[data-product-id]');
      if (!card) return;

      if (action === 'type' && val && hasOwn(product.prices, val)) {
        state[id].type = val;
        state[id].duration = Object.keys(product.prices[val])[0];
        syncCardSelection(card, product, true);
      } else if (
        action === 'duration' &&
        val &&
        hasOwn(product.prices[state[id].type], val)
      ) {
        state[id].duration = val;
        syncCardSelection(card, product, false);
      } else if (action === 'modal') {
        openVariantModal(product, btn);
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

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  function setMobileMenuOpen(open) {
    if (!menuBtn || !mobileMenu) return;
    mobileMenu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      setMobileMenuOpen(mobileMenu.hidden);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) {
        setMobileMenuOpen(false);
        menuBtn.focus();
      }
    });
  }

  function initHeroRotatingPhrase() {
    const phraseEl = document.getElementById('hero-rotating-phrase');
    if (!phraseEl) return;

    const phrases = [
      'mulai Rp 2.000.',
      'harian hingga tahunan.',
      'bergaransi penuh.'
    ];
    let index = 0;

    setInterval(() => {
      index = (index + 1) % phrases.length;
      phraseEl.textContent = phrases[index];
    }, 2800);
  }

  function initSpotlight() {
    const tabsWrap = document.getElementById('spotlight-tabs');
    const badgeEl = document.getElementById('spotlight-badge');
    const titleEl = document.getElementById('spotlight-title');
    const summaryEl = document.getElementById('spotlight-summary');
    const defaultLabelEl = document.getElementById('spotlight-default-label');
    const priceEl = document.getElementById('spotlight-price');
    const waEl = document.getElementById('spotlight-wa-link');
    if (!tabsWrap || !titleEl || !priceEl || !waEl) return;

    const spotlightIds = ['canva', 'netflix', 'viu', 'disney', 'capcut', 'hbo'];
    const spotlightProducts = spotlightIds
      .map((id) => PRODUCTS.find((item) => item.id === id))
      .filter(Boolean);
    if (spotlightProducts.length === 0) return;

    let activeId = spotlightProducts[0].id;

    function renderSpotlight() {
      const product = spotlightProducts.find((item) => item.id === activeId) || spotlightProducts[0];
      const firstType = Object.keys(product.prices)[0];
      const firstDuration = Object.keys(product.prices[firstType])[0];
      const firstPrice = product.prices[firstType][firstDuration];

      if (badgeEl) badgeEl.textContent = product.badge;
      titleEl.textContent = product.name;
      if (summaryEl) summaryEl.textContent = product.summary;
      if (defaultLabelEl) defaultLabelEl.textContent = `${firstType} · ${firstDuration}`;
      priceEl.textContent = firstPrice;

      waEl.href = buildWaUrl(product, firstType, firstDuration, firstPrice);
      waEl.setAttribute(
        'aria-label',
        `Order ${product.name} (${firstType}, ${firstDuration}) via WhatsApp`
      );

      const buttons = spotlightProducts.map((item) => {
        const isSelected = item.id === product.id;
        const btn = createEl(
          'button',
          `spotlight-tab${isSelected ? ' is-active' : ''}`,
          item.name
        );
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(isSelected));
        btn.addEventListener('click', () => {
          activeId = item.id;
          renderSpotlight();
        });
        return btn;
      });
      tabsWrap.replaceChildren(...buttons);
    }

    renderSpotlight();
  }

  renderProducts();
  initHeroRotatingPhrase();
  initSpotlight();
})();
