/* ─────────────────────────────
   PRODUCT DATA
───────────────────────────── */
const PRODUCTS = [
  // Electronics
  { id:1, name:'Sony WH-1000XM5 Headphones', cat:'electronics', price:279, originalPrice:349, rating:4.8, reviews:2341, img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', badge:'hot', inStock:true, desc:'Industry-leading noise canceling with Auto NC Optimizer. Up to 30-hour battery life. Multipoint Bluetooth connection for two devices.', brand:'Sony', sizes:[], colors:['Black','Silver'] },
  { id:2, name:'MacBook Air M3 Laptop', cat:'electronics', price:1099, originalPrice:1299, rating:4.9, reviews:876, img:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80', badge:'new', inStock:true, desc:'Supercharged by the M3 chip. Up to 18 hours battery life. 15.3-inch Liquid Retina display.', brand:'Apple', sizes:[], colors:['Midnight','Starlight','Silver'] },
  { id:3, name:'Samsung 4K OLED Monitor', cat:'electronics', price:799, originalPrice:999, rating:4.7, reviews:432, img:'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80', badge:'sale', inStock:true, desc:'27-inch 4K OLED panel with 0.1ms response time and 144Hz refresh rate.', brand:'Samsung', sizes:[], colors:['Black'] },
  { id:4, name:'iPhone 15 Pro Max', cat:'electronics', price:1199, originalPrice:null, rating:4.8, reviews:5623, img:'https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=500&q=80', badge:'hot', inStock:true, desc:'Titanium design. A17 Pro chip. 48MP main camera with 5x telephoto zoom.', brand:'Apple', sizes:[], colors:['Natural Titanium','Black Titanium','Blue Titanium'] },
  { id:5, name:'iPad Pro 12.9" M4', cat:'electronics', price:899, originalPrice:1099, rating:4.7, reviews:1203, img:'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&q=80', badge:'sale', inStock:false, desc:'Thinnest Apple product ever. Ultra Retina XDR display with ProMotion.', brand:'Apple', sizes:[], colors:['Space Black','Silver'] },
  { id:6, name:'DJI Mini 4 Pro Drone', cat:'electronics', price:759, originalPrice:899, rating:4.6, reviews:345, img:'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500&q=80', badge:'new', inStock:true, desc:'4K/60fps video. Omnidirectional obstacle sensing. Up to 34 min flight time.', brand:'DJI', sizes:[], colors:['Gray'] },
  { id:7, name:'Canon EOS R50 Camera', cat:'electronics', price:679, originalPrice:799, rating:4.7, reviews:892, img:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80', badge:null, inStock:true, desc:'24.2MP APS-C sensor. Dual Pixel CMOS AF II. Perfect for content creators.', brand:'Canon', sizes:[], colors:['Black','White'] },
  { id:8, name:'Bose QuietComfort Earbuds', cat:'electronics', price:199, originalPrice:249, rating:4.5, reviews:2109, img:'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80', badge:'sale', inStock:true, desc:'World-class noise cancellation in a true wireless earbud. 6-hour battery + 12-hour case.', brand:'Bose', sizes:[], colors:['Triple Black','Soapstone'] },

  // Fashion
  { id:9, name:'Premium Leather Jacket', cat:'fashion', price:289, originalPrice:389, rating:4.6, reviews:445, img:'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80', badge:'sale', inStock:true, desc:'Full-grain leather biker jacket with quilted lining. Timeless silhouette. Zip cuffs and asymmetric front zip closure.', brand:'Zara', sizes:['XS','S','M','L','XL'], colors:['Black','Brown'] },
  { id:10, name:'Classic White Sneakers', cat:'fashion', price:89, originalPrice:119, rating:4.7, reviews:3201, img:'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80', badge:'hot', inStock:true, desc:'Minimalist leather sneakers with cushioned insole. All-day comfort.', brand:'Nike', sizes:['38','39','40','41','42','43','44','45'], colors:['White','Black'] },
  { id:11, name:'Oversized Hoodie', cat:'fashion', price:65, originalPrice:85, rating:4.8, reviews:6782, img:'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=500&q=80', badge:'hot', inStock:true, desc:'400gsm cotton fleece. Dropped shoulders, kangaroo pocket, ribbed cuffs.', brand:'H&M', sizes:['XS','S','M','L','XL','XXL'], colors:['Black','Grey','Cream','Navy'] },
  { id:12, name:'Slim Fit Chinos', cat:'fashion', price:79, originalPrice:null, rating:4.5, reviews:1204, img:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=80', badge:'new', inStock:true, desc:'Stretch cotton blend for all-day comfort. Modern slim fit with tapered leg.', brand:'Uniqlo', sizes:['28','30','32','34','36'], colors:['Khaki','Navy','Olive','Black'] },
  { id:13, name:'Running Shoes Pro', cat:'fashion', price:129, originalPrice:159, rating:4.7, reviews:2890, img:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&q=80', badge:null, inStock:true, desc:'Responsive cushioning with breathable mesh upper. Perfect for daily training.', brand:'Adidas', sizes:['38','39','40','41','42','43','44'], colors:['Black/White','Blue/White','Red/Black'] },
  { id:14, name:'Luxury Silk Dress', cat:'fashion', price:195, originalPrice:260, rating:4.6, reviews:567, img:'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&q=80', badge:'sale', inStock:true, desc:'100% pure silk midi dress. Elegant drape with adjustable waist tie.', brand:'Zara', sizes:['XS','S','M','L'], colors:['Ivory','Black','Burgundy'] },
  { id:15, name:'Classic Denim Jacket', cat:'fashion', price:99, originalPrice:130, rating:4.5, reviews:1893, img:'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500&q=80', badge:null, inStock:false, desc:'Rigid denim construction with chest pockets. Unisex fit, vintage wash.', brand:'Levi\'s', sizes:['XS','S','M','L','XL'], colors:['Light Wash','Dark Wash','Black'] },
  { id:16, name:'Designer Sunglasses', cat:'fashion', price:149, originalPrice:199, rating:4.8, reviews:934, img:'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80', badge:'hot', inStock:true, desc:'UV400 polarized lenses. Lightweight acetate frame. Includes case and cloth.', brand:'Ray-Ban', sizes:[], colors:['Tortoise','Black','Brown'] },

  // Home
  { id:17, name:'Minimalist Desk Lamp', cat:'home', price:79, originalPrice:99, rating:4.7, reviews:1567, img:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80', badge:'new', inStock:true, desc:'Adjustable arm with touch-sensitive dimmer. USB charging port built-in.', brand:'IKEA', sizes:[], colors:['Black','White','Gold'] },
  { id:18, name:'Ceramic Coffee Mug Set', cat:'home', price:45, originalPrice:60, rating:4.6, reviews:2341, img:'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80', badge:null, inStock:true, desc:'Set of 4 handcrafted ceramic mugs. 350ml capacity. Dishwasher safe.', brand:'Anthropologie', sizes:[], colors:['Sand','Sage','Terracotta'] },
  { id:19, name:'Linen Throw Blanket', cat:'home', price:89, originalPrice:null, rating:4.8, reviews:892, img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80', badge:'new', inStock:true, desc:'100% pre-washed linen. Lightweight yet warm. 130x170cm.', brand:'H&M Home', sizes:[], colors:['Natural','Stone','Dusty Pink'] },
  { id:20, name:'Monstera Plant + Pot', cat:'home', price:55, originalPrice:75, rating:4.9, reviews:3456, img:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&q=80', badge:'hot', inStock:true, desc:'Large Monstera Deliciosa in a handmade terracotta pot. 60-80cm tall.', brand:'The Sill', sizes:[], colors:['Terracotta','White','Black'] },
  { id:21, name:'Scented Soy Candle Set', cat:'home', price:38, originalPrice:50, rating:4.7, reviews:4521, img:'https://images.unsplash.com/photo-1602607144535-13f14f14b3c2?w=500&q=80', badge:'sale', inStock:true, desc:'Set of 3 hand-poured soy wax candles. 40-hour burn time each. Fragrance-free option available.', brand:'Boy Smells', sizes:[], colors:['White'] },
  { id:22, name:'Bamboo Kitchen Organizer', cat:'home', price:49, originalPrice:65, rating:4.5, reviews:1234, img:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80', badge:null, inStock:true, desc:'5-piece expandable drawer organizer. Eco-friendly bamboo construction.', brand:'OXO', sizes:[], colors:['Natural'] },
  { id:23, name:'Memory Foam Pillow', cat:'home', price:69, originalPrice:89, rating:4.6, reviews:2780, img:'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&q=80', badge:'sale', inStock:false, desc:'Ergonomic cervical support. CertiPUR-US certified foam. Removable bamboo cover.', brand:'Coop', sizes:['Standard','King'], colors:['White'] },

  // Sports
  { id:24, name:'Yoga Mat Pro', cat:'sports', price:68, originalPrice:89, rating:4.8, reviews:5670, img:'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&q=80', badge:'hot', inStock:true, desc:'6mm thickness with alignment lines. Non-slip surface, carrying strap included.', brand:'Lululemon', sizes:[], colors:['Black','Purple','Teal'] },
  { id:25, name:'Smart Water Bottle', cat:'sports', price:45, originalPrice:59, rating:4.6, reviews:1890, img:'https://images.unsplash.com/photo-1570831739435-6601aa3fa4fb?w=500&q=80', badge:'new', inStock:true, desc:'Temperature display. 24-hour cold, 12-hour hot. BPA-free stainless steel.', brand:'Hydro Flask', sizes:['500ml','750ml','1L'], colors:['Black','White','Blue','Red'] },
  { id:26, name:'Resistance Band Set', cat:'sports', price:32, originalPrice:45, rating:4.7, reviews:8901, img:'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500&q=80', badge:'sale', inStock:true, desc:'Set of 5 resistance levels. Anti-snap latex. Includes door anchor and handles.', brand:'TheraBand', sizes:[], colors:['Multi'] },
  { id:27, name:'Cycling Helmet', cat:'sports', price:89, originalPrice:119, rating:4.6, reviews:567, img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80', badge:null, inStock:true, desc:'MIPS technology. 18 ventilation channels. Adjustable fit system.', brand:'Giro', sizes:['S','M','L'], colors:['Matte Black','White','Red'] },
  { id:28, name:'Jump Rope Speed', cat:'sports', price:29, originalPrice:null, rating:4.5, reviews:3421, img:'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=500&q=80', badge:'new', inStock:true, desc:'Ball bearing handles. Adjustable length. Suitable for all skill levels.', brand:'Crossrope', sizes:[], colors:['Black','Blue'] },
  { id:29, name:'Running GPS Watch', cat:'sports', price:249, originalPrice:329, rating:4.7, reviews:2345, img:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80', badge:'sale', inStock:true, desc:'Built-in GPS, heart rate, sleep tracking. 14-day battery life.', brand:'Garmin', sizes:[], colors:['Black','Blue','Orange'] },
  { id:30, name:'Basketball Shoes', cat:'sports', price:135, originalPrice:175, rating:4.6, reviews:1234, img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', badge:null, inStock:false, desc:'Responsive Zoom Air cushioning. High-ankle support. Non-marking rubber outsole.', brand:'Nike', sizes:['40','41','42','43','44','45'], colors:['Black/Gold','White/Red'] },

  // Beauty
  { id:31, name:'Vitamin C Face Serum', cat:'beauty', price:48, originalPrice:65, rating:4.8, reviews:7823, img:'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80', badge:'hot', inStock:true, desc:'20% L-Ascorbic Acid. Brightening + anti-aging. Dermatologist tested.', brand:'Skinceuticals', sizes:['30ml','50ml'], colors:[] },
  { id:32, name:'Facial Jade Roller', cat:'beauty', price:35, originalPrice:50, rating:4.6, reviews:4521, img:'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500&q=80', badge:null, inStock:true, desc:'100% natural jade stone. Reduces puffiness, improves circulation.', brand:'Mount Lai', sizes:[], colors:['Green','Rose Quartz'] },
  { id:33, name:'Hair Care Gift Set', cat:'beauty', price:75, originalPrice:99, rating:4.7, reviews:2109, img:'https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=500&q=80', badge:'sale', inStock:true, desc:'Shampoo + conditioner + hair mask. Sulfate-free, color-safe formula.', brand:'Olaplex', sizes:[], colors:[] },
  { id:34, name:'Perfume Eau de Parfum', cat:'beauty', price:125, originalPrice:160, rating:4.8, reviews:1567, img:'https://images.unsplash.com/photo-1541643600914-78b084683702?w=500&q=80', badge:'hot', inStock:true, desc:'Woody floral fragrance. Top notes: bergamot & rose. Base: sandalwood & musk. 50ml.', brand:'Jo Malone', sizes:['30ml','50ml','100ml'], colors:[] },
  { id:35, name:'LED Face Mask', cat:'beauty', price:189, originalPrice:249, rating:4.5, reviews:834, img:'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=500&q=80', badge:'new', inStock:true, desc:'7 light therapy modes. Anti-aging, acne-fighting, and skin rejuvenation.', brand:'Dr. Dennis Gross', sizes:[], colors:['White'] },
  { id:36, name:'Eyeshadow Palette', cat:'beauty', price:52, originalPrice:68, rating:4.7, reviews:5678, img:'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&q=80', badge:null, inStock:true, desc:'18 highly-pigmented shades. Matte, shimmer, and glitter finishes. Cruelty-free.', brand:'Urban Decay', sizes:[], colors:['Neutral','Smoky','Colorful'] },
];

const FLASH_DEAL_IDS = [1, 2, 31, 24];
const BRANDS = ['Apple','Sony','Nike','Adidas','Levi\'s','Zara'];

/* ─────────────────────────────
   STATE
───────────────────────────── */
let cart = JSON.parse(localStorage.getItem('shopsphere_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('shopsphere_wishlist') || '[]');
let currentCat = 'all';
let currentView = 'grid';
let filteredProducts = [...PRODUCTS];
let selectedSize = null;
let selectedColor = null;
let modalQty = 1;
let modalProductId = null;

/* ─────────────────────────────
   PERSISTENCE
───────────────────────────── */
function saveCart() { localStorage.setItem('shopsphere_cart', JSON.stringify(cart)); }
function saveWishlist() { localStorage.setItem('shopsphere_wishlist', JSON.stringify(wishlist)); }

/* ─────────────────────────────
   INIT
───────────────────────────── */
function init() {
  setupPromoBanner();
  setupNavbarScroll();
  setupSearch();
  setupNavCats();
  buildRatingFilters();
  buildBrandFilters();
  buildFlashDeals();
  startFlashCountdown();
  updateCartUI();
  updateWishlistUI();
  setupHeroTilt();
  setupScrollAnimations();

  renderSkeletons(8);
  setTimeout(() => {
    renderProducts(PRODUCTS);
  }, 600);
}

/* ─────────────────────────────
   PROMO BANNER
───────────────────────────── */
function setupPromoBanner() {
  const banner = document.getElementById('promoBanner');
  if (localStorage.getItem('shopsphere_promo_dismissed') === 'true') {
    banner.classList.add('hidden');
  }
}
function dismissPromo() {
  document.getElementById('promoBanner').classList.add('hidden');
  localStorage.setItem('shopsphere_promo_dismissed', 'true');
}

/* ─────────────────────────────
   NAVBAR SCROLL
───────────────────────────── */
function setupNavbarScroll() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  });
}

/* ─────────────────────────────
   MOBILE MENU
───────────────────────────── */
function toggleMobileMenu() {
  document.getElementById('mobileDrawer').classList.toggle('open');
  document.getElementById('mobileDrawerOverlay').classList.toggle('open');
}
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.mobile-drawer-link').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mobile-drawer-link').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterByCategory(btn.dataset.cat);
      toggleMobileMenu();
    });
  });
});

/* ─────────────────────────────
   SEARCH
───────────────────────────── */
function setupSearch() {
  const input = document.getElementById('searchInput');
  const clear = document.getElementById('searchClear');
  input.addEventListener('input', () => {
    clear.style.display = input.value ? 'block' : 'none';
    applyFilters();
  });
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  document.getElementById('searchClear').style.display = 'none';
  applyFilters();
}

/* ─────────────────────────────
   NAV CATS
───────────────────────────── */
function setupNavCats() {
  document.querySelectorAll('.nav-cat').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-cat').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterByCategory(btn.dataset.cat);
    });
  });
}

