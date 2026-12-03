/* ==========================================================================
   VARIANTS CONFIGURATION
   ========================================================================== */
const VARIANTS = [
  {
    id: 'grillz',
    type: 'img',
    img: 'assets/grillz.png',
    alt: 'Diamond Grillz in 18K White Gold and VVS1 Moissanite',
    bg: '#060607',
    glow: 'rgba(235, 240, 250, 0.18)',
    wordBack: 'GRILLZ',
    wordFront: 'CULTURE',
    pill: 'BESPOKE · VVS1 D-COLOR',
    name: 'Diamond Grillz',
    spec: '18K White Gold + 14.5ct VVS1 Moissanite',
    desc: 'Hand-cast 18K white gold dental architecture set with 420+ hand-selected D-color VVS1 Moissanite stones. Engineered for mirror-grade brilliance and an exact custom impression.',
    sideLabel: 'GRA CERTIFIED',
    sideValue: '14.5 CT · VVS1',
    sideMeta: 'RI 2.65 · 18K WG',
    price: 7400,
    scale: 1.0,
  },
  {
    id: 'watch',
    type: 'img',
    img: 'assets/watch.png',
    alt: 'Iced Out Tourbillon Watch in 950 Platinum and VVS1 Moissanite',
    bg: '#1A3B6E',
    glow: 'rgba(130, 190, 255, 0.28)',
    wordBack: 'TIME',
    wordFront: 'TO SHINE',
    pill: 'HOROLOGY · 950 PLATINUM',
    name: 'Tourbillon Watch',
    spec: '950 Platinum + 38.2ct Pavé Moissanite',
    desc: 'Swiss mechanical tourbillon caliber encased in 950 platinum and micro-pavé Moissanite facets. Every link, bezel, and dial surface is calibrated for relentless fire.',
    sideLabel: 'SWISS CALIBER',
    sideValue: '38.2 CT · VVS1',
    sideMeta: '950 PT · 100M WR',
    price: 10000,
    scale: 1.02,
  },
  {
    id: 'ring',
    type: 'img',
    img: 'assets/ring.png',
    alt: 'Bespoke VVS1 Moissanite Cushion Signet Ring in 950 Platinum',
    bg: '#6B212C',
    glow: 'rgba(255, 195, 200, 0.24)',
    wordBack: 'ICE',
    wordFront: 'EVERYTHING',
    pill: 'ATELIER · CUSHION SIGNET',
    name: 'Signet Ring',
    spec: '950 Platinum + 12.4ct VVS1 Moissanite',
    desc: 'Heavyweight 950 platinum cathedral signet crowned with a 5.0ct step-cut center Moissanite and double-row micro-pavé halo. Sculpted for razor-sharp light dispersion.',
    sideLabel: 'HAND-SET PAVÉ',
    sideValue: '12.4 CT · VVS1',
    sideMeta: '950 PT · STEP CUT',
    price: 8400,
    scale: 1.04,
  },
];

/* ==========================================================================
   DOM REFERENCES
   ========================================================================== */
const body = document.body;
const hero = document.getElementById('hero');
const vb0Blur = document.getElementById('vb0-blur');

const figures = VARIANTS.map((v, i) => {
  const el = document.getElementById(`figure-${i}`);
  return {
    el,
    media: el.querySelector('.product-img'),
    sheen: el.querySelector('.moissanite-sheen'),
    y_u: 0,
    x_u: 0,
    rotDeg: 0,
    blurU: 0,
    visible: false,
    floating: false,
    floatY_u: 0,
    floatRotY: 0,
    floatRotX: 0,
  };
});

const wordBackEl = document.getElementById('word-back');
const wordFrontEl = document.getElementById('word-front');
const contactShadow = document.getElementById('contact-shadow');
const sideSpec = document.getElementById('side-spec');
const sideSpecLabel = document.getElementById('side-spec-label');
const sideSpecValue = document.getElementById('side-spec-value');
const sideSpecMeta = document.getElementById('side-spec-meta');

const editionPill = document.getElementById('edition-pill');
const variantSwap = document.getElementById('variant-swap');
const variantName = document.getElementById('variant-name');
const variantSpec = document.getElementById('variant-spec');
const descEl = document.getElementById('description');
const priceEl = document.getElementById('price');
const dots = Array.from(document.querySelectorAll('#variant-dots .dot'));

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const qtyMinus = document.getElementById('qty-minus');
const qtyPlus = document.getElementById('qty-plus');
const qtyValue = document.getElementById('qty-value');
const buyBtn = document.getElementById('buy-btn');
const cartBtn = document.getElementById('cart-btn');
const cartBadge = document.getElementById('cart-badge');
const luxuryToast = document.getElementById('luxury-toast');
const toastText = document.getElementById('toast-text');

const vaultBackdrop = document.getElementById('vault-backdrop');
const vaultDrawer = document.getElementById('vault-drawer');
const vaultClose = document.getElementById('vault-close');
const vaultItemsEl = document.getElementById('vault-items');
const vaultTotalEl = document.getElementById('vault-total');
const vaultCheckoutBtn = document.getElementById('vault-checkout');

const luxuryModal = document.getElementById('luxury-modal');
const modalClose = document.getElementById('modal-close');
const modalKicker = document.getElementById('modal-kicker');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');

const inventoryOverlay = document.getElementById('inventory-overlay');
const inventoryClose = document.getElementById('inventory-close');
const inventoryGrid = document.getElementById('inventory-grid');
const inventoryCount = document.getElementById('inventory-count');
const inventoryFilters = document.getElementById('inventory-filters');
const invSearchInput = document.getElementById('inv-search');
const invSortSelect = document.getElementById('inv-sort');
const invStockToggle = document.getElementById('inv-stock-toggle');
const invMaterialFilters = document.getElementById('inv-material-filters');
const invPriceFilters = document.getElementById('inv-price-filters');
const invResetFilters = document.getElementById('inv-reset-filters');
const colSidebar = document.getElementById('col-sidebar');
const colDrawerBackdrop = document.getElementById('col-drawer-backdrop');
const colMobileFilterBtn = document.getElementById('col-mobile-filter-btn');
const colDrawerClose = document.getElementById('col-drawer-close');
const colDrawerApply = document.getElementById('col-drawer-apply');
const colMobileFilterBadge = document.getElementById('col-mobile-filter-badge');
const colMobileCats = document.getElementById('col-mobile-cats');
const colViewToggle = document.getElementById('col-view-toggle');

const invDossier = document.getElementById('inv-dossier');
const dossierClose = document.getElementById('dossier-close');
const dossierStage = document.getElementById('dossier-stage');
const dossierImg = document.getElementById('dossier-img');
const dossierKicker = document.getElementById('dossier-kicker');
const dossierTitle = document.getElementById('dossier-title');
const dossierDesc = document.getElementById('dossier-desc');
const dossierSpecs = document.getElementById('dossier-specs');
const dossierPrice = document.getElementById('dossier-price');
const dossierShowcase = document.getElementById('dossier-showcase');
const dossierAdd = document.getElementById('dossier-add');

const aboutOverlay = document.getElementById('about-overlay');
const aboutClose = document.getElementById('about-close');
const contactOverlay = document.getElementById('contact-overlay');
const contactClose = document.getElementById('contact-close');
const contactPageForm = document.getElementById('contact-page-form');
const cpSubject = document.getElementById('cp-subject');

/* Mobile Sidebar */
const menuBtn = document.getElementById('menu-btn');
const mobileSidebar = document.getElementById('mobile-sidebar');
const sidebarClose = document.getElementById('sidebar-close');
const sidebarFitting = document.getElementById('sidebar-fitting');
const sidebarVault = document.getElementById('sidebar-vault');
const sidebarBackdrop = document.getElementById('sidebar-backdrop');


/* ==========================================================================
   EASINGS & TWEEN ENGINE (Single rAF Loop)
   ========================================================================== */
const EASINGS = {
  out3: (t) => 1 - Math.pow(1 - t, 3),
  out4: (t) => 1 - Math.pow(1 - t, 4),
  in2: (t) => t * t,
  io2: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  io3: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  land: (t) => 0.55 * Math.sin((t * Math.PI) / 2) + 0.45 * (1 - Math.pow(1 - t, 3)),
  in3s: (t) => 1.6 * Math.pow(t, 3) - 0.6 * Math.pow(t, 4),
};

const activeTweens = [];

