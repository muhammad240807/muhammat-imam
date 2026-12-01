/**
 * Logika Utama Website Toko Hilma Jaya 2 – Warung Sembako
 * Fitur: Katalog, Kategori, Daftar Harga, Pencarian, Keranjang Belanja, Order WhatsApp, Info Warung
 */

(function () {
  "use strict";

  const STORAGE_CART_KEY = "hilmajaya2_cart_v1";
  const STORAGE_CUSTOMER_KEY = "hilmajaya2_customer_v1";

  const state = {
    activeCategory: "semua",
    searchQuery: "",
    sortBy: "default",
    cart: loadCart() // Object: { [productId]: quantity }
  };

  // Helper format Rupiah
  function formatRupiah(amount) {
    return "Rp " + Number(amount || 0).toLocaleString("id-ID");
  }

  // Helper ambil nama kategori
  function getCategoryName(categoryId) {
    const found = CATEGORIES.find((c) => c.id === categoryId);
    return found ? found.name : categoryId;
  }

  // Helper escape HTML agar aman
  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text ?? "");
    return div.innerHTML;
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_CART_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(state.cart));
    } catch {
      // Abaikan jika storage diblokir
    }
  }

  // Toast Notification
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  // Filter & Sort Produk
  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();

    let list = PRODUCTS.filter((product) => {
      const matchesCategory =
        state.activeCategory === "semua" || product.category === state.activeCategory;
      if (!matchesCategory) return false;

      if (!q) return true;
      const catName = getCategoryName(product.category).toLowerCase();
      return (
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.unit.toLowerCase().includes(q) ||
        catName.includes(q)
      );
    });

    if (state.sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sortBy === "name-asc") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name, "id"));
    }

    return list;
  }

  // Render Tabs Kategori
  function renderCategories() {
    const container = document.getElementById("category-tabs");
    if (!container) return;

    container.innerHTML = CATEGORIES.map((cat) => {
      const count =
        cat.id === "semua"
          ? PRODUCTS.length
          : PRODUCTS.filter((p) => p.category === cat.id).length;
      const isActive = state.activeCategory === cat.id;

      return `
        <button
          type="button"
          class="cat-tab ${isActive ? "active" : ""}"
          data-category="${escapeHtml(cat.id)}"
          role="tab"
          aria-selected="${isActive}"
        >
          <span>${cat.icon}</span>
          <span>${escapeHtml(cat.name)}</span>
          <span class="cat-count">${count}</span>
        </button>
      `;
    }).join("");
  }

  // Render Grid Katalog Produk
  function renderProducts() {
    const grid = document.getElementById("product-grid");
    const emptyState = document.getElementById("catalog-empty");
    const searchMeta = document.getElementById("search-meta");
    if (!grid || !emptyState || !searchMeta) return;

    const filtered = getFilteredProducts();
    const activeCatName = getCategoryName(state.activeCategory);

    if (state.searchQuery.trim()) {
      searchMeta.textContent = `Menampilkan ${filtered.length} hasil untuk "${state.searchQuery.trim()}" pada kategori ${activeCatName}`;
    } else {
      searchMeta.textContent = `Menampilkan ${filtered.length} produk (${activeCatName})`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    grid.innerHTML = filtered
      .map((product) => {
        const qty = state.cart[product.id] || 0;
        const isLimited = product.stock.toLowerCase().includes("terbatas");

        const actionHtml =
          qty > 0
            ? `
              <div class="qty-inline-control" aria-label="Atur jumlah ${escapeHtml(product.name)}">
                <button type="button" class="qty-inline-btn" data-action="dec" data-id="${escapeHtml(product.id)}" aria-label="Kurangi jumlah">−</button>
                <span class="qty-inline-val">${qty}</span>
                <button type="button" class="qty-inline-btn" data-action="inc" data-id="${escapeHtml(product.id)}" aria-label="Tambah jumlah">+</button>
              </div>
            `
            : `
              <button type="button" class="add-to-cart-btn" data-action="add" data-id="${escapeHtml(product.id)}">
                + Tambah
              </button>
            `;

        return `
          <article class="product-card">
            <div class="product-thumb" style="background-color: ${escapeHtml(product.bgTint)};">
              ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
              <span class="product-stock-tag ${isLimited ? "limited" : ""}">${escapeHtml(product.stock)}</span>
              ${
                product.image
                  ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="product-img" loading="lazy" />`
                  : `<span aria-hidden="true">${product.emoji}</span>`
              }
            </div>
            <div class="product-body">
              <div class="product-category-label">${escapeHtml(getCategoryName(product.category))}</div>
              <h3 class="product-title">${escapeHtml(product.name)}</h3>
              <div class="product-unit">Kemasan: ${escapeHtml(product.unit)}</div>
              <p class="product-desc">${escapeHtml(product.description)}</p>
              <div class="product-footer">
                <div class="price-wrap">
                  ${product.oldPrice ? `<span class="old-price">${formatRupiah(product.oldPrice)}</span>` : ""}
                  <span class="current-price">${formatRupiah(product.price)}</span>
                </div>
                ${actionHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Render Tabel Daftar Harga Produk
  function renderPriceTable() {
    const tbody = document.getElementById("price-table-body");
    if (!tbody) return;

    tbody.innerHTML = PRODUCTS.map((product, index) => {
      const isLimited = product.stock.toLowerCase().includes("terbatas");
      const qty = state.cart[product.id] || 0;

      return `
        <tr>
          <td>${index + 1}</td>
          <td>
            <strong>${escapeHtml(product.name)}</strong>
          </td>
          <td>${escapeHtml(getCategoryName(product.category))}</td>
          <td>${escapeHtml(product.unit)}</td>
          <td class="table-price">${formatRupiah(product.price)}</td>
          <td>
            <span class="stock-pill ${isLimited ? "limited" : ""}">${escapeHtml(product.stock)}</span>
          </td>
          <td class="no-print">
            <button type="button" class="btn btn-outline btn-sm" data-action="add" data-id="${escapeHtml(product.id)}">
              ${qty > 0 ? `+ Tambah (${qty})` : "+ Pesan"}
            </button>
          </td>
        </tr>
      `;
    }).join("");
  }

  // Hitung Ringkasan Keranjang
  function getCartSummary() {
    const items = [];
    let totalQty = 0;
    let totalPrice = 0;

    for (const [productId, qty] of Object.entries(state.cart)) {
      if (qty <= 0) continue;
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) continue;
      const subtotal = product.price * qty;
      items.push({ product, qty, subtotal });
      totalQty += qty;
      totalPrice += subtotal;
    }

    return { items, totalQty, totalPrice };
  }

  // Update Keranjang (Badge Header, Mobile Bar, Isi Drawer)
  function renderCart() {
    const { items, totalQty, totalPrice } = getCartSummary();

    const headerCount = document.getElementById("header-cart-count");
    const mobileBar = document.getElementById("mobile-cart-bar");
    const mobileCount = document.getElementById("mobile-cart-count");
    const mobileTotal = document.getElementById("mobile-cart-total");
    const subtitle = document.getElementById("cart-subtitle");
    const itemsContainer = document.getElementById("cart-items-container");
    const emptyState = document.getElementById("cart-empty-state");
    const checkoutForm = document.getElementById("checkout-form");
    const summaryQty = document.getElementById("summary-total-qty");
    const summaryPrice = document.getElementById("summary-total-price");

    if (headerCount) headerCount.textContent = totalQty;
    if (subtitle) subtitle.textContent = `${totalQty} barang (${items.length} jenis produk)`;
    if (summaryQty) summaryQty.textContent = `${totalQty} barang`;
    if (summaryPrice) summaryPrice.textContent = formatRupiah(totalPrice);

    if (mobileBar && mobileCount && mobileTotal) {
      mobileBar.hidden = totalQty === 0;
      mobileCount.textContent = `${totalQty} barang dipilih`;
      mobileTotal.textContent = formatRupiah(totalPrice);
    }

    if (!itemsContainer || !emptyState || !checkoutForm) return;

    if (items.length === 0) {
      itemsContainer.innerHTML = "";
      emptyState.hidden = false;
      checkoutForm.hidden = true;
      return;
    }

    emptyState.hidden = true;
    checkoutForm.hidden = false;

    itemsContainer.innerHTML = items
      .map(
        ({ product, qty, subtotal }) => `
        <div class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-emoji" style="background-color: ${escapeHtml(product.bgTint)};">
              ${
                product.image
                  ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="cart-item-img" />`
                  : product.emoji
              }
            </div>
            <div>
              <h4 class="cart-item-name">${escapeHtml(product.name)}</h4>
              <div class="cart-item-meta">${escapeHtml(product.unit)} • ${formatRupiah(product.price)}</div>
            </div>
          </div>
          <div class="cart-item-actions">
            <span class="cart-item-subtotal">${formatRupiah(subtotal)}</span>
            <div class="cart-qty-row">
              <button type="button" class="cart-qty-btn" data-action="dec" data-id="${escapeHtml(product.id)}" aria-label="Kurangi">−</button>
              <span><strong>${qty}</strong></span>
              <button type="button" class="cart-qty-btn" data-action="inc" data-id="${escapeHtml(product.id)}" aria-label="Tambah">+</button>
              <button type="button" class="cart-remove-btn" data-action="remove" data-id="${escapeHtml(product.id)}" aria-label="Hapus barang" title="Hapus">🗑️</button>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  }

  // Mutasi Keranjang
  function updateCartItem(productId, deltaOrAction) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const current = state.cart[productId] || 0;
    if (deltaOrAction === "add" || deltaOrAction === "inc") {
      state.cart[productId] = current + 1;
      if (current === 0) {
        showToast(`${product.name} ditambahkan ke keranjang`);
      }
    } else if (deltaOrAction === "dec") {
      if (current <= 1) {
        delete state.cart[productId];
      } else {
        state.cart[productId] = current - 1;
      }
    } else if (deltaOrAction === "remove") {
      delete state.cart[productId];
      showToast(`${product.name} dihapus dari keranjang`);
    }

    saveCart();
    renderProducts();
    renderPriceTable();
    renderCart();
  }

  function clearCart() {
    state.cart = {};
    saveCart();
    renderProducts();
    renderPriceTable();
    renderCart();
    showToast("Keranjang dikosongkan");
  }

  // Buka & Tutup Drawer Keranjang
  function openCartDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-backdrop");
    if (!drawer || !backdrop) return;
    drawer.hidden = false;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCartDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("cart-backdrop");
    if (!drawer || !backdrop) return;
    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.style.overflow = "";
  }

  // Buat Teks Pesanan WhatsApp
  function buildWhatsAppOrderText() {
    const { items, totalQty, totalPrice } = getCartSummary();
    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const methodEl = document.querySelector('input[name="delivery-method"]:checked');
    const method = methodEl ? methodEl.value : "Antar ke Rumah";
    const address = document.getElementById("customer-address").value.trim();
    const notes = document.getElementById("order-notes").value.trim();

    const lines = [
      `Halo *${STORE_CONFIG.name}*, saya ingin memesan kebutuhan sembako:`,
      "",
      "*Daftar Pesanan:*"
    ];

    items.forEach(({ product, qty, subtotal }, idx) => {
      lines.push(
        `${idx + 1}. ${product.name} (${product.unit}) × ${qty} = ${formatRupiah(subtotal)}`
      );
    });

    lines.push("");
    lines.push(`*Total Barang:* ${totalQty} item`);
    lines.push(`*Estimasi Total:* ${formatRupiah(totalPrice)}`);
    lines.push("");
    lines.push("*Data Pemesan:*");
    lines.push(`• Nama: ${name || "-"}`);
    if (phone) lines.push(`• No. HP: ${phone}`);
    lines.push(`• Metode: ${method}`);
    if (method === "Antar ke Rumah") {
      lines.push(`• Alamat: ${address || "-"}`);
    }
    if (notes) {
      lines.push(`• Catatan: ${notes}`);
    }
    lines.push("");
    lines.push("Mohon konfirmasi ketersediaan & total akhirnya. Terima kasih!");

    return lines.join("\n");
  }

  function saveCustomerDraft() {
    try {
      const payload = {
        name: document.getElementById("customer-name").value,
        phone: document.getElementById("customer-phone").value,
        address: document.getElementById("customer-address").value
      };
      localStorage.setItem(STORAGE_CUSTOMER_KEY, JSON.stringify(payload));
    } catch {
      // Abaikan
    }
  }

  function loadCustomerDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_CUSTOMER_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.name) document.getElementById("customer-name").value = data.name;
      if (data.phone) document.getElementById("customer-phone").value = data.phone;
      if (data.address) document.getElementById("customer-address").value = data.address;
    } catch {
      // Abaikan
    }
  }

  // Render Informasi Alamat & Jam Buka Warung
  function renderStoreInfo() {
    document.getElementById("store-owner-text").textContent = `${STORE_CONFIG.tagline}`;
    document.getElementById("store-address-text").textContent = STORE_CONFIG.address;
    document.getElementById("store-delivery-text").textContent = STORE_CONFIG.deliveryInfo;

    const waLink = document.getElementById("store-wa-link");
    const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      `Halo ${STORE_CONFIG.name}, saya ingin bertanya tentang stok sembako.`
    )}`;
    waLink.textContent = STORE_CONFIG.whatsappDisplay;
    waLink.href = waUrl;

    document.getElementById("direct-wa-btn").href = waUrl;
    document.getElementById("maps-link-btn").href =
      STORE_CONFIG.mapsUrl ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE_CONFIG.address)}`;

    const hoursList = document.getElementById("hours-list");
    hoursList.innerHTML = STORE_CONFIG.openHours
      .map(
        (row) => `
        <li>
          <strong>${escapeHtml(row.day)}</strong>
          <span>${escapeHtml(row.time)}</span>
        </li>
      `
      )
      .join("");

    // Status Buka / Tutup Real-time berdasarkan jam lokal
    const now = new Date();
    const day = now.getDay(); // 0 = Minggu, 6 = Sabtu
    const hourDecimal = now.getHours() + now.getMinutes() / 60;
    let schedule = STORE_CONFIG.scheduleNumeric.weekday;
    if (day === 0) schedule = STORE_CONFIG.scheduleNumeric.sunday;
    else if (day === 6) schedule = STORE_CONFIG.scheduleNumeric.saturday;

    const isOpenNow = hourDecimal >= schedule.open && hourDecimal < schedule.close;

    const headerPill = document.getElementById("header-status-pill");
    const headerStatusText = document.getElementById("header-status-text");
    const storeStatusBadge = document.getElementById("store-status-badge");

    if (isOpenNow) {
      headerPill.classList.remove("is-closed");
      storeStatusBadge.classList.remove("is-closed");
      headerStatusText.textContent = "Buka Sekarang";
      storeStatusBadge.textContent = "🟢 Sedang Buka Sekarang";
    } else {
      headerPill.classList.add("is-closed");
      storeStatusBadge.classList.add("is-closed");
      headerStatusText.textContent = "Tutup • Pesan untuk Besok";
      storeStatusBadge.textContent = "🔴 Sedang Tutup (Buka Pukul 06.00 / 07.00 WIB)";
    }

    document.getElementById("current-year").textContent = now.getFullYear();
  }

  // Inisialisasi Event Listeners
  function bindEvents() {
    // Menu Hamburger Mobile
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    if (menuToggle && mainNav) {
      menuToggle.addEventListener("click", () => {
        const expanded = mainNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(expanded));
      });
      mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mainNav.classList.remove("open");
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Filter Kategori
    const catContainer = document.getElementById("category-tabs");
    catContainer?.addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-tab");
      if (!btn) return;
      state.activeCategory = btn.dataset.category;
      renderCategories();
      renderProducts();
    });

    // Pencarian
    const searchInput = document.getElementById("search-input");
    const clearSearchBtn = document.getElementById("clear-search-btn");
    searchInput?.addEventListener("input", () => {
      state.searchQuery = searchInput.value;
      clearSearchBtn.hidden = !state.searchQuery;
      renderProducts();
    });
    clearSearchBtn?.addEventListener("click", () => {
      state.searchQuery = "";
      searchInput.value = "";
      clearSearchBtn.hidden = true;
      searchInput.focus();
      renderProducts();
    });

    // Reset filter di empty state
    document.getElementById("reset-filter-btn")?.addEventListener("click", () => {
      state.activeCategory = "semua";
      state.searchQuery = "";
      state.sortBy = "default";
      if (searchInput) searchInput.value = "";
      if (clearSearchBtn) clearSearchBtn.hidden = true;
      const sortSelect = document.getElementById("sort-select");
      if (sortSelect) sortSelect.value = "default";
      renderCategories();
      renderProducts();
    });

    // Urutkan Produk
    document.getElementById("sort-select")?.addEventListener("change", (e) => {
      state.sortBy = e.target.value;
      renderProducts();
    });

    // Delegasi tombol produk (Katalog, Tabel Harga, dan Drawer Keranjang)
    document.addEventListener("click", (e) => {
      const actionBtn = e.target.closest("[data-action][data-id]");
      if (!actionBtn) return;
      const { action, id } = actionBtn.dataset;
      if (["add", "inc", "dec", "remove"].includes(action)) {
        updateCartItem(id, action);
      }
    });

    // Drawer Keranjang
    document.getElementById("open-cart-btn")?.addEventListener("click", openCartDrawer);
    document.getElementById("mobile-cart-trigger")?.addEventListener("click", openCartDrawer);
    document.getElementById("close-cart-btn")?.addEventListener("click", closeCartDrawer);
    document.getElementById("cart-backdrop")?.addEventListener("click", closeCartDrawer);
    document.getElementById("browse-from-cart-btn")?.addEventListener("click", () => {
      closeCartDrawer();
      document.getElementById("katalog")?.scrollIntoView({ behavior: "smooth" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCartDrawer();
    });

    // Kosongkan Keranjang
    document.getElementById("clear-cart-btn")?.addEventListener("click", clearCart);

    // Toggle Alamat saat Metode Pengambilan berubah
    const addressGroup = document.getElementById("address-group");
    const addressInput = document.getElementById("customer-address");
    document.querySelectorAll('input[name="delivery-method"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        const isDelivery = radio.value === "Antar ke Rumah" && radio.checked;
        if (addressGroup && addressInput) {
          addressGroup.style.display = isDelivery ? "block" : "none";
          addressInput.required = isDelivery;
        }
      });
    });

    // Submit Checkout WhatsApp
    const checkoutForm = document.getElementById("checkout-form");
    checkoutForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const { items } = getCartSummary();
      if (items.length === 0) {
        showToast("Keranjang masih kosong");
        return;
      }

      saveCustomerDraft();
      const message = buildWhatsAppOrderText();
      const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener");
      showToast("Membuka WhatsApp untuk mengirim pesanan...");
    });

    // Salin teks pesanan
    document.getElementById("copy-order-btn")?.addEventListener("click", async () => {
      const text = buildWhatsAppOrderText();
      try {
        await navigator.clipboard.writeText(text);
        showToast("Teks pesanan berhasil disalin!");
      } catch {
        showToast("Gagal menyalin otomatis, silakan kirim via tombol WhatsApp.");
      }
    });

    // Cetak Daftar Harga
    document.getElementById("print-pricelist-btn")?.addEventListener("click", () => {
      window.print();
    });
  }

  // Boot Aplikasi
  function init() {
    renderStoreInfo();
    renderCategories();
    renderProducts();
    renderPriceTable();
    renderCart();
    loadCustomerDraft();
    bindEvents();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
