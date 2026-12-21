'use strict';

/* ============ البيانات الاحتياطية (تشتغل حتى لو الباك إند مش متاح) ============ */
const CATEGORIES = [
  { id: 'dairy',   name: 'ألبان وبيض',    icon: '🥛' },
  { id: 'bakery',  name: 'مخبوزات',       icon: '🍞' },
  { id: 'meat',    name: 'لحوم ودواجن',   icon: '🥩' },
  { id: 'produce', name: 'خضار وفاكهة',   icon: '🥦' },
  { id: 'drinks',  name: 'مشروبات',       icon: '🧃' },
  { id: 'cleaning',name: 'منظفات وعناية', icon: '🧴' },
];

const FALLBACK_PRODUCTS = [
  { id: 101, name: 'لبن بلدي كامل الدسم', price: 42, oldPrice: 50, category: 'dairy', unit: '1 لتر', emoji: '🥛', rating: 4.8 },
  { id: 102, name: 'بيض أحمر', price: 75, oldPrice: 90, category: 'dairy', unit: '30 بيضة', emoji: '🥚', rating: 4.9 },
  { id: 103, name: 'جبنة قريش', price: 68, oldPrice: 0, category: 'dairy', unit: '500 جم', emoji: '🧀', rating: 4.7 },
  { id: 104, name: 'زبادي بلدي', price: 14, oldPrice: 17, category: 'dairy', unit: '170 جم', emoji: '🍶', rating: 4.6 },
  { id: 105, name: 'عيش بلدي', price: 25, oldPrice: 30, category: 'bakery', unit: '10 أرغفة', emoji: '🍞', rating: 4.8 },
  { id: 106, name: 'كرواسون بالزبدة', price: 38, oldPrice: 45, category: 'bakery', unit: '4 قطع', emoji: '🥐', rating: 4.5 },
  { id: 107, name: 'بقسماط سمسم', price: 32, oldPrice: 0, category: 'bakery', unit: '400 جم', emoji: '🥖', rating: 4.4 },
  { id: 108, name: 'لحم بقري بلدي', price: 420, oldPrice: 480, category: 'meat', unit: '1 كجم', emoji: '🥩', rating: 4.9 },
  { id: 109, name: 'صدور دجاج طازجة', price: 185, oldPrice: 210, category: 'meat', unit: '1 كجم', emoji: '🍗', rating: 4.7 },
  { id: 110, name: 'كفتة جاهزة للشوي', price: 260, oldPrice: 0, category: 'meat', unit: '800 جم', emoji: '🍢', rating: 4.6 },
  { id: 111, name: 'طماطم بلدي', price: 28, oldPrice: 35, category: 'produce', unit: '1 كجم', emoji: '🍅', rating: 4.5 },
  { id: 112, name: 'بطاطس تحمير', price: 24, oldPrice: 0, category: 'produce', unit: '1 كجم', emoji: '🥔', rating: 4.6 },
  { id: 113, name: 'برتقال بصرة', price: 36, oldPrice: 44, category: 'produce', unit: '1 كجم', emoji: '🍊', rating: 4.8 },
  { id: 114, name: 'موز بلدي', price: 48, oldPrice: 55, category: 'produce', unit: '1 كجم', emoji: '🍌', rating: 4.7 },
  { id: 115, name: 'عصير برتقال طبيعي', price: 55, oldPrice: 65, category: 'drinks', unit: '1 لتر', emoji: '🧃', rating: 4.6 },
  { id: 116, name: 'مياه معدنية', price: 60, oldPrice: 0, category: 'drinks', unit: '12 × 600 مل', emoji: '💧', rating: 4.8 },
  { id: 117, name: 'قهوة عربي مطحونة', price: 145, oldPrice: 170, category: 'drinks', unit: '250 جم', emoji: '☕', rating: 4.9 },
  { id: 118, name: 'مسحوق غسيل', price: 215, oldPrice: 260, category: 'cleaning', unit: '3 كجم', emoji: '🧺', rating: 4.7 },
  { id: 119, name: 'صابون سائل للأطباق', price: 58, oldPrice: 70, category: 'cleaning', unit: '1 لتر', emoji: '🧴', rating: 4.5 },
  { id: 120, name: 'مناديل ورقية', price: 85, oldPrice: 0, category: 'cleaning', unit: '10 علب', emoji: '🧻', rating: 4.6 },
  { id: 121, name: 'مكرونة قلم', price: 34, oldPrice: 40, category: 'bakery', unit: '500 جم', emoji: '🍝', rating: 4.7 },
  { id: 122, name: 'دقيق أبيض فاخر', price: 46, oldPrice: 0, category: 'bakery', unit: '1 كجم', emoji: '🌾', rating: 4.6 },
  { id: 123, name: 'سمن بلدي', price: 310, oldPrice: 350, category: 'dairy', unit: '900 جم', emoji: '🧈', rating: 4.9 },
  { id: 124, name: 'أرز مصري فاخر', price: 124, oldPrice: 149, category: 'produce', unit: '5 كجم', emoji: '🍚', rating: 4.8 },
];