function tween(duration, onUpdate, easingName = 'out3') {
  const ease = EASINGS[easingName] || EASINGS.out3;
  return new Promise((resolve) => {
    activeTweens.push({
      start: performance.now(),
      duration: Math.max(1, duration),
      ease,
      onUpdate,
      resolve,
    });
  });
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/* ==========================================================================
   SCALING & RESPONSIVE LAYOUT SYSTEM
   ========================================================================== */
let U = 1;
let isPortrait = false;
let frameWidth = 1440;
let frameHeight = 900;
let frameTopU = 0;

function computeScale() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  isPortrait = vh > vw && vw <= 1100;
  frameWidth = isPortrait ? 390 : 1440;
  frameHeight = isPortrait ? 844 : 900;

  U = Math.min(vw / frameWidth, vh / frameHeight);
  document.documentElement.style.setProperty('--u', `${U}px`);

  if (isPortrait) {
    frameTopU = 0;
  } else {
    const renderedH = frameHeight * U;
    frameTopU = Math.max(0, (vh - renderedH) / 2 / U);
  }

}

/* ==========================================================================
   FIGURE TRANSFORM & LIGHTING
   ========================================================================== */
function applyFigureTransform(idx) {
  const f = figures[idx];
  const v = VARIANTS[idx];
  f.el.style.visibility = f.visible ? 'visible' : 'hidden';

  const totalY = (f.y_u + f.floatY_u) * U;
  const totalX = f.x_u * U;
  const rotY = f.floatRotY + f.x_u * 0.06;

  f.el.style.transform =
    `translate3d(${totalX}px, ${totalY}px, 0) ` +
    `rotate(${f.rotDeg}deg) rotateY(${rotY.toFixed(2)}deg) rotateX(${f.floatRotX.toFixed(2)}deg) ` +
    `scale(${v.scale})`;

  if (f.blurU > 0.4) {
    vb0Blur.setAttribute('stdDeviation', `0 ${(f.blurU * U).toFixed(2)}`);
    f.el.style.filter = 'url(#vb0)';
  } else {
    f.el.style.filter = 'none';
  }
}

/* ==========================================================================
   STATE & CONTROLS
   ========================================================================== */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const urlParams = new URLSearchParams(window.location.search);
const HOLD_MS = Math.max(800, parseInt(urlParams.get('hold') || '2300', 10) || 2300);

let currentIndex = 0;
let quantity = 1;
const cartItems = [];
let isBusy = false;
let queuedDirection = null;
let queuedBuy = false;
let autoplayTimer = null;
let toastTimer = null;
let modalOpen = false;

function formatPrice(val) {
  return '$' + val.toLocaleString('en-US');
}

function getCartCount() {
  return cartItems.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartBadge() {
  const total = getCartCount();
  cartBadge.textContent = String(total);
  cartBadge.classList.toggle('visible', total > 0);
}

function showToast(msg) {
  toastText.textContent = msg;
  luxuryToast.hidden = false;
  requestAnimationFrame(() => {
    luxuryToast.classList.add('show');
  });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    luxuryToast.classList.remove('show');
    setTimeout(() => {
      luxuryToast.hidden = true;
    }, 350);
  }, 2600);
}

function updateDots(idx) {
  dots.forEach((d, i) => d.classList.toggle('active', i === idx));
}

function applyVariantContent(variant) {
  editionPill.textContent = variant.pill;
  variantName.textContent = variant.name;
  variantSpec.textContent = variant.spec;
  descEl.textContent = variant.desc;
  priceEl.textContent = formatPrice(variant.price);
  sideSpecLabel.textContent = variant.sideLabel;
  sideSpecValue.textContent = variant.sideValue;
  sideSpecMeta.textContent = variant.sideMeta;
  wordBackEl.textContent = variant.wordBack;
  wordFrontEl.textContent = variant.wordFront;
  updateDots(VARIANTS.indexOf(variant));
}

function setShadowProgress(opacity) {
  const sx = 0.55 + 0.45 * opacity;
  contactShadow.style.opacity = opacity.toFixed(3);
  contactShadow.style.transform = `translateX(-50%) scaleX(${sx.toFixed(3)})`;
}

/* ==========================================================================
   FIGURE & SIDE-ELEMENT CHOREOGRAPHY
   ========================================================================== */
async function dropInProduct(idx, duration = 950) {
  const f = figures[idx];
  const baseline = isPortrait ? 586 : 680;
  const startY = -(baseline + frameTopU + 40);
  let prevY = startY;

  f.visible = true;
  f.floating = false;
  f.floatY_u = 0;
  f.x_u = 0;
  f.rotDeg = 0;

  if (idx === 2) {
    // ring variant uses img now — no special resize needed
  }

  await tween(duration, (eased, raw) => {
    const y = startY * (1 - eased);
    const dy = Math.abs(y - prevY);
    prevY = y;

    f.y_u = y;
    f.blurU = raw < 0.6 ? Math.min(12, dy * 0.45) : 0;
    applyFigureTransform(idx);

    const shadowProg = Math.min(1, raw / 0.9);
    setShadowProgress(EASINGS.out3(shadowProg));
  }, 'land');

  f.y_u = 0;
  f.blurU = 0;
  f.floating = true;
  applyFigureTransform(idx);
  setShadowProgress(1);
}

async function fallOutProduct(idx, duration = 700) {
  const f = figures[idx];
  const baseline = isPortrait ? 586 : 680;
  const endY = frameHeight + frameTopU - baseline + 760;
  let prevY = f.y_u;

  f.floating = false;
  f.floatY_u = 0;

  await tween(duration, (eased, raw) => {
    const y = endY * eased;
    const dy = Math.abs(y - prevY);
    prevY = y;

    f.y_u = y;
    f.blurU = Math.min(12, dy * 0.45);
    applyFigureTransform(idx);

    const shadowProg = Math.min(1, raw / 0.7);
    setShadowProgress(1 - EASINGS.out3(shadowProg));
  }, 'in3s');

  f.visible = false;
  f.y_u = 0;
  f.x_u = 0;
  f.rotDeg = 0;
  f.blurU = 0;
  applyFigureTransform(idx);
}

async function sideSpecOut(duration = 850) {
  await tween(duration, (eased) => {
    const x = -28 * (1 - eased);
    const scale = 0.88 + 0.12 * eased;
    sideSpec.style.opacity = eased.toFixed(3);
    sideSpec.style.transform = `translate3d(${x * U}px, 0, 0) scale(${scale.toFixed(3)})`;
  }, 'out3');
}

async function sideSpecIn(duration = 480) {
  await tween(duration, (eased) => {
    const x = -28 * eased;
    const scale = 1 - 0.12 * eased;
    sideSpec.style.opacity = (1 - eased).toFixed(3);
    sideSpec.style.transform = `translate3d(${x * U}px, 0, 0) scale(${scale.toFixed(3)})`;
  }, 'io2');
}

async function swapVariantText(nextVariant) {
  await tween(320, (eased) => {
    variantSwap.style.opacity = (1 - eased).toFixed(3);
    variantSwap.style.transform = `translate3d(0, ${-10 * eased * U}px, 0)`;
    wordBackEl.style.opacity = (1 - eased).toFixed(3);
    wordFrontEl.style.opacity = (0.92 * (1 - eased)).toFixed(3);
    descEl.style.opacity = (0.84 * (1 - eased)).toFixed(3);
  }, 'in2');

  applyVariantContent(nextVariant);

  await tween(650, (eased) => {
    const y = 12 * (1 - eased);
    variantSwap.style.opacity = eased.toFixed(3);
    variantSwap.style.transform = `translate3d(0, ${y * U}px, 0)`;
    wordBackEl.style.opacity = eased.toFixed(3);
    wordFrontEl.style.opacity = (0.92 * eased).toFixed(3);
    descEl.style.opacity = (0.84 * eased).toFixed(3);
  }, 'out3');
}

/* ==========================================================================
   AUTOPLAY & VARIANT SWITCHING
   ========================================================================== */
function clearAutoplay() {
  if (autoplayTimer) {
    clearTimeout(autoplayTimer);
    autoplayTimer = null;
  }
}

function scheduleAutoplay() {
  clearAutoplay();
  if (prefersReducedMotion || modalOpen) return;
  autoplayTimer = setTimeout(() => {
    switchVariant(1);
  }, HOLD_MS);
}

