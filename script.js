'use strict';

/* =========================================================
   1. PENGATURAN TOKO & NOMOR WHATSAPP
   Edit nomor WhatsApp di bawah ini (gunakan format 628..., tanpa + atau spasi)
   ========================================================= */
const WHATSAPP_NUMBER = '6281234567890';
const STORE_NAME = 'Toko Berkah Lokal';

/* =========================================================
   2. PENGATURAN KODE PROMO
   Tambahkan atau ubah kode promo dan persentase/nominal diskon di sini
   ========================================================= */
const PROMO_CODES = {
  UMKM10: {
    code: 'UMKM10',
    type: 'percent', // 'percent' atau 'fixed'
    value: 10,
    label: 'Diskon 10% (UMKM10)',
  },
  BERKAH15: {
    code: 'BERKAH15',
    type: 'percent',
    value: 15,
    label: 'Diskon 15% (BERKAH15)',
  },
  HEMAT5K: {
    code: 'HEMAT5K',
    type: 'fixed',
    value: 5000,
    label: 'Potongan Rp 5.000 (HEMAT5K)',
  },
};

/* =========================================================
   Helper pembuat ilustrasi SVG produk (ringan & selalu tampil)
   ========================================================= */
function createProductArt(emoji, tag, colorStart, colorEnd) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${colorStart}" />
          <stop offset="100%" stop-color="${colorEnd}" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g)" />
      <circle cx="340" cy="50" r="65" fill="rgba(255,255,255,0.14)" />
      <circle cx="65" cy="255" r="75" fill="rgba(255,255,255,0.12)" />
      <rect x="135" y="65" width="130" height="130" rx="34" fill="rgba(255,255,255,0.24)" />
      <text x="200" y="148" font-size="68" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="200" y="238" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#ffffff" text-anchor="middle" letter-spacing="0.5">${tag}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* =========================================================
   3. DATA PRODUK UMKM (Minimal 8 produk)
   Edit daftar produk, harga, stok, dan varian di array ini
   ========================================================= */
const PRODUCTS = [
  {
    id: 'PRD-001',
    nama: 'Keripik Tempe Sagu Renyah',
    kategori: 'Makanan',
    hargaAsli: 22000,
    hargaDiskon: 18000,
    stok: 24,
    rating: 4.9,
    terlaris: true,
    terbaru: 9,
    deskripsi:
      'Keripik tempe sagu tipis ekstra renyah yang digoreng dengan minyak baru tanpa pengawet. Cocok untuk camilan keluarga maupun teman makan.',
    varian: ['Original Gurih', 'Daun Jeruk', 'Pedas Manis'],
    gambar: createProductArt('🍘', 'Keripik Tempe Sagu', '#d97706', '#f59e0b'),
  },
  {
    id: 'PRD-002',
    nama: 'Sambal Roa Asli Manado',
    kategori: 'Makanan',
    hargaAsli: 38000,
    hargaDiskon: 32000,
    stok: 15,
    rating: 4.9,
    terlaris: true,
    terbaru: 10,
    deskripsi:
      'Sambal ikan roa asap pilihan dengan racikan cabai segar dan rempah Nusantara. Dikemas dalam botol kaca tersegel rapat tahan lama.',
    varian: ['Pedas Sedang (150g)', 'Ekstra Pedas (150g)'],
    gambar: createProductArt('🌶️', 'Sambal Roa Asap', '#b91c1c', '#ef4444'),
  },
  {
    id: 'PRD-003',
    nama: 'Kopi Robusta Temanggung',
    kategori: 'Minuman',
    hargaAsli: 45000,
    hargaDiskon: 39000,
    stok: 18,
    rating: 4.8,
    terlaris: true,
    terbaru: 8,
    deskripsi:
      'Biji kopi robusta petik merah dari lereng Gunung Sindoro-Sumbing. Aroma cokelat dan karamel yang kuat, cocok untuk kopi susu maupun tubruk.',
    varian: ['Bubuk Halus (200g)', 'Bubuk Kasar (200g)', 'Biji Sangrai (200g)'],
    gambar: createProductArt('☕', 'Kopi Robusta Lokal', '#78350f', '#b45309'),
  },
  {
    id: 'PRD-004',
    nama: 'Wedang Jahe Merah Gula Aren',
    kategori: 'Minuman',
    hargaAsli: 28000,
    hargaDiskon: null,
    stok: 20,
    rating: 4.8,
    terlaris: false,
    terbaru: 7,
    deskripsi:
      'Minuman herbal serbuk siap seduh dari ekstrak jahe merah segar, serai, kayu manis, dan gula aren murni. Menghangatkan tubuh secara alami.',
    varian: ['Toples 200g', 'Isi 10 Sachet'],
    gambar: createProductArt('🫖', 'Wedang Jahe Merah', '#0f766e', '#14b8a6'),
  },
  {
    id: 'PRD-005',
    nama: 'Tas Anyaman Pandan Estetik',
    kategori: 'Kerajinan',
    hargaAsli: 95000,
    hargaDiskon: 79000,
    stok: 8,
    rating: 4.9,
    terlaris: true,
    terbaru: 6,
    deskripsi:
      'Tas tangan rajutan pandan alami karya pengrajin desa. Dilengkapi lapisan kain furing di bagian dalam dan resleting yang kuat.',
    varian: ['Natural Cream', 'Cokelat Kayu', 'Hitam Elegan'],
    gambar: createProductArt('👜', 'Tas Anyaman Pandan', '#047857', '#10b981'),
  },
  {
    id: 'PRD-006',
    nama: 'Madu Hutan Multiflora Murni',
    kategori: 'Minuman',
    hargaAsli: 68000,
    hargaDiskon: 59000,
    stok: 12,
    rating: 5.0,
    terlaris: false,
    terbaru: 5,
    deskripsi:
      'Madu mentah murni tanpa campuran pemanis buatan yang dipanen langsung oleh kelompok tani hutan lokal. Kaya antioksidan untuk imun.',
    varian: ['Botol 250ml', 'Botol 500ml'],
    gambar: createProductArt('🍯', 'Madu Hutan Asli', '#ca8a04', '#eab308'),
  },
  {
    id: 'PRD-007',
    nama: 'Brownies Panggang Almond',
    kategori: 'Makanan',
    hargaAsli: 55000,
    hargaDiskon: null,
    stok: 10,
    rating: 4.7,
    terlaris: false,
    terbaru: 4,
    deskripsi:
      'Brownies cokelat pekat dengan shiny crust di permukaan dan taburan irisan kacang almond panggang. Dibuat fresh sesuai pesanan.',
    varian: ['Original Choco', 'Keju Almond', 'Matcha Choco'],
    gambar: createProductArt('🍫', 'Brownies Panggang', '#581c87', '#7e22ce'),
  },
  {
    id: 'PRD-008',
    nama: 'Tempat Tisu Rotan Handmade',
    kategori: 'Kerajinan',
    hargaAsli: 48000,
    hargaDiskon: 42000,
    stok: 14,
    rating: 4.8,
    terlaris: false,
    terbaru: 3,
    deskripsi:
      'Kotak tisu anyaman rotan sintetis dan alami yang rapi, kokoh, serta tahan lembap. Memberi sentuhan hangat pada ruang tamu atau meja kerja.',
    varian: ['Ukuran Standar', 'Ukuran Mini Meja'],
    gambar: createProductArt('🧺', 'Kotak Tisu Rotan', '#0369a1', '#0ea5e9'),
  },
  {
    id: 'PRD-009',
    nama: 'Pouch Batik Cap Pewarna Alam',
    kategori: 'Kerajinan',
    hargaAsli: 42000,
    hargaDiskon: null,
    stok: 0, // Contoh produk stok habis untuk menguji tombol nonaktif
    rating: 4.9,
    terlaris: false,
    terbaru: 2,
    deskripsi:
      'Dompet serbaguna berbahan kain katun batik cap dengan pewarna alami daun indigo. Muat untuk kosmetik, kabel charger, atau alat tulis.',
    varian: ['Motif Parang', 'Motif Kawung'],
    gambar: createProductArt('👝', 'Pouch Batik Cap', '#334155', '#475569'),
  },
];

