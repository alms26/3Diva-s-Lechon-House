/* ══════════════════════════════════════
   3 Diva's Lechon House — Main Script
══════════════════════════════════════ */

const BELLY_PRODUCTS = [
  { id:'b1', name:"3 Diva's B1", price:3650,  image:'./asset/Belly/b1.png', details:'Est. 3 KLS · 15–25 pax', foods:'Lumpia, Fried Chicken', category:'Lechon Belly' },
  { id:'b2', name:"3 Diva's B2", price:4530,  image:'./asset/Belly/B2.png', details:'Est. 3 KLS · 15–25 pax', foods:'Fried Chicken, Special Bam-i, Calamares', category:'Lechon Belly' },
  { id:'b3', name:"3 Diva's B3", price:5100,  image:'./asset/Belly/b3.png', details:'Est. 4 KLS · 15–25 pax', foods:'Fried Chicken, Menudo, Cordon Blue', category:'Lechon Belly' },
  { id:'b4', name:"3 Diva's B4", price:6380,  image:'./asset/Belly/b4.png', details:'Est. 5 KLS · 15–25 pax', foods:'Calamares, Fried Chicken, Special Bam-i, Cordon Blue', category:'Lechon Belly' }
];

const FULL_PRODUCTS = [
  { id:'l1', name:"3 Diva's L1", price:8950,  image:'./asset/Lechon/L1.png', details:'Est. 10–12 KLS · 30–35 pax', foods:'Lumpia, Bam-i', category:'Whole Lechon' },
  { id:'l2', name:"3 Diva's L2", price:9680,  image:'./asset/Lechon/L2.png', details:'Est. 10–12 KLS · 30–35 pax', foods:'Fried Chicken, Special Bam-i, Lumpia Shanghai', category:'Whole Lechon' },
  { id:'l3', name:"3 Diva's L3", price:12130, image:'./asset/Lechon/L3.png', details:'Est. 13–14 KLS · 35–40 pax', foods:'Special Bam-i, Cordon Blue, Pork Menudo, Lumpia', category:'Whole Lechon' },
  { id:'l4', name:"3 Diva's L4", price:18440, image:'./asset/Lechon/L4.png', details:'Est. 13–14 KLS x2 · 70–80 pax', foods:'Fried Chicken, Beef Steak, Lumpia, Cordon Blue', category:'Whole Lechon' },
  { id:'l5', name:"3 Diva's L5", price:11300, image:'./asset/Lechon/L5.png', details:'Est. 10–12 KLS · 30–35 pax', foods:'Mix Seafoods, Cordon Blue, Calamares, Watermelon', category:'Whole Lechon' },
  { id:'l6', name:"3 Diva's L6", price:11950, image:'./asset/Lechon/L6.png', details:'Est. 15–18 KLS · 45–50 pax', foods:'Lumpia, Watermelon, Special Bam-i', category:'Whole Lechon' }
];

const ALL_PRODUCTS = [...BELLY_PRODUCTS, ...FULL_PRODUCTS];

/* ── CART STATE ── */
let cart = [];
const STORAGE_KEY = '3_divas_lechon_cart';

function initializeCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) cart = JSON.parse(saved);
  } catch(e) { cart = []; }
  updateCartCount();
}

function saveCart() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch(e) {}
}

function findProduct(id) {
  return ALL_PRODUCTS.find(p => p.id === id);
}

/* ── RENDER PRODUCTS ── */
function renderProducts(products, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-image-wrap">
        <img src="${p.image}" alt="${p.name}" class="product-image" loading="lazy" />
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price">₱${p.price.toLocaleString()}</div>
        <div class="product-actions">
          <button class="details-btn" data-id="${p.id}">👁️ Details</button>
          <button class="add-to-cart-btn" data-id="${p.id}">🛒 Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.details-btn').forEach(btn =>
    btn.addEventListener('click', () => showDetailsModal(btn.dataset.id))
  );
  container.querySelectorAll('.add-to-cart-btn').forEach(btn =>
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.id);
      btn.textContent = '✓ Added!';
      btn.classList.add('added');
      setTimeout(() => {
        btn.innerHTML = '🛒 Add to Cart';
        btn.classList.remove('added');
      }, 1500);
    })
  );
}