async function switchVariant(direction) {
  const prevIndex = currentIndex;
  const nextIndex = (currentIndex + direction + VARIANTS.length) % VARIANTS.length;
  if (prevIndex === nextIndex) return;

  if (prefersReducedMotion) {
    figures[prevIndex].visible = false;
    applyFigureTransform(prevIndex);
    currentIndex = nextIndex;
    const v = VARIANTS[currentIndex];
    document.documentElement.style.setProperty('--bg', v.bg);
    document.documentElement.style.setProperty('--glow-color', v.glow);
    applyVariantContent(v);
    figures[currentIndex].visible = true;
    applyFigureTransform(currentIndex);
    return;
  }

  if (isBusy) {
    queuedDirection = direction;
    return;
  }

  isBusy = true;
  clearAutoplay();

  const nextVariant = VARIANTS[nextIndex];

  // 1. Retract secondary element (0ms)
  sideSpecIn(480);

  // 2. Current main piece falls out through bottom (260ms)
  await wait(260);
  const fallPromise = fallOutProduct(prevIndex, 700);

  // 3. Background & typography cross-fade (620ms)
  await wait(360);
  document.documentElement.style.setProperty('--bg', nextVariant.bg);
  document.documentElement.style.setProperty('--glow-color', nextVariant.glow);
  const textPromise = swapVariantText(nextVariant);

  // 4. New piece enters from above while old finishes leaving (820ms)
  await wait(200);
  currentIndex = nextIndex;
  const dropPromise = dropInProduct(nextIndex, 950);

  await Promise.all([fallPromise, textPromise, dropPromise]);

  // 5. Hold 350ms, then secondary element slides out
  await wait(350);
  await sideSpecOut(850);

  isBusy = false;

  if (queuedBuy) {
    queuedBuy = false;
    await triggerAddToCart();
  } else if (queuedDirection !== null) {
    const dir = queuedDirection;
    queuedDirection = null;
    await switchVariant(dir);
  } else {
    scheduleAutoplay();
  }
}

/* ==========================================================================
   ADD TO CART — BÉZIER FLIGHT & SPRING BUMP
   ========================================================================== */
function getProductImageUrl(idx) {
  const v = VARIANTS[idx];
  return v.img;
}

function addToCartState(idx, qty, thumbUrl) {
  const v = VARIANTS[idx];
  const invItem = INVENTORY.find((x) => x.id === v.id);
  const existing = cartItems.find((item) => item.id === v.id);
  if (existing) {
    existing.qty = Math.min(99, existing.qty + qty);
  } else {
    cartItems.push({
      id: v.id,
      sku: invItem ? invItem.sku : undefined,
      name: v.name,
      spec: v.spec,
      price: v.price,
      qty,
      thumb: thumbUrl,
    });
  }
  updateCartBadge();
}