/* =========================================================
   4. KONSTANTA STORAGE & FORMATTER
   ========================================================= */
const STORAGE_KEYS = {
  THEME: 'berkah_lokal_theme',
  CART: 'berkah_lokal_cart',
  PROMO: 'berkah_lokal_promo',
  HISTORY: 'berkah_lokal_order_history',
};

const rupiahs = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const formatRupiah = (amount) => rupiahs.format(amount);

/* =========================================================
   5. STATE APLIKASI
   ========================================================= */
const state = {
  theme: 'light',
  activeCategory: 'Semua',
  sortBy: 'terbaru',
  searchQuery: '',
  cart: [],
  activePromo: null,
  orderHistory: [],
  modalProduct: null,
  selectedVariant: '',
  modalQty: 1,
  checkoutStep: false,
};

/* =========================================================
   6. DOM REFERENCES
   ========================================================= */
const els = {
  html: document.documentElement,
  body: document.body,
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  themeIcon: document.getElementById('themeIcon'),
  copyPromoBtn: document.getElementById('copyPromoBtn'),

  searchInput: document.getElementById('searchInput'),
  mobileSearchInput: document.getElementById('mobileSearchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),

  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  mobileDrawer: document.getElementById('mobileDrawer'),

  categoryFilters: document.getElementById('categoryFilters'),
  sortSelect: document.getElementById('sortSelect'),
  productCountText: document.getElementById('productCountText'),
  productGrid: document.getElementById('productGrid'),
  emptyProductState: document.getElementById('emptyProductState'),
  resetFilterBtn: document.getElementById('resetFilterBtn'),

  // Product Modal
  productModalBackdrop: document.getElementById('productModalBackdrop'),
  closeProductModal: document.getElementById('closeProductModal'),
  modalProductImg: document.getElementById('modalProductImg'),
  modalProductCategory: document.getElementById('modalProductCategory'),
  modalProductRating: document.getElementById('modalProductRating'),
  modalProductStock: document.getElementById('modalProductStock'),
  modalProductName: document.getElementById('modalProductName'),
  modalProductPrice: document.getElementById('modalProductPrice'),
  modalProductOriginalPrice: document.getElementById('modalProductOriginalPrice'),
  modalProductDesc: document.getElementById('modalProductDesc'),
  modalVariantOptions: document.getElementById('modalVariantOptions'),
  modalQtyMinus: document.getElementById('modalQtyMinus'),
  modalQtyInput: document.getElementById('modalQtyInput'),
  modalQtyPlus: document.getElementById('modalQtyPlus'),
  modalStockHelper: document.getElementById('modalStockHelper'),
  modalAddToCartBtn: document.getElementById('modalAddToCartBtn'),

  // Cart Drawer
  cartToggleBtn: document.getElementById('cartToggleBtn'),
  cartBadge: document.getElementById('cartBadge'),
  cartBackdrop: document.getElementById('cartBackdrop'),
  cartDrawer: document.getElementById('cartDrawer'),
  cartDrawerTitle: document.getElementById('cartDrawerTitle'),
  backToCartBtn: document.getElementById('backToCartBtn'),
  closeCartBtn: document.getElementById('closeCartBtn'),

  cartStepView: document.getElementById('cartStepView'),
  cartEmptyState: document.getElementById('cartEmptyState'),
  browseProductsBtn: document.getElementById('browseProductsBtn'),
  cartFilledContent: document.getElementById('cartFilledContent'),
  cartItemSummary: document.getElementById('cartItemSummary'),
  clearCartBtn: document.getElementById('clearCartBtn'),
  cartItemsList: document.getElementById('cartItemsList'),

  promoInput: document.getElementById('promoInput'),
  applyPromoBtn: document.getElementById('applyPromoBtn'),
  promoAppliedRow: document.getElementById('promoAppliedRow'),
  appliedPromoLabel: document.getElementById('appliedPromoLabel'),
  removePromoBtn: document.getElementById('removePromoBtn'),

  cartFooter: document.getElementById('cartFooter'),
  cartSubtotal: document.getElementById('cartSubtotal'),
  cartDiscountRow: document.getElementById('cartDiscountRow'),
  cartDiscount: document.getElementById('cartDiscount'),
  cartTotal: document.getElementById('cartTotal'),
  proceedCheckoutBtn: document.getElementById('proceedCheckoutBtn'),

  // Checkout Form
  checkoutStepView: document.getElementById('checkoutStepView'),
  checkoutForm: document.getElementById('checkoutForm'),
  checkoutSummaryTotal: document.getElementById('checkoutSummaryTotal'),
  checkoutSummaryCount: document.getElementById('checkoutSummaryCount'),
  buyerName: document.getElementById('buyerName'),
  buyerPhone: document.getElementById('buyerPhone'),
  buyerAddress: document.getElementById('buyerAddress'),
  shippingMethod: document.getElementById('shippingMethod'),
  paymentMethod: document.getElementById('paymentMethod'),
  orderNotes: document.getElementById('orderNotes'),

  // Order History Modal
  historyBtn: document.getElementById('historyBtn'),
  historyBadge: document.getElementById('historyBadge'),
  historyModalBackdrop: document.getElementById('historyModalBackdrop'),
  closeHistoryModal: document.getElementById('closeHistoryModal'),
  historyEmptyState: document.getElementById('historyEmptyState'),
  historyList: document.getElementById('historyList'),
  historyModalFooter: document.getElementById('historyModalFooter'),
  clearHistoryBtn: document.getElementById('clearHistoryBtn'),

  // FAQ, WA Floating & Toast
  faqList: document.getElementById('faqList'),
  floatingWaBtn: document.getElementById('floatingWaBtn'),
  toastContainer: document.getElementById('toastContainer'),
};

/* =========================================================
   7. UTILITY & STORAGE FUNCTIONS
   ========================================================= */
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika storage diblokir
  }
}