/* ── CART FUNCTIONS ── */
function addToCart(id) {
  const product = findProduct(id);
  if (!product) return;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, name:product.name, price:product.price, image:product.image, quantity:1 });
  }
  saveCart();
  updateCartCount();
  showToast(`✓ ${product.name} added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartCount();
  renderCartItems();
  showToast('Item removed from cart');
}

function updateQuantity(id, qty) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  if (qty <= 0) { removeFromCart(id); return; }
  item.quantity = qty;
  saveCart();
  renderCartItems();
}

function updateCartCount() {
  const total = cart.reduce((s, i) => s + i.quantity, 0);
  const badge = document.getElementById('cartCount');
  if (badge) badge.textContent = total;
}

function calculateSubtotal() {
  return cart.reduce((s, i) => s + i.price * i.quantity, 0);
}

/* ── RENDER CART ── */
function renderCartItems() {
  const container = document.getElementById('cartItemsContainer');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <p style="font-size:2.5rem;margin-bottom:8px">🛒</p>
        <p>Your cart is empty</p>
        <p style="font-size:0.9rem;color:#bbb;margin-top:6px">Browse our packages and add items!</p>
      </div>`;
    document.getElementById('cartSubtotal').textContent = '₱0';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image" />
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₱${item.price.toLocaleString()}</div>
        <div class="cart-item-quantity">
          <button class="qty-btn qty-minus" data-id="${item.id}">−</button>
          <span class="qty-display">${item.quantity}</span>
          <button class="qty-btn qty-plus" data-id="${item.id}">+</button>
          <button class="remove-btn" data-id="${item.id}">🗑 Remove</button>
        </div>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.qty-minus').forEach(btn =>
    btn.addEventListener('click', () => {
      const item = cart.find(i => i.id === btn.dataset.id);
      if (item) updateQuantity(btn.dataset.id, item.quantity - 1);
    })
  );
  container.querySelectorAll('.qty-plus').forEach(btn =>
    btn.addEventListener('click', () => {
      const item = cart.find(i => i.id === btn.dataset.id);
      if (item) updateQuantity(btn.dataset.id, item.quantity + 1);
    })
  );
  container.querySelectorAll('.remove-btn').forEach(btn =>
    btn.addEventListener('click', () => removeFromCart(btn.dataset.id))
  );

  document.getElementById('cartSubtotal').textContent = '₱' + calculateSubtotal().toLocaleString();
}

/* ── CART MODAL ── */
function showCartModal() {
  renderCartItems();
  document.getElementById('cartModal').classList.add('active');
}
function closeCartModal() {
  document.getElementById('cartModal').classList.remove('active');
}

/* ── DETAILS MODAL ── */
function showDetailsModal(id) {
  const p = findProduct(id);
  if (!p) return;

  document.getElementById('detailsImage').src = p.image;
  document.getElementById('detailsImage').alt = p.name;
  document.getElementById('detailsCategory').textContent = p.category;
  document.getElementById('detailsName').textContent = p.name;
  document.getElementById('detailsInfo').textContent = p.details;
  document.getElementById('detailsPrice').textContent = '₱' + p.price.toLocaleString();
  
  // Show food package
  const foodsEl = document.getElementById('detailsFoods');
  if (foodsEl && p.foods) {
    foodsEl.textContent = p.foods;
    foodsEl.style.display = 'block';
  } else if (foodsEl) {
    foodsEl.style.display = 'none';
  }
  
  document.getElementById('detailsAddBtn').dataset.id = id;

  // Hide Free Dinuguan perk for Belly packages
  const dinuguanTag = document.getElementById('detailsDinuguanTag');
  if (dinuguanTag) dinuguanTag.style.display = p.category === 'Lechon Belly' ? 'none' : 'inline-block';

  document.getElementById('productDetailsModal').classList.add('active');
}
function closeDetailsModal() {
  document.getElementById('productDetailsModal').classList.remove('active');
}

