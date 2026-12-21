(() => {
  'use strict';

  const screens = Array.from(document.querySelectorAll('.screen'));
  const switcherButtons = Array.from(document.querySelectorAll('.switcher-btn'));
  const toastEl = document.getElementById('app-toast');

  const navigationHistory = ['screen-1'];
  let activeScreenId = 'screen-1';
  let toastTimer = null;

  /**
   * Show an ephemeral status message inside the phone viewport.
   * @param {string} message
   */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  /**
   * Switch the active visible screen and sync the top switcher bar.
   * @param {string} targetId
   * @param {boolean} [pushHistory=true]
   */
  function showScreen(targetId, pushHistory = true) {
    const target = document.getElementById(targetId);
    if (!target) return;

    screens.forEach((screen) => {
      screen.classList.toggle('is-active', screen.id === targetId);
    });

    switcherButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.target === targetId);
    });

    if (pushHistory && activeScreenId !== targetId) {
      navigationHistory.push(targetId);
    }
    activeScreenId = targetId;
    target.scrollTop = 0;
  }

  /**
   * Navigate back to the previous screen in history, defaulting to Home.
   */
  function goBack() {
    if (navigationHistory.length > 1) {
      navigationHistory.pop();
      const prevId = navigationHistory[navigationHistory.length - 1];
      showScreen(prevId, false);
    } else {
      showScreen('screen-4', false);
    }
  }

  // Top external switcher bar
  switcherButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      showScreen(btn.dataset.target);
    });
  });

  // Generic [data-nav] and [data-back] triggers
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      showScreen(el.dataset.nav);
    });
  });

  document.querySelectorAll('[data-back]').forEach((el) => {
    el.addEventListener('click', goBack);
  });

  // Screen 1: Splash tap to continue
  const splashBtn = document.getElementById('splash-continue');
  if (splashBtn) {
    splashBtn.addEventListener('click', () => showScreen('screen-2'));
  }

  // Screen 2 & 3: Social buttons
  document.querySelectorAll('[data-social]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const provider = btn.dataset.social;
      showToast(`Signed in with ${provider}`);
      showScreen('screen-4');
    });
  });

  // Screen 3: Password visibility toggle & Sign Up form
  const passwordInput = document.getElementById('signup-password');
  const togglePasswordBtn = document.getElementById('toggle-password-visibility');
  if (passwordInput && togglePasswordBtn) {
    togglePasswordBtn.addEventListener('click', () => {
      const isHidden = passwordInput.type === 'password';
      passwordInput.type = isHidden ? 'text' : 'password';
      togglePasswordBtn.setAttribute('aria-pressed', String(isHidden));
    });
  }

  const signupForm = document.getElementById('signup-form');
  const greetingEl = document.getElementById('s4-user-greeting');
  if (signupForm) {
    signupForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const nameVal = document.getElementById('signup-name')?.value.trim() || '';
      const emailVal = document.getElementById('signup-email')?.value.trim() || '';
      const passVal = passwordInput?.value || '';

      if (!nameVal) {
        showToast('Please enter your full name.');
        return;
      }
      if (!emailVal || !emailVal.includes('@')) {
        showToast('Please enter a valid email address.');
        return;
      }
      if (passVal.length < 4) {
        showToast('Password must be at least 4 characters.');
        return;
      }

      const firstName = nameVal.split(/\s+/)[0];
      if (greetingEl && firstName) {
        greetingEl.textContent = `Hi, ${firstName}!`;
      }
      showToast('Account created successfully');
      showScreen('screen-4');
    });
  }

  // Screen 4: Home interactions
  const bellBtn = document.getElementById('s4-bell-btn');
  if (bellBtn) {
    bellBtn.addEventListener('click', () => {
      showToast('No new notifications');
    });
  }

  const langBtn = document.getElementById('s4-lang-btn');
  const langLabel = document.getElementById('s4-lang-label');
  if (langBtn && langLabel) {
    langBtn.addEventListener('click', () => {
      const next = langLabel.textContent === 'AR' ? 'EN' : 'AR';
      langLabel.textContent = next;
      showToast(`Language switched to ${next}`);
    });
  }

  const s4Pills = Array.from(document.querySelectorAll('[data-s4-pill]'));
  s4Pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const wasActive = pill.classList.contains('is-active');
      s4Pills.forEach((p) => p.classList.remove('is-active'));
      if (!wasActive) {
        pill.classList.add('is-active');
        showToast(`Category: ${pill.textContent.trim()}`);
      }
    });
  });

  document.querySelectorAll('[data-s4-cat]').forEach((card) => {
    card.addEventListener('click', () => {
      const label = card.querySelector('.s4-cat-label')?.textContent.trim() || 'Category';
      showToast(`Selected ${label}`);
    });
  });

  const s4SearchInput = document.getElementById('s4-search-input');
  const s4SearchBtn = document.getElementById('s4-search-btn');
  const s4DealsGrid = document.getElementById('s4-deals-grid');

  function filterHomeDeals() {
    const query = (s4SearchInput?.value || '').trim().toLowerCase();
    if (!s4DealsGrid) return;
    s4DealsGrid.querySelectorAll('.s4-deal-card').forEach((card) => {
      const title = (card.dataset.title || '').toLowerCase();
      card.hidden = Boolean(query) && !title.includes(query);
    });
  }

  if (s4SearchInput) {
    s4SearchInput.addEventListener('input', () => {
      filterHomeDeals();
      if (!s4SearchInput.value.trim() && backendConnected) {
        loadProductsFromRouter();
      }
    });
    s4SearchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        searchProductViaRouter(s4SearchInput.value);
      }
    });
  }
  if (s4SearchBtn) {
    s4SearchBtn.addEventListener('click', () => {
      filterHomeDeals();
      searchProductViaRouter(s4SearchInput?.value || '');
    });
  }

  if (s4DealsGrid) {
    s4DealsGrid.addEventListener('click', (event) => {
      const btn = event.target.closest('.s4-heart-btn');
      if (!btn) return;
      event.stopPropagation();
      const liked = btn.classList.toggle('is-liked');
      btn.setAttribute('aria-pressed', String(liked));
      showToast(liked ? 'Added to favourites' : 'Removed from favourites');
    });
  }

  // Screen 6: New Report form & file upload validation
  const reportFilesInput = document.getElementById('report-files');
  const uploadSelectedEl = document.getElementById('s6-upload-selected');
  const reportForm = document.getElementById('report-form');
  const MAX_FILE_BYTES = 10 * 1024 * 1024;
  const ALLOWED_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'pdf']);

  if (reportFilesInput && uploadSelectedEl) {
    reportFilesInput.addEventListener('change', () => {
      const files = Array.from(reportFilesInput.files || []);
      if (!files.length) {
        uploadSelectedEl.textContent = '';
        return;
      }

      const validNames = [];
      for (const file of files) {
        const ext = file.name.split('.').pop()?.toLowerCase() || '';
        if (!ALLOWED_EXTENSIONS.has(ext)) {
          showToast(`Unsupported file type: ${file.name}`);
          reportFilesInput.value = '';
          uploadSelectedEl.textContent = '';
          return;
        }
        if (file.size > MAX_FILE_BYTES) {
          showToast(`File exceeds 10MB limit: ${file.name}`);
          reportFilesInput.value = '';
          uploadSelectedEl.textContent = '';
          return;
        }
        validNames.push(file.name);
      }

      uploadSelectedEl.textContent = `${validNames.length} file(s): ${validNames.join(', ')}`;
    });
  }

  if (reportForm) {
    reportForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const productInput = document.getElementById('report-product');
      const productName = productInput?.value.trim() || '';
      if (!productName) {
        showToast('Please enter the product name.');
        productInput?.focus();
        return;
      }

      const ticketEl = document.getElementById('s9-ticket-id');
      if (ticketEl) {
        const randomCode = Math.floor(10000 + Math.random() * 90000);
        ticketEl.textContent = `Ticket ID:\u00A0#MD-${randomCode}`;
      }

      showToast(`Report submitted for "${productName}"`);
      reportForm.reset();
      if (uploadSelectedEl) uploadSelectedEl.textContent = '';
      showScreen('screen-9');
    });
  }

  // Screen 8: Categories & Search interactions
  const s8SearchInput = document.getElementById('s8-search-input');
  const s8SearchBtn = document.getElementById('s8-search-btn');

  function runCategoriesSearch() {
    const query = (s8SearchInput?.value || '').trim();
    if (query) {
      showToast(`Searching for "${query}"...`);
      if (s7SearchInput) {
        s7SearchInput.value = query;
        filterFavourites();
      }
      searchProductViaRouter(query);
      showScreen('screen-7');
    }
  }

  if (s8SearchBtn) {
    s8SearchBtn.addEventListener('click', runCategoriesSearch);
  }
  if (s8SearchInput) {
    s8SearchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        runCategoriesSearch();
      }
    });
  }

  document.querySelectorAll('.s8-cat-hit').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast(`Selected ${btn.dataset.catName}`);
    });
  });

  // Screen 7: My Favourite search, filter chips & card actions
  const s7SearchInput = document.getElementById('s7-search-input');
  const s7Chips = Array.from(document.querySelectorAll('.s7-chip'));
  const s7CardsList = document.getElementById('s7-cards-list');
  const s7EmptyState = document.getElementById('s7-empty-state');
  let activeFavCategory = 'all';

  function filterFavourites() {
    const query = (s7SearchInput?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    if (s7CardsList) {
      s7CardsList.querySelectorAll('.s7-card').forEach((card) => {
        const matchesCategory =
          activeFavCategory === 'all' || card.dataset.category === activeFavCategory;
        const matchesQuery =
          !query || (card.dataset.search || '').toLowerCase().includes(query);
        const shouldShow = matchesCategory && matchesQuery;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });
    }

    if (s7EmptyState) {
      s7EmptyState.hidden = visibleCount > 0;
    }
  }

  s7Chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFavCategory = chip.dataset.filter || 'all';
      s7Chips.forEach((c) => c.classList.toggle('is-active', c === chip));
      filterFavourites();
    });
  });

  if (s7SearchInput) {
    s7SearchInput.addEventListener('input', () => {
      filterFavourites();
      if (!s7SearchInput.value.trim() && backendConnected) {
        loadProductsFromRouter();
      }
    });
    s7SearchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        searchProductViaRouter(s7SearchInput.value);
      }
    });
  }

  if (s7CardsList) {
    s7CardsList.addEventListener('click', (event) => {
      const favBtn = event.target.closest('.s7-fav-btn');
      if (favBtn) {
        const liked = favBtn.classList.toggle('is-liked');
        favBtn.setAttribute('aria-pressed', String(liked));
        showToast(liked ? 'Saved to favourites' : 'Removed from favourites');
        return;
      }

      const buyBtn = event.target.closest('.s7-buy-btn');
      if (buyBtn) {
        showToast(`Buying ${buyBtn.dataset.product}`);
        return;
      }

      const addBtn = event.target.closest('.s7-add-btn');
      if (addBtn) {
        showToast(`Added ${addBtn.dataset.product} to cart`);
      }
    });
  }

  // ==================== Software/router.php Integration ====================
  const ROUTER_URL = 'Software/router.php';
  let backendConnected = false;
  let loadedProfileEmail = '';

  function isValidBackendResponse(text) {
    if (!text) return false;
    const lower = text.trim().toLowerCase();
    if (
      lower.startsWith('<?php') ||
      lower.startsWith('<!doctype') ||
      lower.startsWith('<html') ||
      lower.includes('fatal error') ||
      lower.includes('mysqli_') ||
      lower.includes('<br />')
    ) {
      return false;
    }
    return true;
  }

  function parseRouterProducts(rawText) {
    return rawText
      .split('--------------')
      .map((chunk) => chunk.trim())
      .filter(Boolean)
      .map((entry) => {
        const lastSpace = entry.lastIndexOf(' ');
        if (lastSpace === -1) {
          return { name: entry, price: '0' };
        }
        return {
          name: entry.slice(0, lastSpace).trim(),
          price: entry.slice(lastSpace + 1).trim(),
        };
      });
  }

  function pickSpriteClass(name) {
    const n = name.toLowerCase();
    if (n.includes('pear') || n.includes('fruit')) return 's7-sprite--pear';
    if (n.includes('oil')) return 's7-sprite--oil';
    if (n.includes('meat') || n.includes('beef') || n.includes('steak')) return 's7-sprite--meat';
    return 's7-sprite--rice';
  }

  function formatPrice(price) {
    const num = Number(price);
    return Number.isFinite(num) ? num.toFixed(2) : price;
  }

  function renderBackendDeals(products) {
    if (!s4DealsGrid || !products.length) return;
    s4DealsGrid.replaceChildren();

    products.forEach((item, index) => {
      const isEven = index % 2 === 0;
      const card = document.createElement('article');
      card.className = `s4-deal-card ${isEven ? 's4-deal-card--meat' : 's4-deal-card--eggs'}`;
      card.dataset.title = item.name.toLowerCase();

      const heartBtn = document.createElement('button');
      heartBtn.type = 'button';
      heartBtn.className = 's4-heart-btn';
      heartBtn.setAttribute('aria-label', 'Toggle favourite');
      heartBtn.setAttribute('aria-pressed', 'false');
      const heartImg = document.createElement('img');
      heartImg.src = 'assets/s4-heart.svg';
      heartImg.alt = '';
      heartImg.width = 24;
      heartImg.height = 24;
      heartBtn.appendChild(heartImg);

      const prodImg = document.createElement('img');
      const useMeat = item.name.toLowerCase().includes('meat') || item.name.toLowerCase().includes('beef') || isEven;
      prodImg.src = useMeat ? 'assets/s4-meat.svg' : 'assets/s4-eggs-card.svg';
      prodImg.alt = item.name;
      prodImg.className = useMeat ? 's4-deal-img-meat' : 's4-deal-img-eggs';
      prodImg.width = useMeat ? 41 : 38;
      prodImg.height = useMeat ? 41 : 38;

      const titleEl = document.createElement('h2');
      titleEl.className = 's4-deal-title';
      titleEl.textContent = item.name;

      const priceEl = document.createElement('p');
      priceEl.className = 's4-deal-price';
      priceEl.textContent = `${item.price} EGP`;

      card.append(heartBtn, prodImg, titleEl, priceEl);
      s4DealsGrid.appendChild(card);
    });
  }

  function renderBackendFavCards(products) {
    if (!s7CardsList || !products.length) return;
    const existingCards = s7CardsList.querySelectorAll('.s7-card');
    existingCards.forEach((el) => el.remove());

    products.forEach((item) => {
      const card = document.createElement('article');
      card.className = 's7-card';
      card.dataset.category = 'food';
      card.dataset.search = `${item.name} ${item.price}`.toLowerCase();

      const thumb = document.createElement('div');
      thumb.className = 's7-thumb';
      const thumbImg = document.createElement('img');
      thumbImg.src = 'assets/s7-products-sprite.png';
      thumbImg.alt = item.name;
      thumbImg.className = `s7-sprite ${pickSpriteClass(item.name)}`;
      thumb.appendChild(thumbImg);

      const body = document.createElement('div');
      body.className = 's7-card-body';

      const top = document.createElement('div');
      top.className = 's7-card-top';
      const title = document.createElement('h2');
      title.className = 's7-card-title';
      title.textContent = item.name;

      const favBtn = document.createElement('button');
      favBtn.type = 'button';
      favBtn.className = 's7-fav-btn is-liked';
      favBtn.setAttribute('aria-label', 'Toggle favourite');
      favBtn.setAttribute('aria-pressed', 'true');
      const favImg = document.createElement('img');
      favImg.src = 'assets/s7-heart.svg';
      favImg.alt = '';
      favImg.width = 18;
      favImg.height = 18;
      favBtn.appendChild(favImg);
      top.append(title, favBtn);

      const desc = document.createElement('p');
      desc.className = 's7-card-desc';
      desc.textContent = 'Available in store';

      const bottom = document.createElement('div');
      bottom.className = 's7-card-bottom';

      const buyBtn = document.createElement('button');
      buyBtn.type = 'button';
      buyBtn.className = 's7-buy-btn';
      buyBtn.dataset.product = item.name;
      buyBtn.textContent = 'Buy';

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 's7-add-btn';
      addBtn.dataset.product = item.name;
      addBtn.setAttribute('aria-label', `Add ${item.name}`);
      const plusImg = document.createElement('img');
      plusImg.src = 'assets/s7-plus.svg';
      plusImg.alt = '';
      plusImg.width = 14;
      plusImg.height = 14;
      addBtn.appendChild(plusImg);

      const prices = document.createElement('div');
      prices.className = 's7-prices';
      const priceNow = document.createElement('span');
      priceNow.className = 's7-price-now';
      priceNow.textContent = `EGP ${formatPrice(item.price)}`;
      prices.appendChild(priceNow);

      bottom.append(buyBtn, addBtn, prices);
      body.append(top, desc, bottom);
      card.append(thumb, body);

      if (s7EmptyState) {
        s7CardsList.insertBefore(card, s7EmptyState);
      } else {
        s7CardsList.appendChild(card);
      }
    });

    filterFavourites();
  }

  async function loadProductsFromRouter() {
    if (window.location.protocol === 'file:') return;
    try {
      const response = await fetch(`${ROUTER_URL}?product=all`);
      if (!response.ok) return;
      const text = await response.text();
      if (!isValidBackendResponse(text)) return;

      backendConnected = true;
      const products = parseRouterProducts(text);
      if (products.length) {
        renderBackendDeals(products);
        renderBackendFavCards(products);
      }
    } catch {
      // Keep static Figma items when PHP backend is unreachable
    }
  }

  async function searchProductViaRouter(query) {
    const trimmed = (query || '').trim();
    if (!trimmed || window.location.protocol === 'file:' || !backendConnected) return;
    try {
      const response = await fetch(`${ROUTER_URL}?product=${encodeURIComponent(trimmed)}`);
      if (!response.ok) return;
      const text = await response.text();
      if (!isValidBackendResponse(text)) return;

      const products = parseRouterProducts(text);
      if (products.length) {
        renderBackendDeals(products);
        renderBackendFavCards(products);
        showToast(`Found "${products[0].name}" (${products[0].price} EGP)`);
      }
    } catch {
      // Fallback to client-side filtering already applied
    }
  }

  async function loadProfileFromRouter(userId = 1) {
    if (window.location.protocol === 'file:') return;
    try {
      const response = await fetch(`${ROUTER_URL}?profile=${encodeURIComponent(userId)}`);
      if (!response.ok) return;
      const email = (await response.text()).trim();
      if (isValidBackendResponse(email) && email.includes('@')) {
        loadedProfileEmail = email;
        if (greetingEl) {
          greetingEl.title = `Profile: ${email}`;
        }
      }
    } catch {
      // Ignore if backend or user record is unavailable
    }
  }

  if (greetingEl) {
    greetingEl.addEventListener('click', () => {
      if (loadedProfileEmail) {
        showToast(`Profile email: ${loadedProfileEmail}`);
      }
    });
  }

  loadProductsFromRouter();
  loadProfileFromRouter(1);
})();