function getEffectivePrice(product) {
  return product.hargaDiskon !== null && product.hargaDiskon < product.hargaAsli
    ? product.hargaDiskon
    : product.hargaAsli;
}

function getCartQtyForProduct(productId) {
  return state.cart
    .filter((item) => item.id === productId)
    .reduce((sum, item) => sum + item.qty, 0);
}

function showToast(message, type = 'success') {
  const iconMap = {
    success: 'fa-circle-check',
    error: 'fa-circle-exclamation',
    info: 'fa-circle-info',
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="fa-solid ${iconMap[type] || iconMap.info}" aria-hidden="true"></i>
    <span></span>
  `;
  toast.querySelector('span').textContent = message;
  els.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('leaving');
    setTimeout(() => toast.remove(), 220);
  }, 2800);
}

function updateBodyScrollLock() {
  const hasOverlay =
    !els.productModalBackdrop.hidden ||
    !els.historyModalBackdrop.hidden ||
    els.cartDrawer.classList.contains('open');
  els.body.classList.toggle('no-scroll', hasOverlay);
}

/* =========================================================
   8. TEMA (DARK / LIGHT MODE)
   ========================================================= */
function applyTheme(theme) {
  state.theme = theme;
  els.html.setAttribute('data-theme', theme);
  els.themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
}

/* =========================================================
   9. KATALOG, FILTER, PENCARIAN & SORTING
   ========================================================= */
function getFilteredProducts() {
  const query = state.searchQuery.trim().toLowerCase();

  let list = PRODUCTS.filter((product) => {
    // Filter kategori
    if (state.activeCategory === 'Terlaris' && !product.terlaris) return false;
    if (state.activeCategory === 'Promo' && product.hargaDiskon === null) return false;
    if (
      ['Makanan', 'Minuman', 'Kerajinan'].includes(state.activeCategory) &&
      product.kategori !== state.activeCategory
    ) {
      return false;
    }

    // Filter pencarian langsung
    if (query) {
      const target = `${product.nama} ${product.kategori} ${product.deskripsi}`.toLowerCase();
      return target.includes(query);
    }

    return true;
  });

  // Pengurutan
  list = [...list].sort((a, b) => {
    if (state.sortBy === 'harga-terendah') {
      return getEffectivePrice(a) - getEffectivePrice(b);
    }
    if (state.sortBy === 'harga-tertinggi') {
      return getEffectivePrice(b) - getEffectivePrice(a);
    }
    return b.terbaru - a.terbaru;
  });

  return list;
}

function renderProducts() {
  const products = getFilteredProducts();
  els.productGrid.innerHTML = '';

  const labelQuery = state.searchQuery.trim()
    ? ` untuk "${state.searchQuery.trim()}"`
    : '';
  els.productCountText.textContent = `Menampilkan ${products.length} produk (${state.activeCategory})${labelQuery}`;

  if (products.length === 0) {
    els.emptyProductState.hidden = false;
    return;
  }

  els.emptyProductState.hidden = true;

  const fragment = document.createDocumentFragment();

  products.forEach((product) => {
    const isSoldOut = product.stok <= 0;
    const price = getEffectivePrice(product);
    const hasDiscount = product.hargaDiskon !== null && product.hargaDiskon < product.hargaAsli;
    const discountPct = hasDiscount
      ? Math.round(((product.hargaAsli - product.hargaDiskon) / product.hargaAsli) * 100)
      : 0;

    const card = document.createElement('article');
    card.className = 'product-card';

    card.innerHTML = `
      <div class="product-thumb" data-open-detail="${product.id}">
        <img src="${product.gambar}" alt="${product.nama}" loading="lazy" />
        <div class="card-badges">
          ${product.terlaris ? '<span class="badge-tag bestseller">Terlaris</span>' : '<span></span>'}
          ${hasDiscount ? `<span class="badge-tag promo">-${discountPct}%</span>` : ''}
        </div>
        ${isSoldOut ? '<div class="sold-out-overlay">Stok Habis</div>' : ''}
      </div>

      <div class="product-body">
        <div class="product-meta-row">
          <span class="product-cat">${product.kategori}</span>
          <span class="product-rating"><i class="fa-solid fa-star"></i> ${product.rating.toFixed(1)}</span>
        </div>

        <h3 class="product-title" data-open-detail="${product.id}">${product.nama}</h3>

        <div class="product-prices">
          <span class="price-current">${formatRupiah(price)}</span>
          ${hasDiscount ? `<span class="price-original">${formatRupiah(product.hargaAsli)}</span>` : ''}
        </div>

        <div class="stock-status ${isSoldOut ? 'out-stock' : 'in-stock'}">
          <i class="fa-solid ${isSoldOut ? 'fa-circle-xmark' : 'fa-circle-check'}"></i>
          <span>${isSoldOut ? 'Stok Habis' : `Tersedia (${product.stok})`}</span>
        </div>

        <div class="product-actions">
          <button
            type="button"
            class="btn btn-primary"
            data-quick-add="${product.id}"
            ${isSoldOut ? 'disabled' : ''}
          >
            <i class="fa-solid fa-cart-plus"></i>
            <span>${isSoldOut ? 'Habis' : 'Beli'}</span>
          </button>
          <button
            type="button"
            class="btn-detail-sm"
            data-open-detail="${product.id}"
            aria-label="Lihat detail ${product.nama}"
            title="Detail Produk"
          >
            <i class="fa-regular fa-eye"></i>
          </button>
        </div>
      </div>
    `;

    fragment.appendChild(card);
  });

  els.productGrid.appendChild(fragment);
}

/* =========================================================
   10. MODAL DETAIL PRODUK
   ========================================================= */
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.modalProduct = product;
  state.selectedVariant = product.varian[0] || 'Standar';
  state.modalQty = product.stok > 0 ? 1 : 0;

  const isSoldOut = product.stok <= 0;
  const effectivePrice = getEffectivePrice(product);
  const hasDiscount = product.hargaDiskon !== null && product.hargaDiskon < product.hargaAsli;

  els.modalProductImg.src = product.gambar;
  els.modalProductImg.alt = product.nama;
  els.modalProductCategory.textContent = product.kategori;
  els.modalProductRating.innerHTML = `<i class="fa-solid fa-star"></i> ${product.rating.toFixed(1)}`;

  els.modalProductStock.className = `stock-pill ${isSoldOut ? 'out-stock' : 'in-stock'}`;
  els.modalProductStock.textContent = isSoldOut ? 'Stok Habis' : `Stok Tersedia: ${product.stok}`;

  els.modalProductName.textContent = product.nama;
  els.modalProductPrice.textContent = formatRupiah(effectivePrice);

  if (hasDiscount) {
    els.modalProductOriginalPrice.textContent = formatRupiah(product.hargaAsli);
    els.modalProductOriginalPrice.hidden = false;
  } else {
    els.modalProductOriginalPrice.hidden = true;
  }

  els.modalProductDesc.textContent = product.deskripsi;

  // Render varian
  els.modalVariantOptions.innerHTML = '';
  product.varian.forEach((variant) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `variant-btn ${variant === state.selectedVariant ? 'active' : ''}`;
    btn.textContent = variant;
    btn.addEventListener('click', () => {
      state.selectedVariant = variant;
      els.modalVariantOptions.querySelectorAll('.variant-btn').forEach((el) => {
        el.classList.toggle('active', el.textContent === variant);
      });
    });
    els.modalVariantOptions.appendChild(btn);
  });

  syncModalQtyUI();

  els.productModalBackdrop.hidden = false;
  updateBodyScrollLock();
}

function syncModalQtyUI() {
  const product = state.modalProduct;
  if (!product) return;

  const isSoldOut = product.stok <= 0;
  els.modalQtyInput.value = state.modalQty;
  els.modalQtyMinus.disabled = isSoldOut || state.modalQty <= 1;
  els.modalQtyPlus.disabled = isSoldOut || state.modalQty >= product.stok;
  els.modalAddToCartBtn.disabled = isSoldOut;

  els.modalStockHelper.textContent = isSoldOut
    ? 'Maaf, stok produk sedang kosong'
    : `Maksimal ${product.stok} pcs`;
}

function closeProductModal() {
  els.productModalBackdrop.hidden = true;
  state.modalProduct = null;
  updateBodyScrollLock();
}

/* =========================================================
   11. KERANJANG BELANJA (CART DRAWER) & PROMO
   ========================================================= */
function addToCart(productId, variant, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || product.stok <= 0) {
    showToast('Maaf, stok produk sedang habis.', 'error');
    return false;
  }

  const totalInCart = getCartQtyForProduct(productId);
  const availableToAdd = product.stok - totalInCart;

  if (availableToAdd <= 0) {
    showToast(`Stok ${product.nama} di keranjang sudah mencapai batas (${product.stok}).`, 'error');
    return false;
  }

  const addedQty = Math.min(qty, availableToAdd);
  const chosenVariant = variant || product.varian[0] || 'Standar';

  const existing = state.cart.find(
    (item) => item.id === productId && item.variant === chosenVariant
  );

  if (existing) {
    existing.qty += addedQty;
  } else {
    state.cart.push({
      id: product.id,
      nama: product.nama,
      variant: chosenVariant,
      price: getEffectivePrice(product),
      gambar: product.gambar,
      qty: addedQty,
    });
  }

  saveCartAndRender();

  if (addedQty < qty) {
    showToast(`Ditambahkan ${addedQty} pcs sesuai sisa stok tersedia.`, 'info');
  } else {
    showToast(`${product.nama} (${chosenVariant}) masuk ke keranjang!`);
  }
  return true;
}

function updateCartItemQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;

  const product = PRODUCTS.find((p) => p.id === item.id);
  const maxStock = product ? product.stok : 99;

  if (delta > 0) {
    const totalProductQty = getCartQtyForProduct(item.id);
    if (totalProductQty >= maxStock) {
      showToast(`Maksimal stok ${item.nama} hanya ${maxStock} pcs.`, 'error');
      return;
    }
    item.qty += 1;
  } else if (delta < 0) {
    item.qty -= 1;
    if (item.qty <= 0) {
      removeCartItem(index);
      return;
    }
  }

  saveCartAndRender();
}

function removeCartItem(index) {
  const item = state.cart[index];
  if (!item) return;
  state.cart.splice(index, 1);
  saveCartAndRender();
  showToast(`${item.nama} dihapus dari keranjang.`, 'info');
}

function clearCart() {
  if (state.cart.length === 0) return;
  state.cart = [];
  state.activePromo = null;
  writeStorage(STORAGE_KEYS.PROMO, null);
  saveCartAndRender();
  showToast('Keranjang belanja dikosongkan.', 'info');
}

function calculateCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);

  let discount = 0;
  if (state.activePromo && subtotal > 0) {
    if (state.activePromo.type === 'percent') {
      discount = Math.round((subtotal * state.activePromo.value) / 100);
    } else if (state.activePromo.type === 'fixed') {
      discount = Math.min(subtotal, state.activePromo.value);
    }
  }

  const total = Math.max(0, subtotal - discount);
  return { subtotal, discount, total, totalItems };
}

function saveCartAndRender() {
  writeStorage(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function renderCart() {
  const { subtotal, discount, total, totalItems } = calculateCartTotals();

  els.cartBadge.textContent = totalItems;
  els.cartBadge.hidden = totalItems === 0;
  els.cartItemSummary.textContent = `${totalItems} barang di keranjang`;

  if (state.cart.length === 0) {
    els.cartEmptyState.hidden = false;
    els.cartFilledContent.hidden = true;
    els.cartFooter.hidden = true;
    if (state.checkoutStep) setCheckoutStep(false);
    return;
  }

  els.cartEmptyState.hidden = true;
  els.cartFilledContent.hidden = false;
  els.cartFooter.hidden = false;

  els.cartItemsList.innerHTML = '';
  state.cart.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = 'cart-item';
    li.innerHTML = `
      <img src="${item.gambar}" alt="${item.nama}" class="cart-item-img" />
      <div class="cart-item-info">
        <div class="cart-item-head">
          <span class="cart-item-title">${item.nama}</span>
          <button type="button" class="cart-remove-btn" data-remove-cart="${index}" aria-label="Hapus ${item.nama}">
            <i class="fa-regular fa-trash-can"></i>
          </button>
        </div>
        <span class="cart-item-variant">Varian: ${item.variant}</span>
        <div class="cart-item-bottom">
          <span class="cart-item-price">${formatRupiah(item.price * item.qty)}</span>
          <div class="qty-mini">
            <button type="button" data-cart-minus="${index}" aria-label="Kurangi jumlah"><i class="fa-solid fa-minus"></i></button>
            <span>${item.qty}</span>
            <button type="button" data-cart-plus="${index}" aria-label="Tambah jumlah"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
      </div>
    `;
    els.cartItemsList.appendChild(li);
  });

  // Promo UI
  if (state.activePromo) {
    els.promoAppliedRow.hidden = false;
    els.appliedPromoLabel.textContent = state.activePromo.label;
    els.promoInput.value = state.activePromo.code;
  } else {
    els.promoAppliedRow.hidden = true;
  }

  els.cartSubtotal.textContent = formatRupiah(subtotal);
  if (discount > 0) {
    els.cartDiscountRow.hidden = false;
    els.cartDiscount.textContent = `- ${formatRupiah(discount)}`;
  } else {
    els.cartDiscountRow.hidden = true;
  }
  els.cartTotal.textContent = formatRupiah(total);

  // Mini summary di form checkout
  els.checkoutSummaryTotal.textContent = formatRupiah(total);
  els.checkoutSummaryCount.textContent = `${totalItems} barang`;
}

function applyPromoCode() {
  const code = els.promoInput.value.trim().toUpperCase();
  if (!code) {
    showToast('Masukkan kode promo terlebih dahulu.', 'error');
    return;
  }

  const promo = PROMO_CODES[code];
  if (!promo) {
    showToast(`Kode promo "${code}" tidak valid atau sudah berakhir.`, 'error');
    return;
  }

  state.activePromo = promo;
  writeStorage(STORAGE_KEYS.PROMO, promo);
  renderCart();
  showToast(`Kode promo ${promo.code} berhasil diterapkan!`);
}

function removePromoCode() {
  state.activePromo = null;
  els.promoInput.value = '';
  writeStorage(STORAGE_KEYS.PROMO, null);
  renderCart();
  showToast('Kode promo dilepas.', 'info');
}

function openCartDrawer() {
  els.cartBackdrop.hidden = false;
  els.cartDrawer.classList.add('open');
  els.cartDrawer.setAttribute('aria-hidden', 'false');
  updateBodyScrollLock();
}

function closeCartDrawer() {
  els.cartDrawer.classList.remove('open');
  els.cartDrawer.setAttribute('aria-hidden', 'true');
  els.cartBackdrop.hidden = true;
  setCheckoutStep(false);
  updateBodyScrollLock();
}

function setCheckoutStep(isCheckout) {
  state.checkoutStep = isCheckout;
  els.cartStepView.hidden = isCheckout;
  els.checkoutStepView.hidden = !isCheckout;
  els.backToCartBtn.hidden = !isCheckout;
  els.cartDrawerTitle.textContent = isCheckout ? 'Data Pengiriman & Bayar' : 'Keranjang Belanja';
}

/* =========================================================
   12. VALIDASI CHECKOUT, NOMOR PESANAN & WHATSAPP
   ========================================================= */
function generateOrderNumber() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const datePart = `${y}${m}${d}`;
  const prefix = `ORD-${datePart}-`;

  const todayOrders = state.orderHistory.filter((ord) => ord.orderNumber.startsWith(prefix));
  const nextSeq = String(todayOrders.length + 1).padStart(2, '0');
  return `${prefix}${nextSeq}`;
}

function clearFormErrors() {
  els.checkoutForm.querySelectorAll('.form-group').forEach((g) => g.classList.remove('invalid'));
  els.checkoutForm.querySelectorAll('.error-msg').forEach((e) => (e.textContent = ''));
}

function setFieldError(inputEl, errorElId, message) {
  const group = inputEl.closest('.form-group');
  if (group) group.classList.add('invalid');
  const errEl = document.getElementById(errorElId);
  if (errEl) errEl.textContent = message;
}

function validateCheckoutForm() {
  clearFormErrors();
  let isValid = true;

  const name = els.buyerName.value.trim();
  const phone = els.buyerPhone.value.trim();
  const address = els.buyerAddress.value.trim();
  const shipping = els.shippingMethod.value;
  const payment = els.paymentMethod.value;

  if (name.length < 2) {
    setFieldError(els.buyerName, 'errBuyerName', 'Nama pembeli wajib diisi.');
    isValid = false;
  }

  const digits = phone.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 15) {
    setFieldError(els.buyerPhone, 'errBuyerPhone', 'Masukkan nomor WhatsApp yang valid (9-15 digit).');
    isValid = false;
  }

  if (address.length < 10) {
    setFieldError(els.buyerAddress, 'errBuyerAddress', 'Alamat lengkap minimal 10 karakter.');
    isValid = false;
  }

  if (!shipping) {
    setFieldError(els.shippingMethod, 'errShippingMethod', 'Pilih metode pengiriman.');
    isValid = false;
  }

  if (!payment) {
    setFieldError(els.paymentMethod, 'errPaymentMethod', 'Pilih metode pembayaran.');
    isValid = false;
  }

  return isValid;
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  if (state.cart.length === 0) {
    showToast('Keranjang masih kosong.', 'error');
    return;
  }

  if (!validateCheckoutForm()) {
    showToast('Mohon lengkapi data checkout yang wajib diisi.', 'error');
    return;
  }

  const { subtotal, discount, total } = calculateCartTotals();
  const orderNumber = generateOrderNumber();
  const timestamp = new Date().toISOString();

  const orderRecord = {
    orderNumber,
    tanggal: timestamp,
    pembeli: {
      nama: els.buyerName.value.trim(),
      whatsapp: els.buyerPhone.value.trim(),
      alamat: els.buyerAddress.value.trim(),
      pengiriman: els.shippingMethod.value,
      pembayaran: els.paymentMethod.value,
      catatan: els.orderNotes.value.trim() || '-',
    },
    items: state.cart.map((item) => ({
      id: item.id,
      nama: item.nama,
      variant: item.variant,
      qty: item.qty,
      price: item.price,
    })),
    promoCode: state.activePromo ? state.activePromo.code : null,
    subtotal,
    discount,
    total,
  };

  // Simpan ke Riwayat Pesanan (localStorage)
  state.orderHistory.unshift(orderRecord);
  writeStorage(STORAGE_KEYS.HISTORY, state.orderHistory);
  renderHistoryBadge();

  // Susun pesan WhatsApp yang rapi
  const itemLines = orderRecord.items
    .map(
      (item, idx) =>
        `${idx + 1}. ${item.nama} (${item.variant}) x${item.qty} = ${formatRupiah(item.price * item.qty)}`
    )
    .join('\n');

  const promoLine = orderRecord.promoCode
    ? `\nDiskon (${orderRecord.promoCode}): -${formatRupiah(orderRecord.discount)}`
    : '';

  const message =
    `Halo *${STORE_NAME}*, saya ingin memesan:\n\n` +
    `*No. Pesanan:* ${orderRecord.orderNumber}\n` +
    `*Nama:* ${orderRecord.pembeli.nama}\n` +
    `*No. WA:* ${orderRecord.pembeli.whatsapp}\n` +
    `*Alamat:* ${orderRecord.pembeli.alamat}\n\n` +
    `*Daftar Barang:*\n${itemLines}\n\n` +
    `Subtotal: ${formatRupiah(orderRecord.subtotal)}` +
    `${promoLine}\n` +
    `*Total Bayar: ${formatRupiah(orderRecord.total)}*\n\n` +
    `*Pengiriman:* ${orderRecord.pembeli.pengiriman}\n` +
    `*Metode Bayar:* ${orderRecord.pembeli.pembayaran}\n` +
    `*Catatan:* ${orderRecord.pembeli.catatan}\n\n` +
    `Mohon info total ongkir / konfirmasinya. Terima kasih!`;

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  // Reset keranjang & form
  state.cart = [];
  state.activePromo = null;
  writeStorage(STORAGE_KEYS.PROMO, null);
  saveCartAndRender();
  els.checkoutForm.reset();
  clearFormErrors();
  closeCartDrawer();

  showToast(`Pesanan ${orderNumber} tersimpan! Mengarahkan ke WhatsApp...`);
  window.open(waUrl, '_blank', 'noopener,noreferrer');
}

/* =========================================================
   13. MODAL RIWAYAT PESANAN
   ========================================================= */
function renderHistoryBadge() {
  const count = state.orderHistory.length;
  els.historyBadge.textContent = count;
  els.historyBadge.hidden = count === 0;
}

function openHistoryModal() {
  renderHistoryList();
  els.historyModalBackdrop.hidden = false;
  updateBodyScrollLock();
}

function closeHistoryModal() {
  els.historyModalBackdrop.hidden = true;
  updateBodyScrollLock();
}

function renderHistoryList() {
  els.historyList.innerHTML = '';

  if (state.orderHistory.length === 0) {
    els.historyEmptyState.hidden = false;
    els.historyModalFooter.hidden = true;
    return;
  }

  els.historyEmptyState.hidden = true;
  els.historyModalFooter.hidden = false;

  const dateFmt = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  state.orderHistory.forEach((order) => {
    const card = document.createElement('div');
    card.className = 'history-card';

    const itemsHtml = order.items
      .map(
        (item) => `
          <li>
            <span>${item.nama} <small>(${item.variant})</small> &times; ${item.qty}</span>
            <strong>${formatRupiah(item.price * item.qty)}</strong>
          </li>
        `
      )
      .join('');

    card.innerHTML = `
      <div class="history-card-top">
        <span class="order-id">${order.orderNumber}</span>
        <span class="order-date">${dateFmt.format(new Date(order.tanggal))}</span>
      </div>
      <ul class="history-items">${itemsHtml}</ul>
      <div class="history-card-bottom">
        <span>${order.pembeli.pengiriman} &bull; ${order.pembeli.pembayaran}</span>
        <strong>Total: ${formatRupiah(order.total)}</strong>
      </div>
    `;

    els.historyList.appendChild(card);
  });
}

function clearOrderHistory() {
  state.orderHistory = [];
  writeStorage(STORAGE_KEYS.HISTORY, []);
  renderHistoryBadge();
  renderHistoryList();
  showToast('Riwayat pesanan telah dihapus.', 'info');
}

/* =========================================================
   14. FAQ ACCORDION & EVENT LISTENERS
   ========================================================= */
function setupFloatingWhatsApp() {
  const defaultMsg = `Halo ${STORE_NAME}, saya ingin bertanya mengenai produk UMKM.`;
  els.floatingWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(defaultMsg)}`;
}

function bindEvents() {
  // Theme toggle
  els.themeToggleBtn.addEventListener('click', () => {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(`Mode ${next === 'dark' ? 'Gelap' : 'Terang'} diaktifkan.`, 'info');
  });

  // Salin kode promo dari banner atas
  els.copyPromoBtn.addEventListener('click', async () => {
    const code = 'UMKM10';
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(code);
      }
      els.promoInput.value = code;
      showToast(`Kode promo ${code} disalin! Gunakan di keranjang.`);
    } catch {
      els.promoInput.value = code;
      showToast(`Gunakan kode promo ${code} di keranjang!`, 'info');
    }
  });

  // Mobile Menu Drawer
  els.mobileMenuBtn.addEventListener('click', () => {
    const isHidden = els.mobileDrawer.hidden;
    els.mobileDrawer.hidden = !isHidden;
    els.mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });

  els.mobileDrawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      els.mobileDrawer.hidden = true;
      els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Live Search (Desktop + Mobile sync)
  const handleSearch = (value) => {
    state.searchQuery = value;
    els.searchInput.value = value;
    els.mobileSearchInput.value = value;
    els.clearSearchBtn.hidden = value.length === 0;
    renderProducts();
  };

  els.searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
  els.mobileSearchInput.addEventListener('input', (e) => handleSearch(e.target.value));

  els.clearSearchBtn.addEventListener('click', () => {
    handleSearch('');
    els.searchInput.focus();
  });

  // Filter Kategori
  els.categoryFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    state.activeCategory = btn.dataset.category;
    els.categoryFilters.querySelectorAll('.filter-btn').forEach((el) => {
      const active = el === btn;
      el.classList.toggle('active', active);
      el.setAttribute('aria-selected', String(active));
    });
    renderProducts();
  });

  // Sort Dropdown
  els.sortSelect.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // Reset Filter
  els.resetFilterBtn.addEventListener('click', () => {
    state.activeCategory = 'Semua';
    state.sortBy = 'terbaru';
    els.sortSelect.value = 'terbaru';
    els.categoryFilters.querySelectorAll('.filter-btn').forEach((el) => {
      const isAll = el.dataset.category === 'Semua';
      el.classList.toggle('active', isAll);
      el.setAttribute('aria-selected', String(isAll));
    });
    handleSearch('');
  });

  // Product Grid Delegation (Buka Modal Detail atau Beli Cepat)
  els.productGrid.addEventListener('click', (e) => {
    const quickAddBtn = e.target.closest('[data-quick-add]');
    if (quickAddBtn) {
      const id = quickAddBtn.dataset.quickAdd;
      const product = PRODUCTS.find((p) => p.id === id);
      if (product) addToCart(product.id, product.varian[0], 1);
      return;
    }

    const detailTrigger = e.target.closest('[data-open-detail]');
    if (detailTrigger) {
      openProductModal(detailTrigger.dataset.openDetail);
    }
  });

  // Modal Detail Produk Controls
  els.closeProductModal.addEventListener('click', closeProductModal);
  els.productModalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.productModalBackdrop) closeProductModal();
  });

  els.modalQtyMinus.addEventListener('click', () => {
    if (state.modalQty > 1) {
      state.modalQty -= 1;
      syncModalQtyUI();
    }
  });

  els.modalQtyPlus.addEventListener('click', () => {
    if (state.modalProduct && state.modalQty < state.modalProduct.stok) {
      state.modalQty += 1;
      syncModalQtyUI();
    }
  });

  els.modalAddToCartBtn.addEventListener('click', () => {
    if (!state.modalProduct) return;
    const ok = addToCart(state.modalProduct.id, state.selectedVariant, state.modalQty);
    if (ok) closeProductModal();
  });

  // Cart Drawer Controls
  els.cartToggleBtn.addEventListener('click', openCartDrawer);
  els.closeCartBtn.addEventListener('click', closeCartDrawer);
  els.cartBackdrop.addEventListener('click', closeCartDrawer);
  els.browseProductsBtn.addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('produk').scrollIntoView({ behavior: 'smooth' });
  });

  els.clearCartBtn.addEventListener('click', clearCart);

  els.cartItemsList.addEventListener('click', (e) => {
    const minusBtn = e.target.closest('[data-cart-minus]');
    if (minusBtn) {
      updateCartItemQty(Number(minusBtn.dataset.cartMinus), -1);
      return;
    }
    const plusBtn = e.target.closest('[data-cart-plus]');
    if (plusBtn) {
      updateCartItemQty(Number(plusBtn.dataset.cartPlus), 1);
      return;
    }
    const removeBtn = e.target.closest('[data-remove-cart]');
    if (removeBtn) {
      removeCartItem(Number(removeBtn.dataset.removeCart));
    }
  });

  els.applyPromoBtn.addEventListener('click', applyPromoCode);
  els.promoInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyPromoCode();
    }
  });
  els.removePromoBtn.addEventListener('click', removePromoCode);

  els.proceedCheckoutBtn.addEventListener('click', () => setCheckoutStep(true));
  els.backToCartBtn.addEventListener('click', () => setCheckoutStep(false));
  els.checkoutForm.addEventListener('submit', handleCheckoutSubmit);

  // Order History Modal
  els.historyBtn.addEventListener('click', openHistoryModal);
  els.closeHistoryModal.addEventListener('click', closeHistoryModal);
  els.historyModalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.historyModalBackdrop) closeHistoryModal();
  });
  els.clearHistoryBtn.addEventListener('click', clearOrderHistory);

  // FAQ Accordion
  els.faqList.addEventListener('click', (e) => {
    const questionBtn = e.target.closest('.faq-question');
    if (!questionBtn) return;

    const item = questionBtn.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const willOpen = !item.classList.contains('open');

    // Tutup item lain agar rapi
    els.faqList.querySelectorAll('.faq-item').forEach((other) => {
      other.classList.remove('open');
      other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      other.querySelector('.faq-answer').style.maxHeight = null;
    });

    if (willOpen) {
      item.classList.add('open');
      questionBtn.setAttribute('aria-expanded', 'true');
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });

  // Tutup modal/drawer dengan tombol Escape
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!els.productModalBackdrop.hidden) closeProductModal();
    if (!els.historyModalBackdrop.hidden) closeHistoryModal();
    if (els.cartDrawer.classList.contains('open')) closeCartDrawer();
  });
}

/* =========================================================
   15. INISIALISASI APLIKASI
   ========================================================= */
function init() {
  initTheme();
  state.cart = readStorage(STORAGE_KEYS.CART, []);
  state.activePromo = readStorage(STORAGE_KEYS.PROMO, null);
  state.orderHistory = readStorage(STORAGE_KEYS.HISTORY, []);

  setupFloatingWhatsApp();
  renderProducts();
  renderCart();
  renderHistoryBadge();
  bindEvents();
}

document.addEventListener('DOMContentLoaded', init);