/* ─────────────────────────────
   CATEGORY FILTER
───────────────────────────── */
function filterByCategory(cat, pillEl) {
  currentCat = cat;

  document.querySelectorAll('.cat-pill').forEach(p => {
    p.classList.toggle('active', p.dataset.cat === cat);
  });
  document.querySelectorAll('.nav-cat').forEach(p => {
    p.classList.toggle('active', p.dataset.cat === cat);
  });
  document.querySelectorAll('.mobile-drawer-link').forEach(p => {
    p.classList.toggle('active', p.dataset.cat === cat);
  });

  applyFilters();
  document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ─────────────────────────────
   FILTER SIDEBAR: RATING + BRAND
───────────────────────────── */
function buildRatingFilters() {
  const el = document.getElementById('ratingFilters');
  el.innerHTML = [4, 3, 2].map(r => `
    <label class="filter-check">
      <input type="checkbox" value="${r}" onchange="applyFilters()"/>
      <span class="stars-mini">${'★'.repeat(r)}${'☆'.repeat(5 - r)}</span> &amp; above
    </label>`).join('');
}

function buildBrandFilters() {
  const el = document.getElementById('brandFilters');
  el.innerHTML = BRANDS.map(b => `
    <label class="filter-check">
      <input type="checkbox" value="${b}" onchange="applyFilters()"/> ${b}
    </label>`).join('');
}

function toggleFilterGroup(btn) {
  btn.closest('.filter-group').classList.toggle('collapsed');
}

/* ─────────────────────────────
   MOBILE FILTERS SHEET
───────────────────────────── */
function openMobileFilters() {
  document.getElementById('filterSidebar').classList.add('mobile-open');
  document.getElementById('mobileFiltersOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileFilters() {
  document.getElementById('filterSidebar').classList.remove('mobile-open');
  document.getElementById('mobileFiltersOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ─────────────────────────────
   APPLY ALL FILTERS
───────────────────────────── */
function applyFilters() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const priceMin = parseFloat(document.getElementById('priceMin').value) || 0;
  const priceMax = parseFloat(document.getElementById('priceMax').value) || Infinity;
  const rangeMax = parseFloat(document.getElementById('priceRange').value) || 1500;
  const inStockOnly = document.getElementById('inStockOnly').checked;
  const sortVal = document.getElementById('sortSelect').value;

  const ratingBoxes = [...document.querySelectorAll('#ratingFilters input:checked')];
  const minRating = ratingBoxes.length > 0 ? Math.min(...ratingBoxes.map(b => parseFloat(b.value))) : 0;

  const brandBoxes = [...document.querySelectorAll('#brandFilters input:checked')].map(b => b.value);

  let results = PRODUCTS.filter(p => {
    if (currentCat !== 'all' && p.cat !== currentCat) return false;
    if (search && !p.name.toLowerCase().includes(search) && !p.brand.toLowerCase().includes(search)) return false;
    if (p.price < priceMin) return false;
    if (priceMax !== Infinity && p.price > priceMax) return false;
    if (p.price > rangeMax) return false;
    if (minRating > 0 && p.rating < minRating) return false;
    if (inStockOnly && !p.inStock) return false;
    if (brandBoxes.length > 0 && !brandBoxes.includes(p.brand)) return false;
    return true;
  });

  if (sortVal === 'price-low') results.sort((a,b) => a.price - b.price);
  else if (sortVal === 'price-high') results.sort((a,b) => b.price - a.price);
  else if (sortVal === 'rating') results.sort((a,b) => b.rating - a.rating);
  else if (sortVal === 'newest') results.sort((a,b) => b.id - a.id);

  filteredProducts = results;
  renderProducts(results);
}

function clearFilters() {
  currentCat = 'all';
  document.getElementById('searchInput').value = '';
  document.getElementById('searchClear').style.display = 'none';
  document.getElementById('priceMin').value = '';
  document.getElementById('priceMax').value = '';
  document.getElementById('priceRange').value = 1500;
  document.getElementById('rangeVal').textContent = '1500';
  document.getElementById('inStockOnly').checked = false;
  document.getElementById('sortSelect').value = 'default';
  document.querySelectorAll('#ratingFilters input').forEach(i => i.checked = false);
  document.querySelectorAll('#brandFilters input').forEach(i => i.checked = false);
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('active', p.dataset.cat === 'all'));
  document.querySelectorAll('.nav-cat').forEach(p => p.classList.toggle('active', p.dataset.cat === 'all'));
  document.querySelectorAll('.mobile-drawer-link').forEach(p => p.classList.toggle('active', p.dataset.cat === 'all'));
  applyFilters();
}

function resetFilters() { clearFilters(); }

function syncPriceRange(val) {
  document.getElementById('rangeVal').textContent = val;
  applyFilters();
}

/* ─────────────────────────────
   SKELETON LOADING
───────────────────────────── */
function renderSkeletons(count) {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = Array.from({ length: count }).map(() => `
    <div class="skeleton-card">
      <div class="skeleton-img"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line short"></div>
    </div>`).join('');
}

/* ─────────────────────────────
   RENDER PRODUCTS
───────────────────────────── */
function renderProducts(products) {
  const grid = document.getElementById('productGrid');
  const noResults = document.getElementById('noResults');
  const count = document.getElementById('resultsCount');

  count.textContent = products.length === PRODUCTS.length
    ? `Showing all ${products.length} products`
    : `${products.length} product${products.length !== 1 ? 's' : ''} found`;

  if (products.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }
  noResults.style.display = 'none';

  grid.innerHTML = products.map(p => `
    <div class="product-card ${currentView === 'list' ? 'list-view' : ''} ${!p.inStock ? 'out-of-stock' : ''}" onclick="openModal(${p.id})">
      ${p.badge ? `<span class="product-badge badge-${p.badge}">${p.badge}</span>` : ''}
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.style.background='#e8e8e2'"/>
        ${!p.inStock ? `<div class="out-of-stock-overlay"><span>Out of Stock</span></div>` : ''}
        <div class="product-actions">
          <button class="pa-btn ${wishlist.includes(p.id) ? 'active' : ''}" onclick="event.stopPropagation();toggleWishlistItem(${p.id})">♡ Wishlist</button>
          <button class="pa-btn" onclick="event.stopPropagation();openModal(${p.id})">⚡ Quick View</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.brand}</div>
        <div class="product-name">${escapeHtml(p.name)}</div>
        ${currentView === 'list' ? `<div class="product-desc">${p.desc}</div>` : ''}
        <div class="product-rating">
          <span class="stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5-Math.round(p.rating))}</span>
          <span class="rating-count">(${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-footer">
          <div class="product-price">
            $${p.price.toFixed(2)}
            ${p.originalPrice ? `<span class="original">$${p.originalPrice.toFixed(2)}</span>` : ''}
          </div>
        </div>
        ${p.inStock
          ? `<button class="add-cart-btn-full" onclick="event.stopPropagation();handleAddToCartClick(${p.id}, this)">Add to Cart</button>`
          : `<button class="add-cart-btn-full" disabled>Out of Stock</button>`
        }
      </div>
    </div>`).join('');

  observeCards();
}

function handleAddToCartClick(id, btn) {
  addToCart(id);
  const original = btn.textContent;
  btn.textContent = '✓ Added!';
  btn.classList.add('added');
  setTimeout(() => {
    btn.textContent = original;
    btn.classList.remove('added');
  }, 1200);
}

/* ─────────────────────────────
   VIEW TOGGLE
───────────────────────────── */
function setView(view, btn) {
  currentView = view;
  document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('productGrid').className = `product-grid${view === 'list' ? ' list-view' : ''}`;
  renderProducts(filteredProducts);
}

/* ─────────────────────────────
   SCROLL ANIMATIONS (IntersectionObserver)
───────────────────────────── */
let cardObserver;
function observeCards() {
  if (!cardObserver) {
    cardObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
  }
  document.querySelectorAll('.product-card:not(.in-view)').forEach((card, i) => {
    card.style.transitionDelay = `${(i % 12) * 80}ms`;
    cardObserver.observe(card);
  });
}

function setupScrollAnimations() {
  const generalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        generalObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.flash-title, .flash-section').forEach(el => {
    el.classList.add('fade-up');
    generalObserver.observe(el);
  });
  const sidebar = document.getElementById('filterSidebar');
  if (sidebar) {
    sidebar.classList.add('fade-left');
    generalObserver.observe(sidebar);
  }
}