async function triggerAddToCart() {
  const thumbUrl = getProductImageUrl(currentIndex);

  if (prefersReducedMotion) {
    addToCartState(currentIndex, quantity, thumbUrl);
    showToast(`${quantity} × ${VARIANTS[currentIndex].name} added to your vault.`);
    return;
  }

  if (isBusy) {
    queuedBuy = true;
    return;
  }

  isBusy = true;
  clearAutoplay();
  buyBtn.disabled = true;

  const activeFig = figures[currentIndex];
  const mediaRect = activeFig.media.getBoundingClientRect();
  const cartRect = cartBtn.getBoundingClientRect();

  const flyer = document.createElement('img');
  flyer.src = thumbUrl;
  flyer.className = 'flyer';
  flyer.alt = '';
  flyer.style.left = `${mediaRect.left}px`;
  flyer.style.top = `${mediaRect.top}px`;
  flyer.style.width = `${mediaRect.width}px`;
  flyer.style.height = `${mediaRect.height}px`;
  document.body.appendChild(flyer);

  // Hide real figure, retract side spec, fade contact shadow
  activeFig.visible = false;
  applyFigureTransform(currentIndex);
  sideSpecIn(480);
  tween(300, (eased) => setShadowProgress(1 - eased), 'out3');

  const startX = mediaRect.left + mediaRect.width / 2;
  const startY = mediaRect.top + mediaRect.height / 2;
  const endX = cartRect.left + cartRect.width / 2;
  const endY = cartRect.top + cartRect.height / 2;

  const ctrlX = startX + (endX - startX) * 0.35;
  const ctrlY = Math.min(startY, endY) - mediaRect.height * 0.35;
  const targetScale = Math.max(0.05, (cartRect.width * 0.55) / Math.max(1, mediaRect.width));

  await tween(1200, (eased, raw) => {
    const inv = 1 - eased;
    const bx = inv * inv * startX + 2 * inv * eased * ctrlX + eased * eased * endX;
    const by = inv * inv * startY + 2 * inv * eased * ctrlY + eased * eased * endY;

    const dx = bx - startX;
    const dy = by - startY;
    const sc = 1 + (targetScale - 1) * EASINGS.out3(raw);
    const rot = -16 * eased;
    const op = raw > 0.9 ? 1 - (raw - 0.9) / 0.1 : 1;

    flyer.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sc}) rotate(${rot}deg)`;
    flyer.style.opacity = op.toFixed(3);
  }, 'io3');

  flyer.remove();

  // Cart spring bump + badge update
  addToCartState(currentIndex, quantity, thumbUrl);
  cartBtn.classList.remove('bump');
  void cartBtn.offsetWidth;
  cartBtn.classList.add('bump');
  showToast(`${quantity} × ${VARIANTS[currentIndex].name} added to your vault.`);

  await wait(250);
  await dropInProduct(currentIndex, 950);
  await wait(300);
  await sideSpecOut(850);

  buyBtn.disabled = false;
  isBusy = false;

  if (queuedDirection !== null) {
    const dir = queuedDirection;
    queuedDirection = null;
    await switchVariant(dir);
  } else {
    scheduleAutoplay();
  }
}

/* ==========================================================================
   VAULT DRAWER, INVENTORY ARCHIVE & LUXURY MODALS
   ========================================================================== */
let CATEGORIES = [
  { id: 'grillz', name: 'Grillz' },
  { id: 'watches', name: 'Timepieces' },
  { id: 'rings', name: 'Rings' },
  { id: 'chains', name: 'Chains' },
];

let INVENTORY = [
  {
    sku: 'MVVS-GRZ-01',
    id: 'grillz',
    category: 'grillz',
    edition: 'BESPOKE ALLOCATION',
    name: 'Diamond Grillz · 8-on-8',
    metal: '18K White Gold',
    carats: 14.5,
    clarity: 'D · VVS1',
    stoneCount: '420+ Hand-Set Stones',
    weightGrams: '48g Solid 18K',
    certId: 'GRA-2026-88412',
    dispatch: 'Bespoke 3D Mold · 5 Days',
    desc: 'Hand-cast 18K white gold dental architecture set with 420+ hand-selected D-color VVS1 Moissanite stones for mirror-grade brilliance.',
    spec: '18K White Gold + 14.5ct VVS1 Moissanite',
    price: 7400,
    stock: 2,
    img: 'assets/grillz.png',
    variantIndex: 0,
  },
  {
    sku: 'MVVS-WTC-02',
    id: 'watch',
    category: 'watches',
    edition: '1 OF 1 HOROLOGY',
    name: 'Tourbillon Watch · 41mm',
    metal: '950 Platinum',
    carats: 38.2,
    clarity: 'D · VVS1',
    stoneCount: '1,180 Micro-Pavé Facets',
    weightGrams: '214g Platinum',
    certId: 'GRA-2026-90104',
    dispatch: 'Armored Courier · 24h',
    desc: 'Swiss mechanical tourbillon caliber encased in 950 platinum and micro-pavé Moissanite facets across bracelet, bezel, and dial.',
    spec: '950 Platinum + 38.2ct Pavé Moissanite',
    price: 10000,
    stock: 1,
    img: 'assets/watch.png',
    variantIndex: 1,
  },
  {
    sku: 'MVVS-RNG-03',
    id: 'ring',
    category: 'rings',
    edition: 'ATELIER SIGNATURE',
    name: 'Cushion Signet Ring',
    metal: '950 Platinum',
    carats: 12.4,
    clarity: 'D · VVS1',
    stoneCount: '310+ Pavé Stones',
    weightGrams: '34g Platinum',
    certId: 'GRA-2026-77319',
    dispatch: 'Armored Courier · 24h',
    desc: 'Heavyweight 950 platinum square signet crowned with multi-row D-color VVS1 Moissanite pavé and mirror-polished inner shank.',
    spec: '950 Platinum + 12.4ct VVS1 Moissanite',
    price: 8400,
    stock: 3,
    img: 'assets/ring.png',
    variantIndex: 2,
  },
  {
    sku: 'MVVS-CHN-04',
    id: 'cuban-20',
    category: 'chains',
    edition: 'VAULT ARCHIVE',
    name: 'Miami Cuban Link · 20"',
    metal: '18K White Gold',
    carats: 46.8,
    clarity: 'D · VVS1',
    stoneCount: '1,420 Hand-Set Stones',
    weightGrams: '188g Solid 18K',
    certId: 'GRA-2026-66201',
    dispatch: 'Armored Courier · 24h',
    desc: '18mm heavy-link Miami Cuban crafted in solid 18K white gold with four-prong micro-pavé Moissanite and iced box-lock clasp.',
    spec: '18K White Gold · 18mm · 46.8ct VVS1',
    price: 9600,
    stock: 2,
    img: 'assets/cuban.png',
    variantIndex: null,
  },
  {
    sku: 'MVVS-GRZ-05',
    id: 'grillz-top6',
    category: 'grillz',
    edition: 'CUSTOM IMPRESSION',
    name: 'Bespoke Top-6 Grillz',
    metal: '950 Platinum',
    carats: 7.8,
    clarity: 'D · VVS1',
    stoneCount: '240+ Honeycomb Stones',
    weightGrams: '26g Platinum',
    certId: 'GRA-2026-55190',
    dispatch: 'Bespoke 3D Mold · 4 Days',
    desc: 'Precision-fitted 6-tooth upper set in 950 platinum with tight honeycomb VVS1 setting for seamless light return.',
    spec: '950 Platinum + 7.8ct Honeycomb Pavé',
    price: 4900,
    stock: 4,
    img: 'assets/grillz.png',
    variantIndex: 0,
  },
  {
    sku: 'MVVS-CHN-06',
    id: 'cuban-18',
    category: 'chains',
    edition: '1 OF 1 ARCHIVE',
    name: 'Miami Cuban Choker · 18"',
    metal: '950 Platinum',
    carats: 32.0,
    clarity: 'D · VVS1',
    stoneCount: '960 Hand-Set Stones',
    weightGrams: '152g Platinum',
    certId: 'GRA-2026-44088',
    dispatch: 'Armored Courier · 24h',
    desc: '14mm architectural collar-length Cuban link in 950 platinum, hand-burnished and double-safety locked.',
    spec: '950 Platinum · 14mm · 32.0ct VVS1',
    price: 7800,
    stock: 1,
    img: 'assets/cuban.png',
    variantIndex: null,
  },
];

let invCategory = 'all';
let invQuery = '';
let invSort = 'featured';
let invOnlyInStock = false;
let invMetal = 'all';
let invPriceRange = 'all';
let invViewMode = 'grid';
let activeDossierSku = null;

function setActiveNav(target) {
  document.querySelectorAll('[data-nav]').forEach((link) => {
    const isMatch = link.getAttribute('data-nav') === target;
    link.classList.toggle('active', isMatch);
    if (isMatch) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function closePieceDossier() {
  activeDossierSku = null;
  invDossier.classList.remove('open');
  setTimeout(() => {
    if (!activeDossierSku) {
      invDossier.hidden = true;
      dossierImg.style.transform = '';
    }
  }, 240);
}

function openPieceDossier(sku) {
  const item = INVENTORY.find((x) => x.sku === sku);
  if (!item) return;
  activeDossierSku = sku;
  dossierImg.src = item.img;
  dossierImg.alt = item.name;
  dossierKicker.textContent = `${item.sku} · ${item.edition}`;
  dossierTitle.textContent = item.name;
  dossierDesc.textContent = item.desc;
  dossierPrice.textContent = formatPrice(item.price);
  dossierSpecs.innerHTML = `
    <div class="dossier-spec-cell"><span>Precious Metal</span><strong>${item.metal}</strong></div>
    <div class="dossier-spec-cell"><span>Total Weight</span><strong>${item.carats} CT · ${item.clarity}</strong></div>
    <div class="dossier-spec-cell"><span>Stone Setting</span><strong>${item.stoneCount}</strong></div>
    <div class="dossier-spec-cell"><span>Gross Mass</span><strong>${item.weightGrams}</strong></div>
    <div class="dossier-spec-cell"><span>Certificate</span><strong>${item.certId}</strong></div>
    <div class="dossier-spec-cell"><span>Allocation</span><strong>${item.dispatch}</strong></div>
  `;
  dossierShowcase.textContent = item.variantIndex !== null && item.variantIndex !== undefined ? 'View in Showcase' : 'Request Bespoke';
  const isSold = item.status === 'sold' || item.stock === 0;
  dossierAdd.disabled = isSold;
  dossierAdd.textContent = isSold ? 'Sold Out' : 'Reserve in Vault';

  invDossier.hidden = false;
  requestAnimationFrame(() => {
    invDossier.classList.add('open');
  });
}

function reserveInventoryItem(sku) {
  const item = INVENTORY.find((x) => x.sku === sku);
  if (!item || item.stock <= 0) return;
  const existing = cartItems.find((c) => c.id === item.id);
  if (existing) {
    existing.qty = Math.min(99, existing.qty + 1);
  } else {
    cartItems.push({
      id: item.id,
      sku: item.sku,
      name: item.name,
      spec: item.spec,
      price: item.price,
      qty: 1,
      thumb: item.img,
    });
  }
  updateCartBadge();
  showToast(`${item.name} added to your private vault.`);
}

function isInventoryOpen() {
  return !inventoryOverlay.hidden && inventoryOverlay.classList.contains('open');
}

function getActiveTabName() {
  if (!inventoryOverlay.hidden && inventoryOverlay.classList.contains('open')) return 'collection';
  if (!aboutOverlay.hidden && aboutOverlay.classList.contains('open')) return 'about';
  if (!contactOverlay.hidden && contactOverlay.classList.contains('open')) return 'contact';
  return 'home';
}

function closeSubOverlays() {
  closePieceDossier();
  vaultBackdrop.classList.remove('open');
  vaultDrawer.classList.remove('open');
  luxuryModal.classList.remove('open');
  const activeTab = getActiveTabName();
  const keepTab = activeTab !== 'home';
  modalOpen = keepTab;
  setActiveNav(activeTab);
  setTimeout(() => {
    vaultBackdrop.hidden = true;
    vaultDrawer.hidden = true;
    luxuryModal.hidden = true;
  }, 320);
  if (!keepTab) scheduleAutoplay();
}

function openMobileSidebar() {
  if (!mobileSidebar || !sidebarBackdrop) return;
  sidebarBackdrop.hidden = false;
  mobileSidebar.hidden = false;
  menuBtn.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => {
    sidebarBackdrop.classList.add('open');
    mobileSidebar.classList.add('open');
  });
}

function closeMobileSidebar() {
  if (!mobileSidebar || mobileSidebar.hidden) return;
  sidebarBackdrop.classList.remove('open');
  mobileSidebar.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  setTimeout(() => {
    if (!mobileSidebar.classList.contains('open')) {
      sidebarBackdrop.hidden = true;
      mobileSidebar.hidden = true;
    }
  }, 340);
}

function closeColDrawer() {
  if (colSidebar) colSidebar.classList.remove('drawer-open');
  if (colDrawerBackdrop) {
    colDrawerBackdrop.classList.remove('open');
    setTimeout(() => {
      if (colSidebar && !colSidebar.classList.contains('drawer-open')) {
        colDrawerBackdrop.hidden = true;
      }
    }, 260);
  }
  if (colMobileFilterBtn) colMobileFilterBtn.setAttribute('aria-expanded', 'false');
}

function openColDrawer() {
  if (!colSidebar) return;
  if (colDrawerBackdrop) {
    colDrawerBackdrop.hidden = false;
    requestAnimationFrame(() => colDrawerBackdrop.classList.add('open'));
  }
  colSidebar.classList.add('drawer-open');
  if (colMobileFilterBtn) colMobileFilterBtn.setAttribute('aria-expanded', 'true');
}

function closeOverlays() {
  modalOpen = false;
  closeMobileSidebar();
  closeColDrawer();
  closePieceDossier();
  body.classList.remove('inventory-open', 'collection-light');
  vaultBackdrop.classList.remove('open');
  vaultDrawer.classList.remove('open');
  luxuryModal.classList.remove('open');
  inventoryOverlay.classList.remove('open');
  aboutOverlay.classList.remove('open');
  contactOverlay.classList.remove('open');
  setActiveNav('home');
  setTimeout(() => {
    if (!modalOpen) {
      vaultBackdrop.hidden = true;
      vaultDrawer.hidden = true;
      luxuryModal.hidden = true;
      inventoryOverlay.hidden = true;
      aboutOverlay.hidden = true;
      contactOverlay.hidden = true;
    }
  }, 320);
  scheduleAutoplay();
}

function setCategoryFilter(cat) {
  invCategory = cat;
  if (inventoryFilters) {
    inventoryFilters.querySelectorAll('[data-cat]').forEach((b) => {
      const active = b.getAttribute('data-cat') === cat;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
  }
  if (colMobileCats) {
    colMobileCats.querySelectorAll('[data-cat]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-cat') === cat);
    });
  }
  renderInventory();
}

function resetAllFilters() {
  invCategory = 'all';
  invQuery = '';
  invOnlyInStock = false;
  invMetal = 'all';
  invPriceRange = 'all';
  if (invSearchInput) invSearchInput.value = '';
  if (invStockToggle) {
    invStockToggle.classList.remove('active');
    invStockToggle.setAttribute('aria-pressed', 'false');
  }
  if (invMaterialFilters) {
    invMaterialFilters.querySelectorAll('[data-metal]').forEach((b) => {
      const active = b.getAttribute('data-metal') === 'all';
      b.classList.toggle('active', active);
      b.setAttribute('aria-checked', String(active));
    });
  }
  if (invPriceFilters) {
    invPriceFilters.querySelectorAll('[data-price]').forEach((b) => {
      const active = b.getAttribute('data-price') === 'all';
      b.classList.toggle('active', active);
      b.setAttribute('aria-checked', String(active));
    });
  }
  setCategoryFilter('all');
}

function matchPriceRange(price, range) {
  if (range === 'under-8000') return price < 8000;
  if (range === '8000-9500') return price >= 8000 && price <= 9500;
  if (range === '9500-plus') return price > 9500;
  return true;
}

function renderInventory() {
  // Update category counts dynamically
  const catCounts = { all: INVENTORY.length };
  INVENTORY.forEach((item) => {
    catCounts[item.category] = (catCounts[item.category] || 0) + 1;
  });
  document.querySelectorAll('[data-cat-count]').forEach((el) => {
    const key = el.getAttribute('data-cat-count');
    el.textContent = String(catCounts[key] || 0);
  });

  const q = invQuery.trim().toLowerCase();
  let list = INVENTORY.filter((item) => {
    const matchCat = invCategory === 'all' || item.category === invCategory;
    const matchStock = !invOnlyInStock || item.stock > 0;
    const matchMetal = invMetal === 'all' || item.metal === invMetal;
    const matchPrice = matchPriceRange(item.price, invPriceRange);
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.metal.toLowerCase().includes(q) ||
      item.spec.toLowerCase().includes(q) ||
      item.certId.toLowerCase().includes(q);
    return matchCat && matchStock && matchMetal && matchPrice && matchQuery;
  });

  if (invSort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
  else if (invSort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  else if (invSort === 'carat-desc') list = [...list].sort((a, b) => b.carats - a.carats);

  if (inventoryCount) {
    inventoryCount.textContent = `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`;
  }

  // Active filter count for reset button & mobile badge
  const activeCount =
    (invCategory !== 'all' ? 1 : 0) +
    (invOnlyInStock ? 1 : 0) +
    (invMetal !== 'all' ? 1 : 0) +
    (invPriceRange !== 'all' ? 1 : 0) +
    (q ? 1 : 0);

  if (invResetFilters) invResetFilters.hidden = activeCount === 0;
  if (colMobileFilterBadge) {
    colMobileFilterBadge.hidden = activeCount === 0;
    colMobileFilterBadge.textContent = String(activeCount);
  }
  if (colDrawerApply) {
    colDrawerApply.textContent = `View ${list.length} ${list.length === 1 ? 'Piece' : 'Pieces'}`;
  }

  inventoryGrid.classList.toggle('view-list', invViewMode === 'list');

  if (list.length === 0) {
    inventoryGrid.innerHTML = '<div class="col-empty">No pieces match your current selection. Reset filters to view the full showroom.</div>';
    return;
  }

  const catLabels = {};
  CATEGORIES.forEach((c) => { catLabels[c.id] = c.name; });

  inventoryGrid.innerHTML = list
    .map((item, idx) => {
      const isSold = item.status === 'sold' || item.stock === 0;
      const stockClass = isSold ? 'out' : item.stock === 1 ? 'low' : '';
      const stockText = isSold ? 'Sold' : item.stock === 1 ? '1 of 1' : `${item.stock} Available`;
      const delay = prefersReducedMotion ? 0 : Math.min(idx * 45, 270);

      return `
        <article class="col-card" style="transition-delay: ${delay}ms">
          <div class="col-card-stage" data-inv-dossier="${item.sku}" title="Inspect gemological dossier">
            <div class="col-card-stage-bg" aria-hidden="true"></div>
            <img class="col-card-img" src="${item.img}" alt="${item.name}" loading="lazy">
          </div>
          <div class="col-card-body">
            <div class="col-card-top-meta">
              <span class="col-card-cat">${catLabels[item.category] || item.category}</span>
              <span class="col-card-avail ${stockClass}">
                <span class="col-status-dot" aria-hidden="true"></span>
                ${stockText}
              </span>
            </div>
            <h3 class="col-card-name">${item.name}</h3>
            <div class="col-card-spec">${item.metal}${item.carats ? ` · ${item.carats} CT` : ''}${item.clarity ? ` · ${item.clarity}` : ''}</div>
            <div class="col-card-foot">
              <span class="col-card-price">${formatPrice(item.price)}</span>
              <div class="col-card-actions">
                <button type="button" class="col-btn-dossier" data-inv-dossier="${item.sku}">Details</button>
                <button type="button" class="col-btn-reserve" data-inv-add="${item.sku}" ${isSold ? 'disabled' : ''}>
                  ${isSold ? 'Sold' : 'Reserve'}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      inventoryGrid.querySelectorAll('.col-card').forEach((card) => {
        card.classList.add('visible');
      });
    });
  });

  inventoryGrid.querySelectorAll('[data-inv-add]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      reserveInventoryItem(btn.getAttribute('data-inv-add'));
      if (!btn.disabled) {
        const orig = btn.textContent;
        btn.textContent = 'Added ✓';
        setTimeout(() => {
          btn.textContent = orig;
        }, 950);
      }
    });
  });

  inventoryGrid.querySelectorAll('[data-inv-dossier]').forEach((el) => {
    el.addEventListener('click', () => {
      openPieceDossier(el.getAttribute('data-inv-dossier'));
    });
  });

  const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  if (!prefersReducedMotion && !isTouchDevice) {
    inventoryGrid.querySelectorAll('.col-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        card.style.transitionDelay = '0ms';
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const normCardX = (x / rect.width - 0.5) * 2;
        const normCardY = (y / rect.height - 0.5) * 2;

        const tiltX = -normCardY * 12;
        const tiltY = normCardX * 14;

        card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-8px) scale(1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)';
      });
    });
  }
}

