(function () {
  'use strict';

  // State
  const state = {
    user: null,
    products: [],
    categories: [],
    currentView: 'overview',
    invSearch: '',
    invCat: 'all',
    invStatus: 'all',
    invSort: 'newest',
    page: 1,
    pageSize: 10,
    editingId: null,
    formImages: [],
    formStatus: 'available',
    saving: false,
  };

  // Elements
  const authScreen = document.getElementById('auth-screen');
  const adminApp = document.getElementById('admin-app');
  const loginForm = document.getElementById('login-form');
  const loginError = document.getElementById('login-error');
  const loginSubmit = document.getElementById('login-submit');
  const sidebar = document.getElementById('sidebar');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const toastStack = document.getElementById('toast-stack');

  // Views
  const views = {
    overview: document.getElementById('view-overview'),
    inventory: document.getElementById('view-inventory'),
    'add-product': document.getElementById('view-product-form'),
    categories: document.getElementById('view-categories'),
    settings: document.getElementById('view-settings'),
  };

  // Helpers
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatPrice(val) {
    return '$' + Number(val || 0).toLocaleString('en-US');
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function showToast(msg, isError = false) {
    const el = document.createElement('div');
    el.className = 'toast' + (isError ? ' error' : '');
    el.textContent = msg;
    toastStack.appendChild(el);
    setTimeout(() => el.remove(), 3400);
  }

  async function api(url, options = {}) {
    const res = await fetch(url, {
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (res.status === 401 && url !== '/api/auth/login' && url !== '/api/auth/me') {
        showAuth();
      }
      throw new Error(data.error || 'Request failed');
    }
    return data;
  }

  // Auth Flow
  function showAuth() {
    state.user = null;
    adminApp.hidden = true;
    authScreen.hidden = false;
  }

  function showApp(user) {
    state.user = user;
    document.getElementById('admin-display-name').textContent = user.displayName || 'CJ The Jeweler Owner';
    document.getElementById('admin-username').textContent = '@' + (user.username || 'admin');
    authScreen.hidden = true;
    adminApp.hidden = false;
    loadDashboardData();
  }

  async function checkSession() {
    try {
      const data = await api('/api/auth/me');
      if (data.authenticated) {
        showApp(data.user);
      } else {
        showAuth();
      }
    } catch {
      showAuth();
    }
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.hidden = true;
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    if (!username || !password) {
      loginError.textContent = 'Please enter both username and password.';
      loginError.hidden = false;
      return;
    }
    loginSubmit.disabled = true;
    loginSubmit.textContent = 'Signing in...';
    try {
      const data = await api('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      });
      document.getElementById('login-password').value = '';
      showApp(data.user);
    } catch (err) {
      loginError.textContent = err.message;
      loginError.hidden = false;
    } finally {
      loginSubmit.disabled = false;
      loginSubmit.textContent = 'Sign In';
    }
  });

  document.getElementById('logout-btn').addEventListener('click', async () => {
    try {
      await api('/api/auth/logout', { method: 'POST' });
    } catch {}
    showAuth();
    showToast('Signed out');
  });

  // Navigation
  function closeMobileSidebar() {
    sidebar.classList.remove('open');
    sidebarBackdrop.hidden = true;
  }

  mobileMenuBtn.addEventListener('click', () => {
    sidebar.classList.add('open');
    sidebarBackdrop.hidden = false;
  });
  sidebarBackdrop.addEventListener('click', closeMobileSidebar);

  function switchView(viewName, options = {}) {
    state.currentView = viewName;
    Object.entries(views).forEach(([k, el]) => {
      el.hidden = k !== viewName;
    });
    document.querySelectorAll('.nav-item[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-view') === viewName);
    });
    closeMobileSidebar();

    if (viewName === 'add-product' && !options.keepEdit) {
      openProductForm(null);
    }
    if (viewName === 'overview') renderOverview();
    if (viewName === 'inventory') renderInventoryTable();
    if (viewName === 'categories') renderCategories();
  }

  document.querySelectorAll('.nav-item[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.getAttribute('data-view')));
  });

  // Data Loading
  async function loadDashboardData() {
    try {
      const data = await api('/api/admin/inventory');
      state.products = Array.isArray(data.products) ? data.products : [];
      state.categories = Array.isArray(data.categories) ? data.categories : [];
      populateCategorySelects();
      renderOverview();
      renderInventoryTable();
      renderCategories();
    } catch (err) {
      showToast(err.message, true);
    }
  }

  function getCategoryName(catId) {
    const found = state.categories.find((c) => c.id === catId);
    return found ? found.name : catId || 'Uncategorized';
  }

  function populateCategorySelects() {
    const filterSel = document.getElementById('inv-filter-cat');
    const prevFilter = filterSel.value || 'all';
    filterSel.innerHTML =
      '<option value="all">All Categories</option>' +
      state.categories.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('');
    filterSel.value = state.categories.some((c) => c.id === prevFilter) ? prevFilter : 'all';

    const formSel = document.getElementById('pf-category');
    const prevForm = formSel.value;
    formSel.innerHTML = state.categories
      .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`)
      .join('');
    if (prevForm && state.categories.some((c) => c.id === prevForm)) {
      formSel.value = prevForm;
    }
  }

  // Overview
  function renderOverview() {
    const total = state.products.length;
    const available = state.products.filter((p) => p.status === 'available').length;
    const sold = state.products.filter((p) => p.status === 'sold').length;
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const recentCount = state.products.filter((p) => {
      const t = new Date(p.createdAt).getTime();
      return !Number.isNaN(t) && t >= weekAgo;
    }).length;

    document.getElementById('stat-total').textContent = String(total);
    document.getElementById('stat-available').textContent = String(available);
    document.getElementById('stat-sold').textContent = String(sold);
    document.getElementById('stat-recent').textContent = String(recentCount);

    const recentList = document.getElementById('recent-list');
    const sorted = [...state.products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
    if (sorted.length === 0) {
      recentList.innerHTML = '<div class="empty-state"><p>No products yet. Add your first jewelry piece.</p></div>';
      return;
    }

    recentList.innerHTML = sorted
      .map((p) => {
        const imgSrc = '/' + String(p.img || 'assets/ring.png').replace(/^\/+/, '');
        const statusCls = p.status === 'sold' ? 'status-sold' : p.status === 'draft' ? 'status-draft' : 'status-available';
        const statusLabel = p.status === 'sold' ? 'Sold' : p.status === 'draft' ? 'Draft' : 'Available';
        return `
          <div class="recent-row">
            <img class="recent-thumb" src="${escapeHtml(imgSrc)}" alt="${escapeHtml(p.name)}">
            <div class="recent-info">
              <strong>${escapeHtml(p.name)}</strong>
              <span>${escapeHtml(p.sku)} · ${escapeHtml(getCategoryName(p.category))}</span>
            </div>
            <div class="recent-meta">
              <span class="status-pill ${statusCls}"><span class="status-dot"></span>${statusLabel}</span>
              <span class="recent-price">${formatPrice(p.price)}</span>
              <button type="button" class="action-btn" data-edit-id="${escapeHtml(p.id)}">Edit</button>
            </div>
          </div>
        `;
      })
      .join('');

    recentList.querySelectorAll('[data-edit-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prod = state.products.find((x) => x.id === btn.getAttribute('data-edit-id'));
        if (prod) openProductForm(prod);
      });
    });
  }

  document.getElementById('overview-add-btn').addEventListener('click', () => switchView('add-product'));
  document.getElementById('overview-view-all').addEventListener('click', () => switchView('inventory'));
  document.getElementById('inv-add-btn').addEventListener('click', () => switchView('add-product'));

  // Inventory Table
  function renderInventoryTable() {
    const q = state.invSearch.trim().toLowerCase();
    let list = state.products.filter((p) => {
      const matchQ = !q || (p.name || '').toLowerCase().includes(q) || (p.sku || '').toLowerCase().includes(q);
      const matchCat = state.invCat === 'all' || p.category === state.invCat;
      const matchStatus = state.invStatus === 'all' || p.status === state.invStatus;
      return matchQ && matchCat && matchStatus;
    });

    if (state.invSort === 'newest') {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (state.invSort === 'oldest') {
      list.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (state.invSort === 'price-desc') {
      list.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (state.invSort === 'price-asc') {
      list.sort((a, b) => (a.price || 0) - (b.price || 0));
    }

    document.getElementById('inv-summary-text').textContent =
      `${list.length} ${list.length === 1 ? 'piece' : 'pieces'} shown`;

    const totalPages = Math.max(1, Math.ceil(list.length / state.pageSize));
    if (state.page > totalPages) state.page = totalPages;
    const start = (state.page - 1) * state.pageSize;
    const pageItems = list.slice(start, start + state.pageSize);

    const tbody = document.getElementById('inv-table-body');
    const emptyEl = document.getElementById('inv-empty');
    const pagEl = document.getElementById('inv-pagination');

    if (list.length === 0) {
      tbody.innerHTML = '';
      emptyEl.hidden = false;
      pagEl.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    tbody.innerHTML = pageItems
      .map((p) => {
        const imgSrc = '/' + String(p.img || 'assets/ring.png').replace(/^\/+/, '');
        const statusCls = p.status === 'sold' ? 'status-sold' : p.status === 'draft' ? 'status-draft' : 'status-available';
        const statusLabel = p.status === 'sold' ? 'Sold' : p.status === 'draft' ? 'Draft' : 'Available';
        const toggleLabel = p.status === 'sold' ? 'Mark Available' : 'Mark Sold';
        const nextStatus = p.status === 'sold' ? 'available' : 'sold';
        return `
          <tr>
            <td>
              <div class="prod-cell">
                <img class="prod-thumb" src="${escapeHtml(imgSrc)}" alt="${escapeHtml(p.name)}">
                <div>
                  <span class="prod-name">${escapeHtml(p.name)}</span>
                  <span class="prod-sub">${escapeHtml(p.metal || '')}${p.stoneType ? ' · ' + escapeHtml(p.stoneType) : ''}</span>
                </div>
              </div>
            </td>
            <td><span class="sku-code">${escapeHtml(p.sku)}</span></td>
            <td>${escapeHtml(getCategoryName(p.category))}</td>
            <td class="price-cell">${formatPrice(p.price)}</td>
            <td><span class="status-pill ${statusCls}"><span class="status-dot"></span>${statusLabel}</span></td>
            <td class="date-cell">${formatDate(p.createdAt)}</td>
            <td>
              <div class="row-actions">
                <button type="button" class="action-btn" data-edit="${escapeHtml(p.id)}">Edit</button>
                <button type="button" class="action-btn" data-toggle-id="${escapeHtml(p.id)}" data-next="${nextStatus}">${toggleLabel}</button>
                <button type="button" class="action-btn danger" data-delete="${escapeHtml(p.id)}">Delete</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    if (list.length > state.pageSize) {
      pagEl.hidden = false;
      document.getElementById('pag-info').textContent = `Page ${state.page} of ${totalPages} (${list.length} items)`;
      document.getElementById('pag-prev').disabled = state.page <= 1;
      document.getElementById('pag-next').disabled = state.page >= totalPages;
    } else {
      pagEl.hidden = true;
    }

    tbody.querySelectorAll('[data-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const prod = state.products.find((x) => x.id === btn.getAttribute('data-edit'));
        if (prod) openProductForm(prod);
      });
    });

    tbody.querySelectorAll('[data-toggle-id]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-toggle-id');
        const status = btn.getAttribute('data-next');
        btn.disabled = true;
        try {
          await api(`/api/admin/products/${encodeURIComponent(id)}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status }),
          });
          await loadDashboardData();
          showToast(status === 'sold' ? 'Marked as sold' : 'Marked as available');
        } catch (err) {
          showToast(err.message, true);
          btn.disabled = false;
        }
      });
    });

    tbody.querySelectorAll('[data-delete]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-delete');
        const prod = state.products.find((x) => x.id === id);
        if (!prod) return;
        openConfirmModal({
          title: 'Delete Product',
          message: `Permanently delete "${prod.name}" (${prod.sku})? This will remove it from both the admin inventory and public storefront.`,
          confirmText: 'Delete Product',
          onConfirm: async () => {
            await api(`/api/admin/products/${encodeURIComponent(id)}`, { method: 'DELETE' });
            await loadDashboardData();
            showToast('Product deleted');
          },
        });
      });
    });
  }

  document.getElementById('inv-search').addEventListener('input', (e) => {
    state.invSearch = e.target.value;
    state.page = 1;
    renderInventoryTable();
  });
  document.getElementById('inv-filter-cat').addEventListener('change', (e) => {
    state.invCat = e.target.value;
    state.page = 1;
    renderInventoryTable();
  });
  document.getElementById('inv-filter-status').addEventListener('change', (e) => {
    state.invStatus = e.target.value;
    state.page = 1;
    renderInventoryTable();
  });
  document.getElementById('inv-sort').addEventListener('change', (e) => {
    state.invSort = e.target.value;
    renderInventoryTable();
  });
  document.getElementById('inv-reset-btn').addEventListener('click', () => {
    state.invSearch = '';
    state.invCat = 'all';
    state.invStatus = 'all';
    document.getElementById('inv-search').value = '';
    document.getElementById('inv-filter-cat').value = 'all';
    document.getElementById('inv-filter-status').value = 'all';
    renderInventoryTable();
  });
  document.getElementById('pag-prev').addEventListener('click', () => {
    if (state.page > 1) { state.page--; renderInventoryTable(); }
  });
  document.getElementById('pag-next').addEventListener('click', () => {
    state.page++;
    renderInventoryTable();
  });

  // Add / Edit Product Form
  function generateSku(catId) {
    const prefix = (catId || 'GLS').slice(0, 3).toUpperCase();
    const num = Math.floor(100 + Math.random() * 900);
    return `CJJ-${prefix}-${num}`;
  }

  function openProductForm(product) {
    state.editingId = product ? product.id : null;
    switchView('add-product', { keepEdit: true });

    document.getElementById('form-page-title').textContent = product ? 'Edit Product' : 'Add Product';
    document.getElementById('form-page-subtitle').textContent = product
      ? `Updating ${product.name} (${product.sku})`
      : 'Create a new piece for the CJ The Jeweler catalog.';

    document.getElementById('pf-id').value = product ? product.id : '';
    document.getElementById('pf-name').value = product ? product.name || '' : '';
    document.getElementById('pf-desc').value = product ? product.desc || '' : '';
    document.getElementById('pf-price').value = product ? product.price ?? '' : '';

    const catSel = document.getElementById('pf-category');
    if (product && product.category) catSel.value = product.category;
    else if (state.categories[0]) catSel.value = state.categories[0].id;

    document.getElementById('pf-sku').value = product ? product.sku || '' : generateSku(catSel.value);
    document.getElementById('pf-jewelry-type').value = product?.jewelryType || 'Ring';
    document.getElementById('pf-metal').value = product?.metal || '18K White Gold';
    document.getElementById('pf-stone').value = product?.stoneType || 'Moissanite';
    document.getElementById('pf-sizes').value = product?.sizes || '';
    document.getElementById('pf-carats').value = product?.carats || '';
    document.getElementById('pf-spec').value = product?.spec || '';

    state.formImages = product
      ? (Array.isArray(product.images) && product.images.length ? [...product.images] : product.img ? [product.img] : [])
      : [];
    renderImagePreviews();

    setFormStatus(product?.status === 'sold' ? 'sold' : 'available');
  }

  function setFormStatus(status) {
    state.formStatus = status;
    document.querySelectorAll('.seg-btn[data-status]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-status') === status);
    });
  }

  document.querySelectorAll('.seg-btn[data-status]').forEach((btn) => {
    btn.addEventListener('click', () => setFormStatus(btn.getAttribute('data-status')));
  });

  document.getElementById('pf-category').addEventListener('change', (e) => {
    if (!state.editingId) {
      const skuInput = document.getElementById('pf-sku');
      if (!skuInput.value || skuInput.value.startsWith('CJJ-')) {
        skuInput.value = generateSku(e.target.value);
      }
    }
  });

  document.getElementById('form-back-btn').addEventListener('click', () => switchView('inventory'));
  document.getElementById('pf-cancel-btn').addEventListener('click', () => switchView('inventory'));

  // Image Upload + Preview + Reorder + Primary
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('pf-file-input');

  dropZone.addEventListener('click', () => fileInput.click());
  dropZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); }
  });
  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
  });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    if (e.dataTransfer.files?.length) handleFiles(e.dataTransfer.files);
  });
  fileInput.addEventListener('change', () => {
    if (fileInput.files?.length) handleFiles(fileInput.files);
    fileInput.value = '';
  });

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  }

  async function handleFiles(fileList) {
    for (const file of Array.from(fileList)) {
      if (!file.type.startsWith('image/')) {
        showToast(`${file.name} is not an image.`, true);
        continue;
      }
      try {
        const dataUrl = await readFileAsDataUrl(file);
        const res = await api('/api/admin/upload', {
          method: 'POST',
          body: JSON.stringify({ filename: file.name, mimeType: file.type, data: dataUrl }),
        });
        state.formImages.push(res.url);
        renderImagePreviews();
      } catch (err) {
        showToast(err.message, true);
      }
    }
  }

  function renderImagePreviews() {
    const wrap = document.getElementById('image-previews');
    if (state.formImages.length === 0) {
      wrap.innerHTML = '';
      return;
    }
    wrap.innerHTML = state.formImages
      .map((url, idx) => {
        const src = '/' + String(url).replace(/^\/+/, '');
        const isPrimary = idx === 0;
        return `
          <div class="preview-card ${isPrimary ? 'is-primary' : ''}">
            ${isPrimary ? '<span class="preview-badge">Primary</span>' : ''}
            <img src="${escapeHtml(src)}" alt="Product preview ${idx + 1}">
            <div class="preview-controls">
              <div>
                ${idx > 0 ? `<button type="button" class="preview-btn" data-move-left="${idx}" title="Move left">←</button>` : ''}
                ${idx < state.formImages.length - 1 ? `<button type="button" class="preview-btn" data-move-right="${idx}" title="Move right">→</button>` : ''}
              </div>
              ${!isPrimary ? `<button type="button" class="preview-btn" data-primary="${idx}">Primary</button>` : ''}
              <button type="button" class="preview-btn remove" data-remove-img="${idx}">Remove</button>
            </div>
          </div>
        `;
      })
      .join('');

    wrap.querySelectorAll('[data-primary]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-primary'));
        const [picked] = state.formImages.splice(idx, 1);
        state.formImages.unshift(picked);
        renderImagePreviews();
      });
    });
    wrap.querySelectorAll('[data-move-left]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-move-left'));
        [state.formImages[idx - 1], state.formImages[idx]] = [state.formImages[idx], state.formImages[idx - 1]];
        renderImagePreviews();
      });
    });
    wrap.querySelectorAll('[data-move-right]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-move-right'));
        [state.formImages[idx + 1], state.formImages[idx]] = [state.formImages[idx], state.formImages[idx + 1]];
        renderImagePreviews();
      });
    });
    wrap.querySelectorAll('[data-remove-img]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-remove-img'));
        state.formImages.splice(idx, 1);
        renderImagePreviews();
      });
    });
  }

  async function saveProduct(overrideStatus) {
    if (state.saving) return;
    const name = document.getElementById('pf-name').value.trim();
    const priceVal = document.getElementById('pf-price').value;
    const category = document.getElementById('pf-category').value;

    if (!name) {
      showToast('Product name is required.', true);
      document.getElementById('pf-name').focus();
      return;
    }
    if (priceVal === '' || Number(priceVal) < 0) {
      showToast('Please enter a valid price.', true);
      document.getElementById('pf-price').focus();
      return;
    }

    const metal = document.getElementById('pf-metal').value;
    const stoneType = document.getElementById('pf-stone').value;
    const caratsRaw = document.getElementById('pf-carats').value;
    const customSpec = document.getElementById('pf-spec').value.trim();
    const status = overrideStatus || state.formStatus;

    const payload = {
      name,
      desc: document.getElementById('pf-desc').value.trim(),
      price: Number(priceVal),
      category,
      sku: document.getElementById('pf-sku').value.trim(),
      jewelryType: document.getElementById('pf-jewelry-type').value,
      metal,
      stoneType,
      sizes: document.getElementById('pf-sizes').value.trim(),
      carats: caratsRaw ? Number(caratsRaw) : 0,
      spec: customSpec || `${metal} · ${stoneType}`,
      images: state.formImages.length ? state.formImages : ['assets/ring.png'],
      img: state.formImages[0] || 'assets/ring.png',
      status,
    };

    const saveBtn = document.getElementById('pf-save-btn');
    const draftBtn = document.getElementById('pf-draft-btn');
    state.saving = true;
    saveBtn.disabled = true;
    draftBtn.disabled = true;
    saveBtn.textContent = 'Saving...';

    try {
      if (state.editingId) {
        await api(`/api/admin/products/${encodeURIComponent(state.editingId)}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        showToast('Product updated');
      } else {
        await api('/api/admin/products', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        showToast(status === 'draft' ? 'Saved as draft' : 'Product added to inventory');
      }
      await loadDashboardData();
      switchView('inventory');
    } catch (err) {
      showToast(err.message, true);
    } finally {
      state.saving = false;
      saveBtn.disabled = false;
      draftBtn.disabled = false;
      saveBtn.textContent = 'Save Product';
    }
  }

  document.getElementById('product-form').addEventListener('submit', (e) => {
    e.preventDefault();
    saveProduct(null);
  });
  document.getElementById('pf-draft-btn').addEventListener('click', () => saveProduct('draft'));

  // Categories
  function renderCategories() {
    const tbody = document.getElementById('cat-table-body');
    tbody.innerHTML = state.categories
      .map((cat) => {
        const count = state.products.filter((p) => p.category === cat.id).length;
        return `
          <tr>
            <td><strong>${escapeHtml(cat.name)}</strong></td>
            <td>${count} ${count === 1 ? 'product' : 'products'}</td>
            <td>
              <div class="row-actions">
                <button type="button" class="action-btn" data-cat-rename="${escapeHtml(cat.id)}">Rename</button>
                <button type="button" class="action-btn danger" data-cat-del="${escapeHtml(cat.id)}">Delete</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    tbody.querySelectorAll('[data-cat-rename]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-cat-rename');
        const cat = state.categories.find((c) => c.id === id);
        if (!cat) return;
        const inputHtml = `<div class="field"><label for="modal-rename-input">Category Name</label><input id="modal-rename-input" type="text" value="${escapeHtml(cat.name)}"></div>`;
        openConfirmModal({
          title: 'Rename Category',
          message: `Update the display name for "${cat.name}".`,
          extraHtml: inputHtml,
          confirmText: 'Save Name',
          confirmClass: 'btn-primary',
          onConfirm: async () => {
            const val = document.getElementById('modal-rename-input').value.trim();
            if (!val) throw new Error('Category name cannot be empty.');
            await api(`/api/admin/categories/${encodeURIComponent(id)}`, {
              method: 'PUT',
              body: JSON.stringify({ name: val }),
            });
            await loadDashboardData();
            showToast('Category renamed');
          },
        });
      });
    });

    tbody.querySelectorAll('[data-cat-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-cat-del');
        const cat = state.categories.find((c) => c.id === id);
        if (!cat) return;
        const count = state.products.filter((p) => p.category === id).length;
        const others = state.categories.filter((c) => c.id !== id);

        if (count > 0 && others.length === 0) {
          showToast('Create another category before deleting the last category with products.', true);
          return;
        }

        let extraHtml = '';
        if (count > 0) {
          const opts = others.map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.name)}</option>`).join('');
          extraHtml = `<div class="field"><label for="modal-reassign-select">Reassign ${count} product(s) to</label><select id="modal-reassign-select">${opts}</select></div>`;
        }

        openConfirmModal({
          title: 'Delete Category',
          message: count > 0
            ? `"${cat.name}" currently contains ${count} product(s). Select a category to reassign them before deleting.`
            : `Permanently delete the "${cat.name}" category?`,
          extraHtml,
          confirmText: count > 0 ? 'Reassign & Delete' : 'Delete Category',
          onConfirm: async () => {
            const target = count > 0 ? document.getElementById('modal-reassign-select').value : '';
            const qs = target ? `?reassignTo=${encodeURIComponent(target)}` : '';
            await api(`/api/admin/categories/${encodeURIComponent(id)}${qs}`, { method: 'DELETE' });
            await loadDashboardData();
            showToast('Category deleted');
          },
        });
      });
    });
  }

  document.getElementById('cat-add-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = document.getElementById('cat-new-name');
    const name = input.value.trim();
    if (!name) return;
    try {
      await api('/api/admin/categories', {
        method: 'POST',
        body: JSON.stringify({ name }),
      });
      input.value = '';
      await loadDashboardData();
      showToast('Category added');
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Settings: Change Password
  document.getElementById('password-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const currentPassword = document.getElementById('pw-current').value;
    const newPassword = document.getElementById('pw-new').value;
    const confirm = document.getElementById('pw-confirm').value;
    if (newPassword !== confirm) {
      showToast('New passwords do not match.', true);
      return;
    }
    const btn = document.getElementById('pw-save-btn');
    btn.disabled = true;
    try {
      await api('/api/auth/password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      document.getElementById('password-form').reset();
      showToast('Password updated');
    } catch (err) {
      showToast(err.message, true);
    } finally {
      btn.disabled = false;
    }
  });

  // Confirm Modal
  let activeConfirmCb = null;
  const confirmBackdrop = document.getElementById('confirm-backdrop');
  const modalConfirmBtn = document.getElementById('modal-confirm');

  function openConfirmModal({ title, message, extraHtml = '', confirmText = 'Confirm', confirmClass = 'btn-danger', onConfirm }) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-message').textContent = message;
    const extraEl = document.getElementById('modal-extra');
    if (extraHtml) {
      extraEl.innerHTML = extraHtml;
      extraEl.hidden = false;
    } else {
      extraEl.innerHTML = '';
      extraEl.hidden = true;
    }
    modalConfirmBtn.className = 'btn ' + confirmClass;
    modalConfirmBtn.textContent = confirmText;
    activeConfirmCb = onConfirm;
    confirmBackdrop.hidden = false;
  }

  function closeConfirmModal() {
    confirmBackdrop.hidden = true;
    activeConfirmCb = null;
  }

  document.getElementById('modal-cancel').addEventListener('click', closeConfirmModal);
  confirmBackdrop.addEventListener('click', (e) => {
    if (e.target === confirmBackdrop) closeConfirmModal();
  });
  modalConfirmBtn.addEventListener('click', async () => {
    if (!activeConfirmCb) return;
    modalConfirmBtn.disabled = true;
    try {
      await activeConfirmCb();
      closeConfirmModal();
    } catch (err) {
      showToast(err.message, true);
    } finally {
      modalConfirmBtn.disabled = false;
    }
  });

  // Init
  checkSession();
})();