/* ─────────────────────────────
   HERO 3D TILT
───────────────────────────── */
function setupHeroTilt() {
  const hero = document.getElementById('hero');
  const stack = document.getElementById('hero3DStack');
  if (!hero || !stack) return;
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    stack.style.setProperty('--ry', `${x * 14}deg`);
    stack.style.setProperty('--rx', `${-y * 10}deg`);
  });
  hero.addEventListener('mouseleave', () => {
    stack.style.setProperty('--ry', `0deg`);
    stack.style.setProperty('--rx', `0deg`);
  });
}

/* ─────────────────────────────
   FLASH DEALS
───────────────────────────── */
function buildFlashDeals() {
  const row = document.getElementById('flashRow');
  const deals = FLASH_DEAL_IDS.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  row.innerHTML = deals.map(p => {
    const off = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
    const stockPct = 30 + (p.id * 13) % 55;
    return `
    <div class="flash-card">
      <div class="flash-card-img-wrap">
        ${off ? `<span class="flash-off-badge">${off}% OFF</span>` : ''}
        <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy"/>
      </div>
      <div class="flash-card-body">
        <div class="flash-card-name">${escapeHtml(p.name)}</div>
        <div class="flash-card-price">
          <span class="sale">$${p.price.toFixed(2)}</span>
          ${p.originalPrice ? `<span class="original">$${p.originalPrice.toFixed(2)}</span>` : ''}
        </div>
        <div class="flash-progress-wrap">
          <div class="flash-progress-bar"><div class="flash-progress-fill" style="width:${stockPct}%"></div></div>
          <div class="flash-progress-label">${stockPct}% claimed</div>
        </div>
        <button class="flash-grab-btn" onclick="handleAddToCartClick(${p.id}, this)">Grab Deal</button>
      </div>
    </div>`;
  }).join('');
}