function openTabOverlay(tabName, subjectPreset) {
  clearAutoplay();
  modalOpen = true;
  closeColDrawer();
  closePieceDossier();
  vaultDrawer.hidden = true;
  vaultDrawer.classList.remove('open');
  luxuryModal.hidden = true;
  luxuryModal.classList.remove('open');
  vaultBackdrop.hidden = true;
  vaultBackdrop.classList.remove('open');

  const tabs = {
    collection: inventoryOverlay,
    about: aboutOverlay,
    contact: contactOverlay,
  };

  Object.entries(tabs).forEach(([key, el]) => {
    if (key !== tabName) {
      el.hidden = true;
      el.classList.remove('open');
    }
  });

  if (tabName === 'collection') {
    renderInventory();
    syncPublicInventory();
  }
  if (tabName === 'contact' && subjectPreset && cpSubject) {
    cpSubject.value = subjectPreset;
  }

  const targetEl = tabs[tabName];
  if (!targetEl) return;

  body.classList.add('inventory-open');
  body.classList.toggle('collection-light', tabName === 'collection' || tabName === 'about' || tabName === 'contact');
  setActiveNav(tabName);
  targetEl.hidden = false;
  targetEl.scrollTop = 0;
  requestAnimationFrame(() => {
    targetEl.classList.add('open');
  });
}

function openInventoryOverlay() {
  openTabOverlay('collection');
}