/* ── TOAST ── */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

/* ── PRICE TABLES ── */
const REGULAR_LECHON = [
  { price:7000,  liveWeight:'15–18 kg', cookedWeight:'7–9 kg',   pax:'15–20 pax' },
  { price:8000,  liveWeight:'20–24 kg', cookedWeight:'10–11 kg', pax:'20–25 pax' },
  { price:9000,  liveWeight:'25–27 kg', cookedWeight:'12–14 kg', pax:'30–35 pax' },
  { price:10000, liveWeight:'28–30 kg', cookedWeight:'15–17 kg', pax:'40–45 pax' },
  { price:11000, liveWeight:'31–33 kg', cookedWeight:'18–20 kg', pax:'50–55 pax' },
  { price:12000, liveWeight:'34–36 kg', cookedWeight:'21–23 kg', pax:'60–65 pax' },
  { price:13000, liveWeight:'38–40 kg', cookedWeight:'24–26 kg', pax:'70–75 pax' },
  { price:14000, liveWeight:'41–45 kg', cookedWeight:'27–29 kg', pax:'80–85 pax' },
  { price:15000, liveWeight:'46–50 kg', cookedWeight:'30–32 kg', pax:'90–95 pax' },
];
const JUMBO_LECHON = [
  { price:20000, liveWeight:'56–61 kg', cookedWeight:'34–36 kg', pax:'105–110 pax' },
  { price:25000, liveWeight:'62–67 kg', cookedWeight:'38–40 kg', pax:'150–155 pax' },
];

function renderTable(data, tbodyId) {
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  tbody.innerHTML = data.map(row => `
    <tr>
      <td class="price-cell">₱${row.price.toLocaleString()}</td>
      <td>${row.liveWeight}</td>
      <td>${row.cookedWeight}</td>
      <td>${row.pax}</td>
    </tr>
  `).join('');
}

/* ── SCROLL EFFECTS ── */
const header = document.getElementById('mainHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('shrunk', window.scrollY > 60);

  // Mobile nav active state
  const sections = ['home','menu','products','prices','about'];
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 130) current = id;
  });
  document.querySelectorAll('.mobile-nav-item').forEach(item =>
    item.classList.toggle('active', item.dataset.section === current)
  );
});

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  initializeCart();
  renderProducts(BELLY_PRODUCTS, 'bellyProductsGrid');
  renderProducts(FULL_PRODUCTS, 'fullProductsGrid');
  renderTable(REGULAR_LECHON, 'regularTableBody');
  renderTable(JUMBO_LECHON, 'jumboTableBody');

  // Cart modal
  document.getElementById('cartBtn').addEventListener('click', showCartModal);
  document.getElementById('closeCartBtn').addEventListener('click', closeCartModal);
  document.getElementById('continueShopping').addEventListener('click', closeCartModal);
  document.getElementById('cartModal').addEventListener('click', e => {
    if (e.target === document.getElementById('cartModal')) closeCartModal();
  });

  // Details modal
  document.getElementById('closeDetailsBtn').addEventListener('click', closeDetailsModal);
  document.getElementById('productDetailsModal').addEventListener('click', e => {
    if (e.target === document.getElementById('productDetailsModal')) closeDetailsModal();
  });
  document.getElementById('detailsAddBtn').addEventListener('click', function() {
    addToCart(this.dataset.id);
    closeDetailsModal();
  });

  // ESC key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCartModal(); closeDetailsModal(); }
  });

  console.log('3 Diva\'s Lechon House ✓');
});