const CATEGORY_NAME = Object.fromEntries(CATEGORIES.map(c => [c.id, c.name]));

/* ============ الحالة ============ */
let products = [...FALLBACK_PRODUCTS];
let activeCategory = 'all';
let searchTerm = '';
let showFavouritesOnly = false;
let cart = loadJSON('madmoon_cart', {});       // {productId: qty}
let favourites = loadJSON('madmoon_favs', []); // [productId]
let currentUser = loadJSON('madmoon_user', null);

const $ = sel => document.querySelector(sel);
const money = n => `${Number(n).toLocaleString('ar-EG', { maximumFractionDigits: 2 })} ج.م`;
const byId = id => products.find(p => String(p.id) === String(id));

function loadJSON(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; }
  catch { return fallback; }
}
function saveJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

let toastTimer;
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
}

/* ============ تحميل المنتجات من الباك إند ============ */
async function loadProducts() {
  try {
    const res = await fetch('Software/router.php?product=all', { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('backend');
    const data = await res.json();
    const list = Array.isArray(data) ? data : data.products;
    if (Array.isArray(list) && list.length >= 6) {
      products = list.map(p => ({
        id: p.id,
        name: p.name,
        price: Number(p.price) || 0,
        oldPrice: Number(p.old_price ?? p.oldPrice) || 0,
        category: CATEGORY_NAME[p.category] ? p.category : 'produce',
        unit: p.unit || '',
        emoji: p.emoji || '🛒',
        rating: Number(p.rating) || 4.7,
      }));
    }
  } catch {
    /* الباك إند مش متاح: نكمل بالمنتجات الاحتياطية */
  }
  renderAll();
}

/* ============ العرض ============ */
function productCard(p) {
  const discount = p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  const isFav = favourites.includes(p.id) || favourites.includes(String(p.id));
  return `
  <article class="product-card">
    <div class="product-visual">
      <span aria-hidden="true">${p.emoji}</span>
      <span class="trust-badge">✓ مضمون</span>
      ${discount ? `<span class="discount-badge">خصم ${discount}%</span>` : ''}
      <button class="fav-toggle" type="button" data-fav="${p.id}" aria-label="المفضلة">${isFav ? '❤️' : '🤍'}</button>
    </div>
    <div class="product-body">
      <span class="product-cat">${CATEGORY_NAME[p.category] || ''}</span>
      <h3 class="product-name">${escapeHTML(p.name)}</h3>
      <span class="product-unit">${escapeHTML(p.unit || '')}</span>
      <span class="product-rating">★ ${p.rating} <span style="color:var(--muted)">• جودة مضمونة</span></span>
      <div class="price-row">
        <span class="price">${money(p.price)}</span>
        ${p.oldPrice > p.price ? `<span class="old-price">${money(p.oldPrice)}</span>` : ''}
      </div>
      <button class="add-btn" type="button" data-add="${p.id}">🛒 أضف للسلة</button>
    </div>
  </article>`;
}

function escapeHTML(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderCategories() {
  $('#categories-grid').innerHTML = CATEGORIES.map(c => `
    <button type="button" class="category-card ${activeCategory === c.id ? 'is-active' : ''}" data-category="${c.id}">
      <span aria-hidden="true">${c.icon}</span>${c.name}
    </button>`).join('');
}

function renderChips() {
  const chips = [{ id: 'all', name: 'الكل' }, ...CATEGORIES];
  $('#filter-chips').innerHTML = chips.map(c => `
    <button type="button" class="chip ${activeCategory === c.id && !showFavouritesOnly ? 'is-active' : ''}" data-chip="${c.id}">${c.name}</button>`).join('')
    + `<button type="button" class="chip ${showFavouritesOnly ? 'is-active' : ''}" data-chip="favs">❤️ المفضلة</button>`;
}

function filteredProducts() {
  return products.filter(p => {
    if (showFavouritesOnly && !favourites.some(f => String(f) === String(p.id))) return false;
    if (!showFavouritesOnly && activeCategory !== 'all' && p.category !== activeCategory) return false;
    if (searchTerm && !`${p.name} ${CATEGORY_NAME[p.category] || ''}`.includes(searchTerm)) return false;
    return true;
  });
}

function renderProducts() {
  const list = filteredProducts();
  $('#products-grid').innerHTML = list.map(productCard).join('');
  $('#empty-msg').hidden = list.length > 0;
  $('#shop-subtitle').textContent = showFavouritesOnly
    ? 'منتجاتك المفضلة المحفوظة'
    : 'منتجات بشارة ثقة «مضمون» وسعر واضح من غير مفاجآت';
}

function renderDeals() {
  const deals = products
    .filter(p => p.oldPrice > p.price)
    .sort((a, b) => (1 - b.price / b.oldPrice) - (1 - a.price / a.oldPrice))
    .slice(0, 8);
  $('#deals-row').innerHTML = deals.map(productCard).join('');
}

function renderCounts() {
  const cartCount = Object.values(cart).reduce((s, q) => s + q, 0);
  $('#cart-count').textContent = cartCount;
  $('#fav-count').textContent = favourites.length;
}

function renderCart() {
  const entries = Object.entries(cart).filter(([, q]) => q > 0);
  const box = $('#cart-items');
  if (!entries.length) {
    box.innerHTML = '<p class="muted" style="text-align:center;padding:30px 0">🛒<br />سلتك فاضية لسه.<br />ضيف منتجات من عروض اليوم.</p>';
  } else {
    box.innerHTML = entries.map(([id, qty]) => {
      const p = byId(id);
      if (!p) return '';
      return `
      <div class="cart-item">
        <span class="thumb" aria-hidden="true">${p.emoji}</span>
        <div class="cart-item-info">
          <strong>${escapeHTML(p.name)}</strong>
          <span>${money(p.price)} × ${qty} = ${money(p.price * qty)}</span>
        </div>
        <div class="qty-controls">
          <button type="button" data-qty="${p.id}|1" aria-label="زيادة">+</button>
          <strong>${qty}</strong>
          <button type="button" data-qty="${p.id}|-1" aria-label="تقليل">−</button>
        </div>
        <button class="remove-btn" type="button" data-remove="${p.id}" aria-label="حذف">🗑️</button>
      </div>`;
    }).join('');
  }
  const subtotal = entries.reduce((s, [id, q]) => s + (byId(id)?.price || 0) * q, 0);
  const delivery = subtotal === 0 ? 0 : (subtotal >= 300 ? 0 : 25);
  $('#cart-subtotal').textContent = money(subtotal);
  $('#cart-delivery').textContent = delivery === 0 && subtotal > 0 ? 'مجاني 🎉' : money(delivery);
  $('#cart-total').textContent = money(subtotal + delivery);
  renderCounts();
}

function renderAccount() {
  $('#account-label').textContent = currentUser ? currentUser.name.split(' ')[0] : 'تسجيل الدخول';
}

function renderAll() {
  renderCategories();
  renderChips();
  renderDeals();
  renderProducts();
  renderCart();
  renderAccount();
}

/* ============ السلة والمفضلة ============ */
function addToCart(id, qty = 1, silent = false) {
  cart[id] = (cart[id] || 0) + qty;
  if (cart[id] <= 0) delete cart[id];
  saveJSON('madmoon_cart', cart);
  renderCart();
  if (!silent) toast(`✅ اتضافت «${byId(id)?.name || 'المنتج'}» للسلة`);
}

function toggleFavourite(id) {
  const idx = favourites.findIndex(f => String(f) === String(id));
  if (idx >= 0) { favourites.splice(idx, 1); toast('اتشالت من المفضلة'); }
  else { favourites.push(isNaN(Number(id)) ? id : Number(id)); toast('❤️ اتضافت للمفضلة'); }
  saveJSON('madmoon_favs', favourites);
  renderChips(); renderDeals(); renderProducts(); renderCounts();
}

function openCart() {
  $('#cart-drawer').classList.add('open');
  $('#cart-drawer').setAttribute('aria-hidden', 'false');
  $('#overlay').hidden = false;
}
function closeCart() {
  $('#cart-drawer').classList.remove('open');
  $('#cart-drawer').setAttribute('aria-hidden', 'true');
  $('#overlay').hidden = true;
}

/* ============ العدّاد ============ */
function tickCountdown() {
  const now = new Date();
  const end = new Date(now); end.setHours(23, 59, 59, 999);
  const diff = Math.max(0, end - now);
  const h = String(Math.floor(diff / 3.6e6)).padStart(2, '0');
  const m = String(Math.floor(diff % 3.6e6 / 6e4)).padStart(2, '0');
  const s = String(Math.floor(diff % 6e4 / 1e3)).padStart(2, '0');
  $('#countdown').textContent = `${h}:${m}:${s}`;
}
setInterval(tickCountdown, 1000);

/* ============ التقرير ============ */
const STATUS_AR = {
  'Under Review': 'قيد المراجعة',
  'Approved': 'تم القبول — جارٍ الاستبدال',
  'Rejected': 'تم الرفض',
  'Resolved': 'تم الحل وإغلاق التذكرة',
};

function showTicket(ticket, status) {
  $('#ticket-box').hidden = false;
  $('#ticket-code').textContent = ticket;
  $('#ticket-status').textContent = STATUS_AR[status] || status || 'قيد المراجعة';
  $('#status-ticket').value = ticket;
  const steps = document.querySelectorAll('#tracker li');
  steps.forEach((li, i) => {
    li.className = i === 0 ? 'done' : i === 1 ? 'current' : '';
    if ((status === 'Approved' || status === 'Resolved') && i <= 2) li.className = 'done';
    if (status === 'Resolved') li.className = 'done';
  });
  saveJSON('madmoon_last_ticket', { ticket, status });
}

async function submitReport(event) {
  event.preventDefault();
  const form = event.target;
  const errorBox = $('#report-error');
  const btn = $('#report-submit');
  errorBox.hidden = true;
  btn.disabled = true;
  btn.textContent = 'جارٍ الإرسال…';
  try {
    const res = await fetch('Software/report.php', { method: 'POST', body: new FormData(form) });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) throw new Error(data?.error || 'server');
    showTicket(data.ticket, data.status);
    toast(`🎫 تم استلام تقريرك، رقم التذكرة ${data.ticket}`);
    form.reset();
    $('#upload-label').textContent = '📷 ارفع صورة كدليل (اختياري) — JPG أو PNG لحد 5 ميجا';
    document.querySelector('.report-status').scrollIntoView({ behavior: 'smooth', block: 'center' });
  } catch (err) {
    errorBox.textContent = err.message && err.message !== 'server' && err.message !== 'Failed to fetch'
      ? err.message
      : '⚠️ ما قدرناش نبعت التقرير دلوقتي. اتأكد إن السيرفر شغال (Apache وMySQL في XAMPP) وجرّب تاني.';
    errorBox.hidden = false;
  } finally {
    btn.disabled = false;
    btn.textContent = 'إرسال التقرير';
  }
}

async function checkStatus(event) {
  event.preventDefault();
  const ticket = $('#status-ticket').value.trim();
  const errorBox = $('#status-error');
  errorBox.hidden = true;
  if (!ticket) return;
  try {
    const res = await fetch(`Software/report.php?action=status&ticket=${encodeURIComponent(ticket)}`);
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) throw new Error(data?.error || 'server');
    showTicket(data.ticket, data.status);
    toast(`حالة التذكرة ${data.ticket}: ${STATUS_AR[data.status] || data.status}`);
  } catch (err) {
    errorBox.textContent = err.message && err.message !== 'server' && err.message !== 'Failed to fetch'
      ? err.message
      : '⚠️ ما قدرناش نستعلم عن التذكرة دلوقتي. اتأكد من الرقم وإن السيرفر شغال.';
    errorBox.hidden = false;
  }
}

/* ============ الحساب ============ */
let authMode = 'login';

function openAuth() {
  $('#auth-modal').hidden = false;
  const logged = !!currentUser;
  $('#auth-form').hidden = logged;
  document.querySelector('.auth-tabs').hidden = logged;
  $('#auth-logged').hidden = !logged;
  if (logged) $('#welcome-msg').textContent = `أهلًا بيك يا ${currentUser.name} 👋\nطلباتك وتقاريرك محفوظة في حسابك.`;
}
function closeAuth() { $('#auth-modal').hidden = true; }

function setAuthMode(mode) {
  authMode = mode;
  document.querySelectorAll('[data-auth-tab]').forEach(t => t.classList.toggle('is-active', t.dataset.authTab === mode));
  $('#auth-name-wrap').hidden = mode !== 'register';
  $('#auth-submit').textContent = mode === 'register' ? 'إنشاء الحساب' : 'دخول';
  $('#auth-password').autocomplete = mode === 'register' ? 'new-password' : 'current-password';
}

async function submitAuth(event) {
  event.preventDefault();
  const errorBox = $('#auth-error');
  const btn = $('#auth-submit');
  errorBox.hidden = true;
  btn.disabled = true;
  const payload = {
    action: authMode,
    name: $('#auth-name').value.trim(),
    email: $('#auth-email').value.trim(),
    password: $('#auth-password').value,
  };
  try {
    const res = await fetch('Software/auth.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) throw new Error(data?.error || 'server');
    currentUser = data.user;
    saveJSON('madmoon_user', currentUser);
    renderAccount();
    closeAuth();
    toast(`👋 أهلًا بيك يا ${currentUser.name.split(' ')[0]} في مضمون`);
  } catch (err) {
    errorBox.textContent = err.message && err.message !== 'server' && err.message !== 'Failed to fetch'
      ? err.message
      : '⚠️ ما قدرناش نكمل دلوقتي. اتأكد إن السيرفر شغال (Apache وMySQL في XAMPP) وجرّب تاني.';
    errorBox.hidden = false;
  } finally {
    btn.disabled = false;
  }
}

async function logout() {
  try { await fetch('Software/auth.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'logout' }) }); } catch { /* تجاهل */ }
  currentUser = null;
  localStorage.removeItem('madmoon_user');
  renderAccount();
  closeAuth();
  toast('تم تسجيل الخروج، نشوفك قريب 👋');
}

/* ============ شات مساعد التسوق ============ */
let chatOpened = false;

function addMessage(text, who = 'bot', suggested = []) {
  const box = $('#chat-messages');
  const div = document.createElement('div');
  div.className = `msg ${who}`;
  div.textContent = text;
  if (suggested.length) {
    const wrap = document.createElement('div');
    wrap.className = 'msg-products';
    suggested.forEach(p => {
      const row = document.createElement('div');
      row.className = 'msg-product';
      row.innerHTML = `<span>${p.emoji || '🛒'} ${escapeHTML(p.name)} — <strong>${money(p.price)}</strong></span>
        <button type="button" data-chat-add="${p.id}">أضف للسلة</button>`;
      wrap.appendChild(row);
    });
    if (suggested.length > 1) {
      const all = document.createElement('button');
      all.type = 'button';
      all.className = 'btn btn-gold';
      all.style.padding = '9px 16px';
      all.textContent = `🛒 أضف الكل للسلة (${money(suggested.reduce((s, p) => s + Number(p.price), 0))})`;
      all.addEventListener('click', () => {
        suggested.forEach(p => addToCart(p.id, 1, true));
        toast('✅ اتضافت القايمة كلها للسلة');
        openCart();
      });
      wrap.appendChild(all);
    }
    div.appendChild(wrap);
  }
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return div;
}

function openChat() {
  $('#chat-panel').classList.add('open');
  $('#chat-panel').setAttribute('aria-hidden', 'false');
  if (!chatOpened) {
    chatOpened = true;
    addMessage('أهلًا بيك في مضمون 👋 أنا مساعد التسوق الذكي.\nقولّي عايز تطبخ إيه، أو ميزانيتك كام، أو بتدور على منتج معين، وأنا أجهز لك الطلب.');
  }
  $('#chat-input').focus();
}
function closeChat() {
  $('#chat-panel').classList.remove('open');
  $('#chat-panel').setAttribute('aria-hidden', 'true');
}

/* رد محلي احتياطي لو الباك إند مش متاح خالص */
function localChatFallback(message) {
  const text = message.toLowerCase();
  const pick = names => names.map(n => products.find(p => p.name.includes(n))).filter(Boolean);
  if (text.includes('بشاميل') || text.includes('مكرونة')) {
    const items = pick(['مكرونة', 'لبن', 'دقيق', 'سمن', 'جبنة']);
    return { reply: 'تمام! دي مقادير المكرونة بالبشاميل من منتجات مضمون، تقدر تضيفها كلها للسلة بضغطة واحدة 👇', products: items };
  }
  const budgetMatch = text.match(/(\d{2,5})/);
  if (text.includes('ميزانية') || text.includes('جنيه') || budgetMatch) {
    const budget = budgetMatch ? Number(budgetMatch[1]) : 500;
    const sorted = [...products].sort((a, b) => a.price - b.price);
    const items = []; let total = 0;
    for (const p of sorted) { if (total + p.price <= budget && items.length < 8) { items.push(p); total += p.price; } }
    return { reply: `رتبت لك طلبات أساسية بحوالي ${money(total)} من ميزانية ${money(budget)} 👇`, products: items };
  }
  if (text.includes('مشكلة') || text.includes('تقرير') || text.includes('بايظ') || text.includes('بلغ')) {
    return { reply: 'حقك مضمون معانا 🛡️ روح لمركز التقارير تحت، اكتب اسم المنتج والمشكلة وارفع صورة، وهتاخد رقم تذكرة للمتابعة فورًا.', products: [] };
  }
  const found = products.filter(p => text.split(/\s+/).some(w => w.length > 2 && p.name.includes(w))).slice(0, 4);
  if (found.length) return { reply: 'لقيت لك المنتجات دي بشارة مضمون 👇', products: found };
  return { reply: 'أقدر أساعدك في مقادير وصفة، أو ترتيب طلبات على قد ميزانية، أو البحث عن منتج، أو الإبلاغ عن مشكلة. جرّب واحدة من الاقتراحات تحت 👇', products: [] };
}

async function sendChat(message) {
  addMessage(message, 'user');
  const typing = addMessage('…بيفكر', 'bot');
  try {
    const res = await fetch('Software/ai_chat.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) throw new Error('backend');
    typing.remove();
    const suggested = (data.products || []).map(p => byId(p.id) || p);
    addMessage(data.reply, 'bot', suggested);
  } catch {
    typing.remove();
    const local = localChatFallback(message);
    addMessage(local.reply, 'bot', local.products);
  }
}

/* ============ الأحداث ============ */
document.addEventListener('click', event => {
  const add = event.target.closest('[data-add]');
  if (add) { addToCart(add.dataset.add); return; }
  const chatAdd = event.target.closest('[data-chat-add]');
  if (chatAdd) { addToCart(chatAdd.dataset.chatAdd); return; }
  const fav = event.target.closest('[data-fav]');
  if (fav) { toggleFavourite(fav.dataset.fav); return; }
  const qty = event.target.closest('[data-qty]');
  if (qty) { const [id, delta] = qty.dataset.qty.split('|'); addToCart(id, Number(delta), true); return; }
  const remove = event.target.closest('[data-remove]');
  if (remove) { delete cart[remove.dataset.remove]; saveJSON('madmoon_cart', cart); renderCart(); return; }
  const cat = event.target.closest('[data-category]');
  if (cat) {
    activeCategory = cat.dataset.category; showFavouritesOnly = false;
    renderCategories(); renderChips(); renderProducts();
    $('#shop').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  const chip = event.target.closest('[data-chip]');
  if (chip) {
    if (chip.dataset.chip === 'favs') { showFavouritesOnly = true; }
    else { showFavouritesOnly = false; activeCategory = chip.dataset.chip; }
    renderCategories(); renderChips(); renderProducts();
  }
});

$('#search-input').addEventListener('input', e => {
  searchTerm = e.target.value.trim();
  renderProducts();
});
$('#search-input').addEventListener('focus', () => $('#shop').scrollIntoView({ behavior: 'smooth' }));

$('#cart-btn').addEventListener('click', openCart);
$('#cart-close').addEventListener('click', closeCart);
$('#overlay').addEventListener('click', closeCart);
$('#fav-btn').addEventListener('click', () => {
  showFavouritesOnly = true;
  renderChips(); renderProducts();
  $('#shop').scrollIntoView({ behavior: 'smooth' });
});
$('#checkout-btn').addEventListener('click', () => {
  if (!Object.keys(cart).length) { toast('سلتك فاضية، ضيف منتجات الأول 🛒'); return; }
  const orderNo = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
  cart = {}; saveJSON('madmoon_cart', cart); renderCart(); closeCart();
  toast(`🎉 تم تأكيد طلبك ${orderNo} — وهيوصلك بجودة مضمونة`);
});

$('#account-btn').addEventListener('click', openAuth);
$('#auth-close').addEventListener('click', closeAuth);
$('#auth-modal').addEventListener('click', e => { if (e.target.id === 'auth-modal') closeAuth(); });
document.querySelectorAll('[data-auth-tab]').forEach(t => t.addEventListener('click', () => setAuthMode(t.dataset.authTab)));
$('#auth-form').addEventListener('submit', submitAuth);
$('#logout-btn').addEventListener('click', logout);

$('#report-form').addEventListener('submit', submitReport);
$('#status-form').addEventListener('submit', checkStatus);
$('#report-evidence').addEventListener('change', e => {
  const file = e.target.files[0];
  $('#upload-label').textContent = file ? `📷 ${file.name}` : '📷 ارفع صورة كدليل (اختياري) — JPG أو PNG لحد 5 ميجا';
});

$('#chat-fab').addEventListener('click', openChat);
$('#hero-chat-btn').addEventListener('click', openChat);
$('#chat-close').addEventListener('click', closeChat);
$('#chat-form').addEventListener('submit', e => {
  e.preventDefault();
  const input = $('#chat-input');
  const message = input.value.trim();
  if (!message) return;
  input.value = '';
  sendChat(message);
});
document.querySelectorAll('[data-chat-suggest]').forEach(btn =>
  btn.addEventListener('click', () => sendChat(btn.dataset.chatSuggest)));

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeCart(); closeAuth(); closeChat(); }
});

/* ============ البداية ============ */
$('#year').textContent = new Date().getFullYear();
tickCountdown();
renderAll();
const lastTicket = loadJSON('madmoon_last_ticket', null);
if (lastTicket?.ticket) showTicket(lastTicket.ticket, lastTicket.status);
loadProducts();