function renderVaultDrawer() {
  vaultItemsEl.innerHTML = '';
  if (cartItems.length === 0) {
    vaultItemsEl.innerHTML = '<p class="vault-empty">Your private vault is currently empty.<br>Select a bespoke piece and click <strong>Add to Cart</strong>.</p>';
    vaultTotalEl.textContent = '$0';
    vaultCheckoutBtn.disabled = true;
    return;
  }

  vaultCheckoutBtn.disabled = false;
  let total = 0;

  cartItems.forEach((item, idx) => {
    total += item.price * item.qty;
    const row = document.createElement('div');
    row.className = 'vault-item';
    row.innerHTML = `
      <img class="vault-thumb" src="${item.thumb}" alt="${item.name}">
      <div class="vault-item-info">
        <div class="vault-item-name">${item.name}</div>
        <div class="vault-item-meta">${formatPrice(item.price)} each · ${formatPrice(item.price * item.qty)}</div>
        <div class="vault-qty-row">
          <button type="button" class="vault-qty-btn" data-vdec="${idx}" aria-label="Decrease quantity">−</button>
          <span class="vault-qty-val">${item.qty}</span>
          <button type="button" class="vault-qty-btn" data-vinc="${idx}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button type="button" class="vault-remove" data-remove="${idx}">Remove</button>
    `;
    vaultItemsEl.appendChild(row);
  });

  vaultTotalEl.textContent = formatPrice(total);

  vaultItemsEl.querySelectorAll('[data-vdec]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.getAttribute('data-vdec'));
      const item = cartItems[i];
      if (!item) return;
      if (item.qty > 1) item.qty -= 1;
      else cartItems.splice(i, 1);
      updateCartBadge();
      renderVaultDrawer();
    });
  });

  vaultItemsEl.querySelectorAll('[data-vinc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.getAttribute('data-vinc'));
      const item = cartItems[i];
      if (!item) return;
      item.qty = Math.min(99, item.qty + 1);
      updateCartBadge();
      renderVaultDrawer();
    });
  });

  vaultItemsEl.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.getAttribute('data-remove'));
      cartItems.splice(i, 1);
      updateCartBadge();
      renderVaultDrawer();
    });
  });
}

function openVaultDrawer() {
  clearAutoplay();
  modalOpen = true;
  closePieceDossier();
  luxuryModal.hidden = true;
  luxuryModal.classList.remove('open');
  renderVaultDrawer();
  vaultBackdrop.hidden = false;
  vaultDrawer.hidden = false;
  requestAnimationFrame(() => {
    vaultBackdrop.classList.add('open');
    vaultDrawer.classList.add('open');
  });
}

function openModal(kicker, title, html, onMount) {
  clearAutoplay();
  modalOpen = true;
  closePieceDossier();
  vaultDrawer.hidden = true;
  vaultDrawer.classList.remove('open');
  modalKicker.textContent = kicker;
  modalTitle.textContent = title;
  modalBody.innerHTML = html;
  vaultBackdrop.hidden = false;
  luxuryModal.hidden = false;
  requestAnimationFrame(() => {
    vaultBackdrop.classList.add('open');
    luxuryModal.classList.add('open');
  });
  if (onMount) onMount();
}

function openCheckoutModal() {
  if (cartItems.length === 0) return;
  const totalQty = cartItems.reduce((sum, it) => sum + it.qty, 0);
  const totalVal = cartItems.reduce((sum, it) => sum + it.price * it.qty, 0);
  const orderRef = `MVVS-${Math.floor(100000 + Math.random() * 900000)}`;
  openModal(
    'PRIVATE ALLOCATION',
    'Confirm Vault Checkout',
    `<form id="checkout-form" class="modal-body" style="padding-top:0">
      <p>Allocation Reference: <strong style="color:#F5F5F5">${orderRef}</strong> · ${totalQty} piece${totalQty > 1 ? 's' : ''} totaling <strong style="color:#F5F5F5">${formatPrice(totalVal)}</strong>.</p>
      <div class="modal-field">
        <label for="co-name">Client Name</label>
        <input id="co-name" type="text" required placeholder="Full legal name">
      </div>
      <div class="modal-field">
        <label for="co-email">Private Email</label>
        <input id="co-email" type="email" required placeholder="client@domain.com">
      </div>
      <div class="modal-field">
        <label for="co-delivery">Delivery Method</label>
        <select id="co-delivery">
          <option>Insured Armored Courier (24–48h)</option>
          <option>Miami Design District — Private Pickup</option>
          <option>New York SoHo — Flagship Vault Pickup</option>
        </select>
      </div>
      <button type="submit" class="buy-btn" style="width:100%;height:44px;margin-top:6px">Confirm Allocation · ${formatPrice(totalVal)}</button>
    </form>`,
    () => {
      document.getElementById('checkout-form').addEventListener('submit', (e) => {
        e.preventDefault();
        cartItems.length = 0;
        updateCartBadge();
        closeSubOverlays();
        if (isInventoryOpen()) renderInventory();
        showToast(`Allocation ${orderRef} confirmed. Wire & courier dossier dispatched.`);
      });
    }
  );
}

vaultClose.addEventListener('click', closeSubOverlays);
modalClose.addEventListener('click', closeSubOverlays);
vaultBackdrop.addEventListener('click', closeSubOverlays);
vaultCheckoutBtn.addEventListener('click', openCheckoutModal);

/* ==========================================================================
   OPENING INTRO SEQUENCE
   ========================================================================== */
async function runIntro() {
  computeScale();

  if (prefersReducedMotion) {
    body.classList.remove('pre');
    document.querySelectorAll('.rise').forEach((el) => {
      el.style.opacity = '1';
    });
    wordBackEl.style.opacity = '1';
    wordFrontEl.style.opacity = '0.92';
    descEl.style.opacity = '0.84';
    sideSpec.style.opacity = '1';
    figures[0].visible = true;
    figures[0].y_u = 0;
    applyFigureTransform(0);
    setShadowProgress(1);
    return;
  }

  isBusy = true;
  const riseEls = Array.from(document.querySelectorAll('.rise'));
  riseEls.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = `translate3d(0, ${16 * U}px, 0)`;
  });

  const backOffX = -(108 + 520);
  const frontOffX = 620;
  wordBackEl.style.opacity = '0';
  wordBackEl.style.transform = `translate3d(${backOffX * U}px, 0, 0)`;
  wordFrontEl.style.opacity = '0';
  wordFrontEl.style.transform = `translate3d(${frontOffX * U}px, 0, 0)`;
  descEl.style.opacity = '0';
  descEl.style.transform = `translate3d(0, ${10 * U}px, 0)`;

  body.classList.remove('pre');

  // 0ms: UI rise
  tween(800, (eased) => {
    const y = 16 * (1 - eased) * U;
    riseEls.forEach((el) => {
      el.style.opacity = eased.toFixed(3);
      el.style.transform = `translate3d(0, ${y}px, 0)`;
    });
  }, 'out3');

  // 300ms: Back headline word from left
  wait(300).then(() => {
    tween(950, (eased, raw) => {
      const x = backOffX * (1 - eased) * U;
      wordBackEl.style.transform = `translate3d(${x}px, 0, 0)`;
      wordBackEl.style.opacity = Math.min(1, EASINGS.out3(raw) * 1.15).toFixed(3);
    }, 'out4');
  });

  // 1000ms: Front headline word from right + Product 01 drops in
  wait(1000).then(() => {
    tween(950, (eased, raw) => {
      const x = frontOffX * (1 - eased) * U;
      wordFrontEl.style.transform = `translate3d(${x}px, 0, 0)`;
      wordFrontEl.style.opacity = Math.min(0.92, EASINGS.out3(raw) * 1.07).toFixed(3);
    }, 'out4');
  });

  await wait(1000);
  const dropDone = dropInProduct(0, 1000);

  // 1500ms: Description fades in
  wait(500).then(() => {
    tween(900, (eased) => {
      descEl.style.opacity = (0.84 * eased).toFixed(3);
      descEl.style.transform = `translate3d(0, ${10 * (1 - eased) * U}px, 0)`;
    }, 'out3');
  });

  await dropDone;

  // 2450ms: Secondary provenance element slides out
  await wait(450);
  await sideSpecOut(850);

  isBusy = false;
  if (queuedBuy) {
    queuedBuy = false;
    await triggerAddToCart();
  } else if (queuedDirection !== null) {
    const dir = queuedDirection;
    queuedDirection = null;
    await switchVariant(dir);
  } else {
    scheduleAutoplay();
  }
}

/* ==========================================================================
   POINTER DRAG / MOBILE SWIPE & KEYBOARD NAVIGATION
   ========================================================================== */
let dragActive = false;
let dragLocked = false;
let dragStartX = 0;
let dragStartY = 0;
let dragDxPx = 0;