function startFlashCountdown() {
  const DURATION = 24 * 60 * 60 * 1000;
  let start = parseInt(localStorage.getItem('shopsphere_flash_start') || '0', 10);
  const now = Date.now();
  if (!start || now - start > DURATION) {
    start = now;
    localStorage.setItem('shopsphere_flash_start', String(start));
  }

  function tick() {
    const elapsed = Date.now() - start;
    let remaining = DURATION - elapsed;
    if (remaining <= 0) {
      start = Date.now();
      localStorage.setItem('shopsphere_flash_start', String(start));
      remaining = DURATION;
    }
    const h = Math.floor(remaining / 3600000);
    const m = Math.floor((remaining % 3600000) / 60000);
    const s = Math.floor((remaining % 60000) / 1000);
    const el = document.getElementById('flashCountdown');
    if (el) el.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  }
  tick();
  setInterval(tick, 1000);
}

/* ─────────────────────────────
   PRODUCT MODAL
───────────────────────────── */
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;

  modalProductId = id;
  modalQty = 1;
  selectedSize = p.sizes && p.sizes.length ? p.sizes[0] : null;
  selectedColor = p.colors && p.colors.length ? p.colors[0] : null;

  const inWish = wishlist.includes(p.id);
  const inCart = cart.find(c => c.id === id);

  const alt = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 2);
  const thumbs = [p.img, ...alt.map(a => a.img)];

  const features = p.desc.split('. ').filter(s => s.trim()).slice(0, 3).map(s => s.trim().replace(/\.$/, ''));

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-grid">
      <div class="modal-images">
        <img class="modal-main-img" id="modalMainImg" src="${p.img}" alt="${escapeHtml(p.name)}" onerror="this.style.background='#e8e8e2'"/>
        <div class="modal-thumbs">
          ${thumbs.map((src, i) => `<img class="modal-thumb ${i===0?'active':''}" src="${src}" onclick="switchImg(this,'${src}')" alt="thumb"/>`).join('')}
        </div>
      </div>
      <div class="modal-info">
        <div class="modal-cat">${p.cat} ${p.brand ? `· ${p.brand}` : ''}</div>
        <h2 class="modal-title">${escapeHtml(p.name)}</h2>
        <div class="modal-rating">
          <span class="stars">${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5-Math.round(p.rating))}</span>
          <span style="font-size:0.85rem;font-weight:600;margin-left:4px">${p.rating}</span>
          <span style="font-size:0.8rem;color:var(--muted);margin-left:6px">(${p.reviews.toLocaleString()} reviews)</span>
        </div>
        <div class="modal-price-wrap">
          <span class="modal-price">$${p.price.toFixed(2)}</span>
          ${p.originalPrice ? `<span class="modal-original">$${p.originalPrice.toFixed(2)}</span>` : ''}
          ${p.originalPrice ? `<span style="color:#22c55e;font-size:0.82rem;font-weight:600;margin-left:8px">Save $${(p.originalPrice-p.price).toFixed(2)}</span>` : ''}
        </div>
        <p class="modal-desc">${p.desc}</p>
        ${features.length ? `<ul class="modal-features">${features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}</ul>` : ''}

        ${p.sizes && p.sizes.length > 0 ? `
          <div class="modal-options" id="sizeOptions">
            <div class="modal-option-title">Size</div>
            <div class="option-pills">
              ${p.sizes.map((s,i) => `<button class="option-pill ${i===0?'active':''}" onclick="selectSize(this,'${s}')">${s}</button>`).join('')}
            </div>
          </div>` : ''}

        ${p.colors && p.colors.length > 0 ? `
          <div class="modal-options">
            <div class="modal-option-title">Color</div>
            <div class="option-pills">
              ${p.colors.map((c,i) => `<button class="option-pill ${i===0?'active':''}" onclick="selectColor(this,'${c}')">${c}</button>`).join('')}
            </div>
          </div>` : ''}

        <div class="modal-option-title">Quantity</div>
        <div class="qty-selector">
          <button class="qty-btn" onclick="changeModalQty(-1)">−</button>
          <span class="qty-val" id="modalQtyVal">1</span>
          <button class="qty-btn" onclick="changeModalQty(1)">+</button>
        </div>

        <div class="modal-actions">
          ${p.inStock
            ? `<button class="modal-add-cart" onclick="handleModalAddToCart(${p.id})">
                ${inCart ? `In Cart (${inCart.qty}) — Add More` : 'Add to Cart'}
               </button>`
            : `<button class="modal-add-cart" disabled style="background:var(--bg3);color:var(--muted);cursor:not-allowed">Out of Stock</button>`
          }
          <button class="modal-wishlist-btn-full ${inWish?'active':''}" id="modalWishBtn" onclick="toggleWishlistItem(${p.id})">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            Add to Wishlist
          </button>
        </div>

        <div class="modal-meta">
          <div>Brand: <span>${p.brand || 'N/A'}</span></div>
          <div>Category: <span>${p.cat}</span></div>
          <div>Availability: <span style="color:${p.inStock?'#22c55e':'#ef4444'}">${p.inStock?'In Stock':'Out of Stock'}</span></div>
          <div>Free shipping on orders over $50</div>
        </div>
      </div>
    </div>`;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function switchImg(thumb, src) {
  document.getElementById('modalMainImg').src = src;
  document.querySelectorAll('.modal-thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

function selectSize(btn, size) {
  selectedSize = size;
  btn.closest('.option-pills').querySelectorAll('.option-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
}
function selectColor(btn, color) {
  selectedColor = color;
  btn.closest('.option-pills').querySelectorAll('.option-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
}

function changeModalQty(delta) {
  modalQty = Math.max(1, modalQty + delta);
  document.getElementById('modalQtyVal').textContent = modalQty;
}

function handleModalAddToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (p.sizes && p.sizes.length > 0 && !selectedSize) {
    const sizeBlock = document.getElementById('sizeOptions');
    sizeBlock.classList.remove('shake');
    void sizeBlock.offsetWidth;
    sizeBlock.classList.add('shake');
    return;
  }
  addToCart(id, modalQty, selectedSize, selectedColor);
  closeModal();
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ─────────────────────────────
   CART
───────────────────────────── */
function addToCart(id, qty = 1, size = null, color = null) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p || !p.inStock) return;
  const existing = cart.find(c => c.id === id && c.size === size && c.color === color);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, qty, name: p.name, price: p.price, img: p.img, size, color });
  }
  saveCart();
  updateCartUI();
  showToast(`${p.name.slice(0,30)}... added to cart 🛒`);
  animateCartBtn();
}

function removeFromCart(id, size, color) {
  cart = cart.filter(c => !(c.id === id && c.size === size && c.color === color));
  saveCart();
  updateCartUI();
}

function changeQty(id, delta, size, color) {
  const item = cart.find(c => c.id === id && c.size === size && c.color === color);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id, size, color);
  else { saveCart(); updateCartUI(); }
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  const isOpen = sidebar.classList.contains('open');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('open');
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

function updateCartUI() {
  const total = cart.reduce((sum, c) => sum + c.qty, 0);
  const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  document.getElementById('cartCount').textContent = total;
  document.getElementById('cartHeaderCount').textContent = `(${total})`;

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const emptyEl = document.getElementById('cartEmpty');

  if (cart.length === 0) {
    itemsEl.innerHTML = '';
    footerEl.style.display = 'none';
    emptyEl.style.display = 'flex';
  } else {
    emptyEl.style.display = 'none';
    footerEl.style.display = 'block';

    itemsEl.innerHTML = cart.map(c => `
      <div class="cart-item">
        <img class="cart-item-img" src="${c.img}" alt="${escapeHtml(c.name)}" onerror="this.style.background='#e8e8e2'"/>
        <div class="cart-item-info">
          <div class="cart-item-name">${escapeHtml(c.name)}</div>
          ${(c.size || c.color) ? `<div class="cart-item-meta">${[c.size, c.color].filter(Boolean).join(' · ')}</div>` : ''}
          <div class="cart-item-price">$${c.price.toFixed(2)} each</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${c.id},-1,${c.size?`'${c.size}'`:null},${c.color?`'${c.color}'`:null})">−</button>
            <span class="qty-val">${c.qty}</span>
            <button class="qty-btn" onclick="changeQty(${c.id},1,${c.size?`'${c.size}'`:null},${c.color?`'${c.color}'`:null})">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${c.id},${c.size?`'${c.size}'`:null},${c.color?`'${c.color}'`:null})" title="Remove">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
        </button>
      </div>`).join('');

    document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cartTotal').textContent = `$${subtotal.toFixed(2)}`;
  }
}

function animateCartBtn() {
  const btn = document.getElementById('cartBtn');
  btn.style.transform = 'scale(1.2)';
  setTimeout(() => btn.style.transform = '', 200);
}

function checkout() {
  showToast('Redirecting to checkout... 🎉');
  setTimeout(() => {
    cart = [];
    saveCart();
    updateCartUI();
    toggleCart();
  }, 1500);
}

/* ─────────────────────────────
   WISHLIST
───────────────────────────── */
function toggleWishlistItem(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(w => w !== id);
    showToast('Removed from wishlist');
  } else {
    wishlist.push(id);
    showToast('Added to wishlist ❤️');
  }
  saveWishlist();
  updateWishlistUI();

  const modalWishBtn = document.getElementById('modalWishBtn');
  if (modalWishBtn && modalProductId === id) modalWishBtn.classList.toggle('active', wishlist.includes(id));

  renderProducts(filteredProducts);
}

function updateWishlistUI() {
  const badge = document.getElementById('wishlistCount');
  badge.textContent = wishlist.length;
  badge.style.display = wishlist.length > 0 ? 'flex' : 'none';
  document.getElementById('wishlistHeaderCount').textContent = `(${wishlist.length})`;
  renderWishlistPanel();
}

function renderWishlistPanel() {
  const itemsEl = document.getElementById('wishlistItems');
  const emptyEl = document.getElementById('wishlistEmpty');
  const items = wishlist.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

  if (items.length === 0) {
    itemsEl.innerHTML = '';
    emptyEl.style.display = 'flex';
    return;
  }
  emptyEl.style.display = 'none';

  itemsEl.innerHTML = items.map(p => `
    <div class="cart-item">
      <img class="cart-item-img" src="${p.img}" alt="${escapeHtml(p.name)}" onerror="this.style.background='#e8e8e2'"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${escapeHtml(p.name)}</div>
        <div class="cart-item-price">$${p.price.toFixed(2)}</div>
      </div>
      <div class="wishlist-row-actions">
        <button class="wl-move-btn" onclick="moveToCart(${p.id})">Move to Cart</button>
        <button class="cart-item-remove" onclick="toggleWishlistItem(${p.id})" title="Remove">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
        </button>
      </div>
    </div>`).join('');
}

function moveToCart(id) {
  addToCart(id);
  toggleWishlistItem(id);
}

function toggleWishlistPanel() {
  const sidebar = document.getElementById('wishlistSidebar');
  const overlay = document.getElementById('wishlistOverlay');
  const isOpen = sidebar.classList.contains('open');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('open');
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

/* ─────────────────────────────
   NEWSLETTER
───────────────────────────── */
function subscribeNewsletter(e) {
  e.preventDefault();
  showToast('Thanks for subscribing! 🎉 Check your inbox.');
  e.target.reset();
  return false;
}

/* ─────────────────────────────
   TOAST
───────────────────────────── */
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2500);
}

/* ─────────────────────────────
   HELPERS
───────────────────────────── */
function escapeHtml(str) {
  return (str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ─────────────────────────────
   INIT
───────────────────────────── */
init();