hero.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button, a')) return;
  if (isBusy || modalOpen) return;
  dragActive = true;
  dragLocked = false;
  dragStartX = e.clientX;
  dragStartY = e.clientY;
  dragDxPx = 0;
});

window.addEventListener('pointermove', (e) => {
  if (!dragActive) return;
  const dx = e.clientX - dragStartX;
  const dy = e.clientY - dragStartY;

  if (!dragLocked) {
    if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      dragLocked = true;
      hero.classList.add('dragging');
      clearAutoplay();
    } else if (Math.abs(dy) > 12) {
      dragActive = false;
      return;
    }
  }

  if (dragLocked && !prefersReducedMotion) {
    dragDxPx = dx;
    const dxU = dx / U;
    const f = figures[currentIndex];
    f.x_u = dxU * 0.35;
    f.rotDeg = dxU * 0.012;
    applyFigureTransform(currentIndex);
  }
});

async function endDrag() {
  if (!dragActive) return;
  dragActive = false;
  hero.classList.remove('dragging');

  if (!dragLocked) return;
  dragLocked = false;

  const f = figures[currentIndex];
  if (Math.abs(dragDxPx) > 60) {
    const dir = dragDxPx < 0 ? 1 : -1;
    f.x_u = 0;
    f.rotDeg = 0;
    applyFigureTransform(currentIndex);
    await switchVariant(dir);
  } else if (!prefersReducedMotion) {
    const startX = f.x_u;
    const startRot = f.rotDeg;
    await tween(520, (eased) => {
      f.x_u = startX * (1 - eased);
      f.rotDeg = startRot * (1 - eased);
      applyFigureTransform(currentIndex);
    }, 'out3');
    scheduleAutoplay();
  }
}

window.addEventListener('pointerup', endDrag);
window.addEventListener('pointercancel', endDrag);

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileSidebar && !mobileSidebar.hidden) {
    closeMobileSidebar();
    return;
  }
  if (e.key === 'Escape' && modalOpen) {
    const subOpen = !vaultDrawer.hidden || !luxuryModal.hidden;
    if (subOpen && getActiveTabName() !== 'home') closeSubOverlays();
    else closeOverlays();
    return;
  }
  if (modalOpen) return;
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    switchVariant(-1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    switchVariant(1);
  }
});

/* ==========================================================================
   UI & NAVIGATION LISTENERS
   ========================================================================== */
prevBtn.addEventListener('click', () => switchVariant(-1));
nextBtn.addEventListener('click', () => switchVariant(1));

qtyMinus.addEventListener('click', () => {
  quantity = Math.max(1, quantity - 1);
  qtyValue.textContent = String(quantity);
});

qtyPlus.addEventListener('click', () => {
  quantity = Math.min(9, quantity + 1);
  qtyValue.textContent = String(quantity);
});

buyBtn.addEventListener('click', () => triggerAddToCart());
cartBtn.addEventListener('click', openVaultDrawer);

document.getElementById('search-btn').addEventListener('click', () => {
  openModal(
    'COLLECTION',
    'Select Bespoke Piece',
    `<div class="modal-jump-list">
      ${VARIANTS.map((v, i) => `
        <button type="button" class="modal-jump-item" data-jump="${i}">
          <div>
            <strong style="color:#F5F5F5;display:block">${v.name}</strong>
            <span style="font-size:12px;opacity:.75">${v.spec}</span>
          </div>
          <span style="color:#F5F5F5;font-weight:500">${formatPrice(v.price)}</span>
        </button>
      `).join('')}
    </div>`,
    () => {
      modalBody.querySelectorAll('[data-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = Number(btn.getAttribute('data-jump'));
          closeOverlays();
          const diff = (target - currentIndex + VARIANTS.length) % VARIANTS.length;
          if (diff !== 0) switchVariant(diff === 2 ? -1 : diff);
        });
      });
    }
  );
});

function openFittingModal() {
  openModal(
    'BESPOKE FITTING',
    '3D Dental & Wrist Impression',
    `<form id="fitting-form" class="modal-body" style="padding-top:0">
      <div class="modal-field">
        <label for="fit-loc">Atelier Location</label>
        <select id="fit-loc">
          <option>Miami Design District — Private Salon</option>
          <option>New York SoHo — Flagship Vault</option>
          <option>Express 3D Home Impression Kit</option>
        </select>
      </div>
      <div class="modal-field">
        <label for="fit-email">Private Client Email</label>
        <input id="fit-email" type="email" required placeholder="client@domain.com">
      </div>
      <button type="submit" class="buy-btn" style="width:100%;height:44px;margin-top:6px">Confirm Fitting Request</button>
    </form>`,
    () => {
      document.getElementById('fitting-form').addEventListener('submit', (e) => {
        e.preventDefault();
        closeOverlays();
        showToast('Fitting appointment reserved. Our master jeweler will contact you.');
      });
    }
  );
}

function openConciergeModal() {
  openModal(
    'PRIVATE CLIENT',
    'CJ The Jeweler Concierge',
    `<form id="concierge-form" class="modal-body" style="padding-top:0">
      <p>Direct access to our gemologists for custom carat weights, 18K/Platinum allocations, and insured armored delivery.</p>
      <div class="modal-field">
        <label for="c-name">Full Name</label>
        <input id="c-name" type="text" required placeholder="Your name">
      </div>
      <div class="modal-field">
        <label for="c-piece">Piece of Interest</label>
        <select id="c-piece">
          ${VARIANTS.map((v, i) => `<option ${i === currentIndex ? 'selected' : ''}>${v.name} — ${formatPrice(v.price)}</option>`).join('')}
        </select>
      </div>
      <button type="submit" class="buy-btn" style="width:100%;height:44px;margin-top:6px">Request Private Callback</button>
    </form>`,
    () => {
      document.getElementById('concierge-form').addEventListener('submit', (e) => {
        e.preventDefault();
        closeOverlays();
        showToast('Concierge dossier opened. Expect a private response within 2 hours.');
      });
    }
  );
}

function openAtelierModal() {
  openModal(
    'THE ATELIER',
    'VVS1 Moissanite Provenance',
    `<p>Every CJ The Jeweler creation is hand-cast in solid 18K White Gold or 950 Platinum and micro-pavé set under 40× stereo microscopes.</p>
     <div class="atelier-grid">
       <div class="atelier-stat"><strong>2.65 RI</strong><span>Refractive index exceeding natural diamond fire</span></div>
       <div class="atelier-stat"><strong>D · VVS1</strong><span>Colorless clarity, GRA laser-inscribed</span></div>
       <div class="atelier-stat"><strong>950 PT</strong><span>Hypoallergenic high-density platinum</span></div>
       <div class="atelier-stat"><strong>4-Prong</strong><span>Hand-burnished micro-claw settings</span></div>
     </div>`
  );
}

document.getElementById('fitting-btn').addEventListener('click', openFittingModal);
document.getElementById('client-btn').addEventListener('click', openConciergeModal);

inventoryClose.addEventListener('click', closeOverlays);

invStockToggle.addEventListener('click', () => {
  invOnlyInStock = !invOnlyInStock;
  invStockToggle.classList.toggle('active', invOnlyInStock);
  invStockToggle.setAttribute('aria-pressed', String(invOnlyInStock));
  renderInventory();
});

dossierClose.addEventListener('click', closePieceDossier);
invDossier.addEventListener('click', (e) => {
  if (e.target === invDossier) closePieceDossier();
});

dossierStage.addEventListener('pointermove', (e) => {
  if (prefersReducedMotion) return;
  const r = dossierStage.getBoundingClientRect();
  const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
  const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
  dossierImg.style.transform = `perspective(700px) rotateY(${(nx * 9).toFixed(2)}deg) rotateX(${(-ny * 7).toFixed(2)}deg) scale(1.04)`;
});

dossierStage.addEventListener('pointerleave', () => {
  dossierImg.style.transform = '';
});

dossierAdd.addEventListener('click', () => {
  if (activeDossierSku) reserveInventoryItem(activeDossierSku);
});

dossierShowcase.addEventListener('click', () => {
  const item = INVENTORY.find((x) => x.sku === activeDossierSku);
  if (!item) return;
  if (item.variantIndex !== null) {
    closeOverlays();
    const diff = (item.variantIndex - currentIndex + VARIANTS.length) % VARIANTS.length;
    if (diff !== 0) switchVariant(diff === 2 ? -1 : diff);
  } else {
    closePieceDossier();
    openConciergeModal();
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && activeDossierSku) {
    e.stopImmediatePropagation();
    closePieceDossier();
  }
}, true);

inventoryFilters.querySelectorAll('[data-cat]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setCategoryFilter(btn.getAttribute('data-cat'));
  });
});

if (colMobileCats) {
  colMobileCats.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setCategoryFilter(btn.getAttribute('data-cat'));
    });
  });
}

if (invMaterialFilters) {
  invMaterialFilters.querySelectorAll('[data-metal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      invMetal = btn.getAttribute('data-metal');
      invMaterialFilters.querySelectorAll('[data-metal]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-checked', String(active));
      });
      renderInventory();
    });
  });
}

if (invPriceFilters) {
  invPriceFilters.querySelectorAll('[data-price]').forEach((btn) => {
    btn.addEventListener('click', () => {
      invPriceRange = btn.getAttribute('data-price');
      invPriceFilters.querySelectorAll('[data-price]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-checked', String(active));
      });
      renderInventory();
    });
  });
}

if (invResetFilters) {
  invResetFilters.addEventListener('click', resetAllFilters);
}

if (colViewToggle) {
  colViewToggle.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      invViewMode = btn.getAttribute('data-view');
      colViewToggle.querySelectorAll('[data-view]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderInventory();
    });
  });
}

if (colMobileFilterBtn) colMobileFilterBtn.addEventListener('click', openColDrawer);
if (colDrawerClose) colDrawerClose.addEventListener('click', closeColDrawer);
if (colDrawerApply) colDrawerApply.addEventListener('click', closeColDrawer);
if (colDrawerBackdrop) colDrawerBackdrop.addEventListener('click', closeColDrawer);

invSearchInput.addEventListener('input', (e) => {
  invQuery = e.target.value;
  renderInventory();
});

invSortSelect.addEventListener('change', (e) => {
  invSort = e.target.value;
  renderInventory();
});

aboutClose.addEventListener('click', closeOverlays);
contactClose.addEventListener('click', closeOverlays);

const aboutStageImg = document.getElementById('about-stage-img');
const aboutStageCaption = document.getElementById('about-stage-caption');
document.querySelectorAll('.about-thumb-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.about-thumb-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    if (aboutStageImg) aboutStageImg.src = btn.getAttribute('data-about-src');
    if (aboutStageCaption) aboutStageCaption.textContent = btn.getAttribute('data-about-cap');
  });
});

contactPageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  contactPageForm.reset();
  showToast('Private concierge request received. Expect a response within 2 hours.');
});

if (menuBtn) menuBtn.addEventListener('click', openMobileSidebar);
if (sidebarClose) sidebarClose.addEventListener('click', closeMobileSidebar);
if (sidebarBackdrop) sidebarBackdrop.addEventListener('click', closeMobileSidebar);
if (sidebarFitting) {
  sidebarFitting.addEventListener('click', () => {
    closeMobileSidebar();
    openFittingModal();
  });
}
if (sidebarVault) {
  sidebarVault.addEventListener('click', () => {
    closeMobileSidebar();
    openVaultDrawer();
  });
}

document.querySelectorAll('[data-nav]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.getAttribute('data-nav');
    closeMobileSidebar();
    if (target === 'collection') openTabOverlay('collection');
    else if (target === 'about') openTabOverlay('about');
    else if (target === 'contact') openTabOverlay('contact');
    else closeOverlays();
  });
});

window.addEventListener('resize', () => {
  computeScale();
});

/* ==========================================================================
   MAIN ANIMATION LOOP (Tweens + Subtle 3D Levitation + Specular Light Sweep)
   ========================================================================== */
function tick(now) {
  for (let i = activeTweens.length - 1; i >= 0; i--) {
    const tw = activeTweens[i];
    const raw = Math.min(1, (now - tw.start) / tw.duration);
    const eased = tw.ease(raw);
    tw.onUpdate(eased, raw);
    if (raw >= 1) {
      activeTweens.splice(i, 1);
      tw.resolve();
    }
  }

  const tSec = now * 0.001;
  const f = figures[currentIndex];
  if (f && f.visible && f.floating && !prefersReducedMotion) {
    f.floatY_u = Math.sin(tSec * 1.35) * 6;
    f.floatRotY = Math.sin(tSec * 0.65) * 4.5;
    f.floatRotX = Math.cos(tSec * 0.5) * 2.0;
    applyFigureTransform(currentIndex);

    const sheenX = Math.sin(tSec * 0.8) * 14;
    const sheenY = Math.cos(tSec * 0.6) * 10;
    f.sheen.style.transform = `translate3d(${sheenX}px, ${sheenY}px, 0)`;
    f.sheen.style.opacity = (0.58 + 0.25 * Math.sin(tSec * 1.4)).toFixed(3);
  }


  requestAnimationFrame(tick);
}

/* ==========================================================================
   BOOTSTRAP (Wait for fonts + image decode, 4s failsafe)
   ========================================================================== */
computeScale();
applyVariantContent(VARIANTS[0]);
requestAnimationFrame(tick);

const preloadImages = Promise.all(
  figures
    .filter((f) => f.media && f.media.tagName === 'IMG')
    .map((f) => (f.media.decode ? f.media.decode().catch(() => {}) : Promise.resolve()))
);
const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
const failsafe = wait(4000);

Promise.race([Promise.all([fontsReady, preloadImages]), failsafe]).then(() => {
  runIntro();
});


/* ==========================================================================
   LIVE INVENTORY SYNC (CONNECTS PUBLIC SHOWROOM TO PERSISTENT BACKEND)
   ========================================================================== */
function syncCategoryAndMaterialFilters() {
  if (inventoryFilters && CATEGORIES.length > 0) {
    const html = [
      `<button type="button" class="col-filter ${invCategory === 'all' ? 'active' : ''}" data-cat="all" role="tab" aria-selected="${invCategory === 'all'}">
        <span>All Pieces</span>
        <span class="col-filter-count" data-cat-count="all">${INVENTORY.length}</span>
      </button>`,
      ...CATEGORIES.map((c) => {
        const active = invCategory === c.id;
        return `<button type="button" class="col-filter ${active ? 'active' : ''}" data-cat="${c.id}" role="tab" aria-selected="${active}">
          <span>${c.name}</span>
          <span class="col-filter-count" data-cat-count="${c.id}">0</span>
        </button>`;
      }),
    ].join('');
    inventoryFilters.innerHTML = html;
    inventoryFilters.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => setCollectionCategory(btn.getAttribute('data-cat')));
    });
  }

  if (colMobileCats && CATEGORIES.length > 0) {
    colMobileCats.innerHTML = [
      `<button type="button" class="col-mobile-cat ${invCategory === 'all' ? 'active' : ''}" data-cat="all">All Pieces</button>`,
      ...CATEGORIES.map((c) => `<button type="button" class="col-mobile-cat ${invCategory === c.id ? 'active' : ''}" data-cat="${c.id}">${c.name}</button>`),
    ].join('');
    colMobileCats.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => setCollectionCategory(btn.getAttribute('data-cat')));
    });
  }

  if (invMaterialFilters) {
    const metals = Array.from(new Set(INVENTORY.map((i) => i.metal).filter(Boolean)));
    invMaterialFilters.innerHTML = [
      `<button type="button" class="col-radio-opt ${invMetal === 'all' ? 'active' : ''}" data-metal="all" role="radio" aria-checked="${invMetal === 'all'}">
        <span class="col-radio-dot" aria-hidden="true"></span>
        <span>All Metals</span>
      </button>`,
      ...metals.map((m) => {
        const active = invMetal === m;
        return `<button type="button" class="col-radio-opt ${active ? 'active' : ''}" data-metal="${m}" role="radio" aria-checked="${active}">
          <span class="col-radio-dot" aria-hidden="true"></span>
          <span>${m}</span>
        </button>`;
      }),
    ].join('');
    invMaterialFilters.querySelectorAll('[data-metal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        invMetal = btn.getAttribute('data-metal');
        invMaterialFilters.querySelectorAll('[data-metal]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-checked', String(active));
        });
        renderInventory();
      });
    });
  }
}

async function syncPublicInventory() {
  try {
    const res = await fetch('/api/inventory', { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data.categories) && data.categories.length > 0) {
      CATEGORIES = data.categories;
    }
    if (Array.isArray(data.products)) {
      INVENTORY = data.products;
    }
    syncCategoryAndMaterialFilters();
    renderInventory();
  } catch (_) {
    // Fallback to embedded catalog if offline
  }
}

syncPublicInventory();
