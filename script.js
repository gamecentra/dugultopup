,w kee/* =========================================
   DUGUL STORE — SCRIPT.JS
   BAGIAN 1/8 — KONFIGURASI & FUNGSI DASAR
========================================= */

"use strict";

const STORE_CONFIG = {
  name: "DUGUL STORE",
  helpWhatsApp: "6283130951231",
  paymentWhatsApp: "628818238236",

  // Diskon bisa diubah dari sini.
  discounts: [
    {
      code: "ADMIN TAMPAN1",
      type: "percent",
      value: 0,
      description: "Kode diskon admin"
    },
    {
      code: "WARDISKONJADI5PERAK",
      type: "fixed",
      value: 5,
      description: "Diskon war 5 perak"
    }
  ],

  currency: "IDR",
  bannerInterval: 3000
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const money = value => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(value) || 0);
};

const escapeHTML = value => {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
};

const makeId = prefix => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
};

const getElement = id => document.getElementById(id);

function toast(message, type = "info") {
  const container = getElement("toastContainer");
  if (!container) {
    alert(message);
    return;
  }

  const item = document.createElement("div");
  item.className = `toast ${type}`;
  item.textContent = message;
  container.appendChild(item);

  setTimeout(() => item.remove(), 3200);
}

function setText(id, value) {
  const element = getElement(id);
  if (element) element.textContent = value ?? "";
}

function setHTML(id, value) {
  const element = getElement(id);
  if (element) element.innerHTML = value ?? "";
}

function showLoading(show = true) {
  const loading = getElement("loadingScreen");
  if (loading) loading.classList.toggle("hide", !show);
}

function getCatalogData() {
  return window.STORE_CATALOG ||
    window.GAMES ||
    window.gameData ||
    [];
}

function getAllProducts() {
  return getCatalogData();
}

function normalizeText(value) {
  return String(value ?? "").toLowerCase().trim();
}

function formatDate(value) {
  if (!value) return "-";

  return new Date(value).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getCurrentUser() {
  return window.currentStoreUser || null;
}

function saveLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Tidak dapat menyimpan data:", error);
  }
}

function readLocal(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function getLocalOrders() {
  return readLocal("dugul_orders", []);
}

function saveLocalOrders(orders) {
  saveLocal("dugul_orders", orders);
}

function getSelectedProduct() {
  return window.selectedStoreProduct || null;
}

function getSelectedNominal() {
  return window.selectedStoreNominal || null;
}

function setSelectedProduct(product) {
  window.selectedStoreProduct = product;
}

function setSelectedNominal(nominal) {
  window.selectedStoreNominal = nominal;
}

function getPageElement(page) {
  const pages = {
    home: "homePage",
    catalog: "catalogPage",
    product: "productPage",
    checkout: "checkoutPage",
    history: "historyPage",
    account: "accountPage",
    settings: "settingsPage",
    discountInfo: "discountInfoPage",
    privacy: "privacyPage",
    about: "aboutPage",
    help: "helpPage"
  };

  return getElement(pages[page] || page);
    }

/* =========================================
   BAGIAN 2/8 — NAVIGASI, KATEGORI, BANNER
========================================= */

let currentPage = "home";
let currentCategory = "Game";
let currentSubcategory = "Semua";
let bannerTimer = null;
let currentBannerIndex = 0;

function showPage(page) {
  const target = getPageElement(page);

  if (!target) {
    console.warn("Halaman tidak ditemukan:", page);
    return;
  }

  $$(".page").forEach(element => {
    element.classList.remove("active");
  });

  target.classList.add("active");
  currentPage = page;

  $$(".nav-item").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  const dropdown = getElement("headerDropdown");
  if (dropdown) dropdown.classList.remove("show");

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (page === "history") renderHistory();
  if (page === "account") renderAccount();
  if (page === "catalog") renderCatalog();
}

function toggleHeaderMenu() {
  const dropdown = getElement("headerDropdown");
  if (dropdown) dropdown.classList.toggle("show");
}

function goBack() {
  if (currentPage === "product") {
    showPage("catalog");
  } else if (currentPage === "checkout") {
    showPage("product");
  } else {
    showPage("home");
  }
}

function openCategory(category) {
  currentCategory = category;
  currentSubcategory = "Semua";

  const title = getElement("catalogTitle");
  if (title) title.textContent = category;

  showPage("catalog");
  renderCatalog();
}

function startBannerSlider() {
  const track = getElement("bannerTrack");
  const indicators = getElement("bannerIndicators");

  if (!track) return;

  const slides = $$(".banner-slide", track);
  if (slides.length <= 1) return;

  if (bannerTimer) clearInterval(bannerTimer);

  const renderIndicators = () => {
    if (!indicators) return;

    indicators.innerHTML = slides.map((_, index) => `
      <button
        type="button"
        class="${index === currentBannerIndex ? "active" : ""}"
        aria-label="Banner ${index + 1}"
        data-banner-index="${index}">
      </button>
    `).join("");
  };

  const move = index => {
    currentBannerIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentBannerIndex * 100}%)`;
    renderIndicators();
  };

  renderIndicators();

  bannerTimer = setInterval(() => {
    move(currentBannerIndex + 1);
  }, STORE_CONFIG.bannerInterval);

  if (indicators) {
    indicators.addEventListener("click", event => {
      const button = event.target.closest("[data-banner-index]");
      if (!button) return;

      move(Number(button.dataset.bannerIndex));
    });
  }
}

function getProductCategory(product) {
  return product.category || product.type || "Game";
}

function getProductImage(product) {
  return product.image || product.img || "assets/logo/logo.jpg";
}

function getProductName(product) {
  return product.name || product.title || "Produk";
}

function findProductById(id) {
  return getAllProducts().find(product => String(product.id) === String(id));
}

function renderProductCard(product) {
  const id = escapeHTML(product.id);
  const name = escapeHTML(getProductName(product));
  const image = escapeHTML(getProductImage(product));

  return `
    <button class="product-card" type="button"
      onclick="openProduct('${id}')">
      <img src="${image}" alt="${name}"
        loading="lazy"
        onerror="this.src='assets/logo/logo.jpg'">
      <h3>${name}</h3>
      <p>${escapeHTML(getProductCategory(product))}</p>
    </button>
  `;
}

function renderCatalog() {
  const grid = getElement("catalogGrid");
  if (!grid) return;

  const search = normalizeText(
    getElement("catalogSearch")?.value || ""
  );

  let products = getAllProducts().filter(product => {
    const category = getProductCategory(product);
    const categoryMatch =
      currentCategory === "Semua" ||
      normalizeText(category) === normalizeText(currentCategory);

    const nameMatch = normalizeText(getProductName(product))
      .includes(search);

    return categoryMatch && nameMatch;
  });

  if (currentSubcategory !== "Semua") {
    products = products.filter(product =>
      normalizeText(product.subcategory) ===
      normalizeText(currentSubcategory)
    );
  }

  grid.innerHTML = products.map(renderProductCard).join("");

  const empty = getElement("catalogEmpty");
  if (empty) empty.style.display = products.length ? "none" : "block";

  renderCatalogTabs();
}

function renderCatalogTabs() {
  const tabs = getElement("catalogCategoryTabs");
  if (!tabs) return;

  const subcategories = new Set(["Semua"]);

  getAllProducts()
    .filter(product =>
      normalizeText(getProductCategory(product)) ===
      normalizeText(currentCategory)
    )
    .forEach(product => {
      if (product.subcategory) {
        subcategories.add(product.subcategory);
      }
    });

  tabs.innerHTML = [...subcategories].map(name => `
    <button type="button"
      class="${name === currentSubcategory ? "active" : ""}"
      onclick="selectSubcategory('${escapeHTML(name)}')">
      ${escapeHTML(name)}
    </button>
  `).join("");
}

function selectSubcategory(name) {
  currentSubcategory = name;
  renderCatalog();
}

function searchHomeProducts(value) {
  const results = getElement("searchResults");
  if (!results) return;

  const query = normalizeText(value);

  if (!query) {
    results.innerHTML = "";
    return;
  }

  const products = getAllProducts()
    .filter(product =>
      normalizeText(getProductName(product)).includes(query)
    )
    .slice(0, 8);

  results.innerHTML = products.map(renderProductCard).join("") ||
    `<div class="catalog-empty">Produk tidak ditemukan.</div>`;
}

function clearSearch() {
  const input = getElement("gameSearch");
  if (input) input.value = "";

  setHTML("searchResults", "");
}

/* =========================================
   BAGIAN 3/8 — DETAIL PRODUK & NOMINAL
========================================= */

function getProductGroups(product) {
  if (Array.isArray(product.groups)) return product.groups;
  if (Array.isArray(product.categories)) return product.categories;
  if (Array.isArray(product.products)) {
    return [{
      name: "Pilihan Produk",
      items: product.products
    }];
  }

  return [];
}

function getGroupItems(group) {
  if (Array.isArray(group.items)) return group.items;
  if (Array.isArray(group.products)) return group.products;
  return [];
}

function openProduct(productId) {
  const product = findProductById(productId);

  if (!product) {
    toast("Produk tidak ditemukan.", "error");
    return;
  }

  setSelectedProduct(product);
  setSelectedNominal(null);

  renderProductDetail();
  showPage("product");
}

function renderProductDetail() {
  const product = getSelectedProduct();
  const container = getElement("productDetailContent");

  if (!product || !container) return;

  const name = getProductName(product);
  const image = getProductImage(product);
  const groups = getProductGroups(product);

  let groupHTML = "";

  groups.forEach((group, groupIndex) => {
    const items = getGroupItems(group);

    if (!items.length) return;

    groupHTML += `
      <div class="nominal-group">
        <h3>${escapeHTML(group.name || `Pilihan ${groupIndex + 1}`)}</h3>
        <div class="nominal-grid">
          ${items.map((item, itemIndex) => {
            const itemName = item.name || item.label || item.nominal || "Produk";
            const price = Number(item.price || item.amount || 0);
            const bonus = item.bonus ? `<small>${escapeHTML(item.bonus)}</small>` : "";

            return `
              <button type="button"
                class="nominal-item"
                data-group-index="${groupIndex}"
                data-item-index="${itemIndex}"
                onclick="selectNominal(${groupIndex}, ${itemIndex})">
                <strong>${escapeHTML(itemName)}</strong>
                <span>${money(price)}</span>
                ${bonus}
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <div class="detail-hero">
      <img src="${escapeHTML(image)}" alt="${escapeHTML(name)}"
        onerror="this.src='assets/logo/logo.jpg'">
      <div>
        <h2>${escapeHTML(name)}</h2>
        <p>${escapeHTML(getProductCategory(product))}</p>
      </div>
    </div>

    <p class="detail-description">
      Pilih nominal atau paket yang ingin kamu beli.
      Pastikan pilihan sudah benar sebelum melanjutkan.
    </p>

    ${groupHTML || `
      <div class="catalog-empty">
        Pilihan produk belum tersedia.
      </div>
    `}

    <div class="form-section">
      <h3>Data Akun Game</h3>
      <div id="detailAccountFields"></div>
      <button class="btn btn-block" type="button"
        style="margin-top:15px"
        onclick="continueToCheckout()">
        Lanjutkan
      </button>
    </div>
  `;

  renderAccountFields();
}

function selectNominal(groupIndex, itemIndex) {
  const product = getSelectedProduct();
  if (!product) return;

  const groups = getProductGroups(product);
  const group = groups[groupIndex];
  const item = getGroupItems(group)[itemIndex];

  if (!item) return;

  setSelectedNominal({
    ...item,
    groupName: group.name || "Pilihan Produk",
    groupIndex,
    itemIndex,
    price: Number(item.price || item.amount || 0)
  });

  $$(".nominal-item").forEach(button => {
    button.classList.toggle(
      "active",
      Number(button.dataset.groupIndex) === groupIndex &&
      Number(button.dataset.itemIndex) === itemIndex
    );
  });
}

function renderAccountFields() {
  const container = getElement("detailAccountFields");
  if (!container) return;

  const product = getSelectedProduct();
  const category = normalizeText(getProductCategory(product));
  const name = normalizeText(getProductName(product));

  const needsServer =
    category === "game" &&
    !["roblox", "zepeto", "hago"].some(word => name.includes(word));

  let html = `
    <div class="form-group">
      <label for="customerGameId">User ID / Player ID</label>
      <input class="form-control" id="customerGameId"
        placeholder="Masukkan User ID" autocomplete="off">
    </div>
  `;

  if (needsServer) {
    html += `
      <div class="form-group">
        <label for="customerServerId">Server ID (jika diperlukan)</label>
        <input class="form-control" id="customerServerId"
          placeholder="Masukkan Server ID" autocomplete="off">
      </div>
    `;
  }

  if (name.includes("roblox")) {
    html = `
      <div class="form-group">
        <label for="customerGameId">Username Roblox</label>
        <input class="form-control" id="customerGameId"
          placeholder="Masukkan username Roblox" autocomplete="off">
      </div>
    `;
  }

  container.innerHTML = html;
}

function continueToCheckout() {
  const product = getSelectedProduct();
  const nominal = getSelectedNominal();

  if (!product) {
    toast("Pilih produk terlebih dahulu.", "error");
    return;
  }

  if (!nominal) {
    toast("Pilih nominal terlebih dahulu.", "error");
    return;
  }

  const gameId = getElement("customerGameId")?.value.trim() || "";
  const serverId = getElement("customerServerId")?.value.trim() || "";

  if (!gameId) {
    toast("Masukkan User ID atau Player ID.", "error");
    getElement("customerGameId")?.focus();
    return;
  }

  if (gameId.length < 2) {
    toast("Periksa kembali ID akun kamu.", "error");
    return;
  }

  window.checkoutAccountData = {
    gameId,
    serverId
  };

  prepareCheckout();
  showPage("checkout");
}

/* =========================================
   BAGIAN 4/8 — CHECKOUT & DISKON
========================================= */

let appliedDiscount = null;

function prepareCheckout() {
  const product = getSelectedProduct();
  const nominal = getSelectedNominal();

  if (!product || !nominal) return;

  const account = window.checkoutAccountData || {};

  const productName = getProductName(product);
  const nominalName = nominal.name || nominal.label || nominal.nominal || "Produk";
  const price = Number(nominal.price || 0);

  const checkoutProduct = getElement("checkoutProduct");

  if (checkoutProduct) {
    checkoutProduct.innerHTML = `
      <div class="detail-hero">
        <img src="${escapeHTML(getProductImage(product))}"
          alt="${escapeHTML(productName)}"
          onerror="this.src='assets/logo/logo.jpg'">
        <div>
          <h2>${escapeHTML(productName)}</h2>
          <p>${escapeHTML(nominalName)}</p>
          <p>${money(price)}</p>
        </div>
      </div>
    `;
  }

  setText("customerGameId", account.gameId || "");
  setText("customerServerId", account.serverId || "");

  const accountFields = getElement("checkoutAccountFields");

  if (accountFields) {
    accountFields.innerHTML = `
      <div class="summary-row">
        <span>User ID</span>
        <strong>${escapeHTML(account.gameId || "-")}</strong>
      </div>
      ${account.serverId ? `
        <div class="summary-row">
          <span>Server ID</span>
          <strong>${escapeHTML(account.serverId)}</strong>
        </div>
      ` : ""}
    `;
  }

  const discountInput = getElement("discountCode");
  if (discountInput) discountInput.value = "";

  appliedDiscount = null;
  setText("discountMessage", "");

  updateCheckoutTotal();
}

function getCheckoutPrice() {
  return Number(getSelectedNominal()?.price || 0);
}

function calculateDiscount(price, discount) {
  if (!discount) return 0;

  if (discount.type === "percent") {
    return Math.floor(price * (Number(discount.value) / 100));
  }

  return Math.min(price, Number(discount.value) || 0);
}

function applyDiscount() {
  const input = getElement("discountCode");
  const message = getElement("discountMessage");

  if (!input) return;

  const code = normalizeText(input.value).toUpperCase();
  const discount = STORE_CONFIG.discounts.find(item =>
    item.code.toUpperCase() === code
  );

  if (!code) {
    appliedDiscount = null;
    if (message) {
      message.textContent = "Masukkan kode diskon terlebih dahulu.";
      message.className = "form-hint text-danger";
    }
    updateCheckoutTotal();
    return;
  }

  if (!discount) {
    appliedDiscount = null;

    if (message) {
      message.textContent = "Kode diskon tidak valid.";
      message.className = "form-hint text-danger";
    }

    updateCheckoutTotal();
    return;
  }

  appliedDiscount = discount;

  if (message) {
    message.textContent = `Kode ${discount.code} berhasil digunakan.`;
    message.className = "form-hint text-success";
  }

  updateCheckoutTotal();
  toast("Kode diskon berhasil diterapkan.", "success");
}

function updateCheckoutTotal() {
  const subtotal = getCheckoutPrice();
  const discount = calculateDiscount(subtotal, appliedDiscount);
  const total = Math.max(0, subtotal - discount);

  setText("checkoutSubtotal", money(subtotal));
  setText("checkoutDiscount", `-${money(discount)}`);
  setText("checkoutTotal", money(total));

  window.checkoutCalculation = {
    subtotal,
    discount,
    total
  };
}

function getCustomerDetails() {
  const account = window.checkoutAccountData || {};

  return {
    gameId: account.gameId || "",
    serverId: account.serverId || "",
    name: getElement("customerName")?.value.trim() || "",
    email: getElement("customerEmail")?.value.trim() || "",
    phone: getElement("customerPhone")?.value.trim() || ""
  };
}

function validateCustomerDetails() {
  const customer = getCustomerDetails();

  if (!customer.name) {
    toast("Isi nama pembeli terlebih dahulu.", "error");
    getElement("customerName")?.focus();
    return false;
  }

  if (!customer.phone) {
    toast("Isi nomor WhatsApp pembeli.", "error");
    getElement("customerPhone")?.focus();
    return false;
  }

  if (!/^[0-9+ ]{8,20}$/.test(customer.phone)) {
    toast("Nomor WhatsApp tidak valid.", "error");
    return false;
  }

  if (customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
    toast("Format email tidak valid.", "error");
    return false;
  }

  return true;
}

/* =========================================
   BAGIAN 5/8 — BUAT PESANAN & PEMBAYARAN
========================================= */

function createOrder() {
  const product = getSelectedProduct();
  const nominal = getSelectedNominal();

  if (!product || !nominal) {
    toast("Data produk belum lengkap.", "error");
    return;
  }

  if (!validateCustomerDetails()) return;

  const customer = getCustomerDetails();
  const calculation = window.checkoutCalculation || {
    subtotal: getCheckoutPrice(),
    discount: 0,
    total: getCheckoutPrice()
  };

  const order = {
    id: makeId("DUGUL"),
    order_number: `DG${Date.now()}`,
    product_id: product.id,
    product_name: getProductName(product),
    product_image: getProductImage(product),
    category: getProductCategory(product),
    nominal_name: nominal.name || nominal.label || nominal.nominal || "Produk",
    nominal_group: nominal.groupName || "",
    price: calculation.subtotal,
    discount: calculation.discount,
    total: calculation.total,
    discount_code: appliedDiscount?.code || null,
    customer_name: customer.name,
    customer_email: customer.email,
    customer_phone: customer.phone,
    game_id: customer.gameId,
    server_id: customer.serverId,
    status: "WAITING",
    payment_method: "QRIS",
    created_at: new Date().toISOString()
  };

  const orders = getLocalOrders();
  orders.unshift(order);
  saveLocalOrders(orders);

  window.currentPaymentOrder = order;

  showPaymentModal(order);
  saveOrderToSupabase(order);
}

function showPaymentModal(order) {
  const modal = getElement("paymentModal");
  if (!modal) {
    toast("Popup pembayaran tidak ditemukan.", "error");
    return;
  }

  setText("paymentOrderId", order.order_number);
  setText("paymentAmount", money(order.total));

  modal.classList.add("show");
  document.body.classList.add("modal-open");
}

function closePaymentModal() {
  const modal = getElement("paymentModal");
  if (modal) modal.classList.remove("show");

  document.body.classList.remove("modal-open");

  showPage("history");
  renderHistory();
}

function confirmPaymentWhatsApp() {
  const order = window.currentPaymentOrder;

  if (!order) {
    toast("Pesanan tidak ditemukan.", "error");
    return;
  }

  const message = [
    "Halo Admin DUGUL STORE, saya ingin konfirmasi pembayaran.",
    "",
    `Nomor Pesanan: ${order.order_number}`,
    `Nama: ${order.customer_name}`,
    `Produk: ${order.product_name}`,
    `Nominal: ${order.nominal_name}`,
    `Total: ${money(order.total)}`,
    `User ID: ${order.game_id}`,
    `Server ID: ${order.server_id || "-"}`,
    "",
    "Saya sudah melakukan pembayaran melalui QRIS. Mohon dicek."
  ].join("\n");

  const url = `https://wa.me/${STORE_CONFIG.paymentWhatsApp}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function openCustomerService() {
  const message = "Halo Admin DUGUL STORE, saya membutuhkan bantuan.";
  const url = `https://wa.me/${STORE_CONFIG.helpWhatsApp}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

/* =========================================
   BAGIAN 6/8 — LOGIN, REGISTER, AKUN
========================================= */

let authMode = "login";

function showAuthModal(mode = "login") {
  authMode = mode;
  updateAuthModal();

  const modal = getElement("authModal");
  if (modal) modal.classList.add("show");

  document.body.classList.add("modal-open");
}

function closeAuthModal() {
  const modal = getElement("authModal");
  if (modal) modal.classList.remove("show");

  document.body.classList.remove("modal-open");
}

function updateAuthModal() {
  const isRegister = authMode === "register";

  setText("authTitle", isRegister ? "Buat Akun" : "Masuk Akun");
  setText(
    "authDescription",
    isRegister
      ? "Daftar untuk menyimpan informasi akun dan pesanan."
      : "Masuk ke akun DUGUL STORE kamu."
  );

  const nameGroup = getElement("registerNameGroup");
  if (nameGroup) nameGroup.style.display = isRegister ? "block" : "none";

  const button = getElement("authSubmitButton");
  if (button) button.textContent = isRegister ? "Daftar Sekarang" : "Masuk";

  const switchButton = getElement("authSwitchButton");
  if (switchButton) {
    switchButton.textContent = isRegister
      ? "Sudah punya akun? Masuk"
      : "Belum punya akun? Daftar";
  }

  setText("authMessage", "");
}

function toggleAuthMode() {
  authMode = authMode === "login" ? "register" : "login";
  updateAuthModal();
}

async function submitAuth(event) {
  event.preventDefault();

  const email = getElement("authEmail")?.value.trim() || "";
  const password = getElement("authPassword")?.value || "";
  const name = getElement("authName")?.value.trim() || "";

  if (!email || !password) {
    setText("authMessage", "Email dan password wajib diisi.");
    return;
  }

  if (password.length < 6) {
    setText("authMessage", "Password minimal 6 karakter.");
    return;
  }

  if (authMode === "register" && !name) {
    setText("authMessage", "Nama wajib diisi.");
    return;
  }

  const client = window.supabaseClient;

  if (!client) {
    setText(
      "authMessage",
      "Supabase belum tersambung. Periksa konfigurasi supabase.js."
    );
    return;
  }

  const submitButton = getElement("authSubmitButton");
  if (submitButton) submitButton.disabled = true;

  try {
    let result;

    if (authMode === "register") {
      result = await client.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name }
        }
      });
    } else {
      result = await client.auth.signInWithPassword({
        email,
        password
      });
    }

    if (result.error) throw result.error;

    if (authMode === "register" && !result.data.session) {
      setText(
        "authMessage",
        "Pendaftaran berhasil. Silakan cek email untuk verifikasi."
      );
      return;
    }

    window.currentStoreUser = result.data.user;
    closeAuthModal();
    renderAccount();
    toast("Berhasil masuk.", "success");

  } catch (error) {
    console.error(error);
    setText("authMessage", error.message || "Terjadi kesalahan saat masuk.");
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
}

async function logoutUser() {
  const client = window.supabaseClient;

  if (client) {
    const { error } = await client.auth.signOut();

    if (error) {
      toast("Gagal keluar dari akun.", "error");
      return;
    }
  }

  window.currentStoreUser = null;
  renderAccount();
  toast("Kamu sudah keluar dari akun.");
}

function renderAccount() {
  const user = getCurrentUser();

  setText(
    "accountDisplayName",
    user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Pengunjung"
  );

  setText("accountDisplayEmail", user?.email || "Belum masuk akun");

  const loginButton = getElement("accountLoginButton");
  const logoutButton = getElement("accountLogoutButton");

  if (loginButton) loginButton.style.display = user ? "none" : "block";
  if (logoutButton) logoutButton.style.display = user ? "block" : "none";
}

/* =========================================
   BAGIAN 7/8 — RIWAYAT & SUPABASE
========================================= */

let currentHistoryFilter = "all";

function filterHistory(status = "all", button = null) {
  currentHistoryFilter = status;

  $$(".history-filter button").forEach(item => {
    item.classList.remove("active");
  });

  if (button) button.classList.add("active");

  renderHistory();
}

function renderHistory() {
  const container = getElement("historyList");
  if (!container) return;

  let orders = getLocalOrders();

  if (currentHistoryFilter !== "all") {
    orders = orders.filter(order =>
      normalizeText(order.status) === normalizeText(currentHistoryFilter)
    );
  }

  if (!orders.length) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🧾</div>
        <h3>Belum ada transaksi</h3>
        <p>Pesanan kamu akan muncul di halaman ini.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = orders.map(order => {
    const status = normalizeText(order.status);
    const badgeClass =
      ["paid", "done"].includes(status) ? status :
      status === "cancelled" ? "cancelled" : "";

    return `
      <article class="history-item">
        <div class="history-top">
          <div>
            <h3>${escapeHTML(order.product_name)}</h3>
            <p>${escapeHTML(order.nominal_name)}</p>
            <p>${escapeHTML(order.order_number)}</p>
            <p>${formatDate(order.created_at)}</p>
          </div>
          <span class="status-badge ${badgeClass}">
            ${escapeHTML(order.status)}
          </span>
        </div>

        <div class="history-price">${money(order.total)}</div>

        ${status === "waiting" ? `
          <button type="button" class="btn btn-block"
            style="margin-top:12px"
            onclick="openOrderPayment('${escapeHTML(order.id)}')">
            Lanjut Konfirmasi Pembayaran
          </button>
        ` : ""}
      </article>
    `;
  }).join("");
}

function openOrderPayment(orderId) {
  const order = getLocalOrders().find(item => item.id === orderId);

  if (!order) {
    toast("Pesanan tidak ditemukan.", "error");
    return;
  }

  window.currentPaymentOrder = order;
  showPaymentModal(order);
}

async function saveOrderToSupabase(order) {
  const client = window.supabaseClient;
  if (!client) return;

  try {
    const user = getCurrentUser();

    const payload = {
      order_number: order.order_number,
      product_id: String(order.product_id),
      product_name: order.product_name,
      nominal_name: order.nominal_name,
      customer_name: order.customer_name,
      customer_email: order.customer_email || null,
      customer_phone: order.customer_phone,
      game_id: order.game_id,
      server_id: order.server_id || null,
      subtotal: order.price,
      discount_amount: order.discount,
      total_amount: order.total,
      discount_code: order.discount_code,
      status: "WAITING",
      payment_method: "QRIS",
      user_id: user?.id || null
    };

    const { data, error } = await client
      .from("orders")
      .insert(payload)
      .select()
      .single();

    if (error) throw error;

    order.supabase_id = data.id;

    const orders = getLocalOrders().map(item =>
      item.id === order.id ? order : item
    );

    saveLocalOrders(orders);

  } catch (error) {
    console.error("Gagal menyimpan pesanan ke Supabase:", error);
    toast(
      "Pesanan tersimpan di perangkat, tetapi sinkronisasi server gagal.",
      "error"
    );
  }
}

async function loadOrdersFromSupabase() {
  const client = window.supabaseClient;
  const user = getCurrentUser();

  if (!client || !user) return;

  try {
    const { data, error } = await client
      .from("orders")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) throw error;

    if (Array.isArray(data)) {
      const localOrders = getLocalOrders();

      const mapped = data.map(row => ({
        id: row.id,
        supabase_id: row.id,
        order_number: row.order_number,
        product_name: row.product_name,
        nominal_name: row.nominal_name,
        total: row.total_amount,
        status: row.status,
        created_at: row.created_at,
        customer_name: row.customer_name,
        customer_phone: row.customer_phone,
        game_id: row.game_id,
        server_id: row.server_id
      }));

      const combined = [
        ...mapped,
        ...localOrders.filter(local =>
          !mapped.some(remote =>
            remote.order_number === local.order_number
          )
        )
      ];

      saveLocalOrders(combined);
      renderHistory();
    }

  } catch (error) {
    console.error("Gagal memuat riwayat:", error);
  }
}

async function initializeSupabaseAuth() {
  const client = window.supabaseClient;
  if (!client) return;

  try {
    const { data, error } = await client.auth.getSession();
    if (error) throw error;

    window.currentStoreUser = data.session?.user || null;
    renderAccount();

    client.auth.onAuthStateChange((_event, session) => {
      window.currentStoreUser = session?.user || null;
      renderAccount();

      if (session?.user) {
        loadOrdersFromSupabase();
      }
    });

    if (window.currentStoreUser) {
      loadOrdersFromSupabase();
    }

  } catch (error) {
    console.error("Supabase Auth:", error);
  }
}

/* =========================================
   BAGIAN 8/8 — EVENT, CS, INISIALISASI
========================================= */

function setupNavigation() {
  const navigation = getElement("bottomNavigation");
  if (!navigation) return;

  navigation.addEventListener("click", event => {
    const button = event.target.closest("[data-page]");
    if (!button) return;

    showPage(button.dataset.page);
  });
}

function setupSearch() {
  const homeSearch = getElement("gameSearch");
  const catalogSearch = getElement("catalogSearch");

  homeSearch?.addEventListener("input", event => {
    searchHomeProducts(event.target.value);
  });

  catalogSearch?.addEventListener("input", () => {
    renderCatalog();
  });
}

function setupAuthForm() {
  const form = getElement("authForm");
  form?.addEventListener("submit", submitAuth);
}

function setupFloatingCustomerService() {
  const floating = getElement("floatingCS");
  if (!floating) return;

  let startX = 0;
  let startY = 0;
  let moved = false;

  floating.addEventListener("pointerdown", event => {
    startX = event.clientX;
    startY = event.clientY;
    moved = false;

    floating.setPointerCapture?.(event.pointerId);
  });

  floating.addEventListener("pointermove", event => {
    if (!floating.hasPointerCapture?.(event.pointerId)) return;

    const dx = event.clientX - startX;
    const dy = event.clientY - startY;

    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) moved = true;
    if (!moved) return;

    const rect = floating.getBoundingClientRect();

    const left = Math.max(
      5,
      Math.min(window.innerWidth - rect.width - 5, rect.left + dx)
    );

    const top = Math.max(
      75,
      Math.min(window.innerHeight - rect.height - 80, rect.top + dy)
    );

    floating.style.left = `${left}px`;
    floating.style.top = `${top}px`;
    floating.style.right = "auto";
    floating.style.bottom = "auto";

    startX = event.clientX;
    startY = event.clientY;
  });

  floating.addEventListener("pointerup", () => {
    if (!moved) openCustomerService();
  });

  floating.addEventListener("click", event => {
    if (moved) {
      event.preventDefault();
      event.stopPropagation();
    }
  });
}

function setupModalEvents() {
  ["paymentModal", "authModal"].forEach(id => {
    const modal = getElement(id);
    if (!modal) return;

    modal.addEventListener("click", event => {
      if (event.target !== modal) return;

      if (id === "paymentModal") closePaymentModal();
      if (id === "authModal") closeAuthModal();
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;

    closeAuthModal();
  });
}

function setupAccountMenu() {
  const dropdown = getElement("headerDropdown");

  document.addEventListener("click", event => {
    if (!dropdown) return;

    const menuButton = event.target.closest(".menu-button");

    if (!dropdown.contains(event.target) && !menuButton) {
      dropdown.classList.remove("show");
    }
  });
}

function renderPublicDiscounts() {
  const container = getElement("publicDiscountList");
  if (!container) return;

  container.innerHTML = STORE_CONFIG.discounts.map(discount => `
    <div class="history-item">
      <h3>${escapeHTML(discount.code)}</h3>
      <p>${escapeHTML(discount.description)}</p>
    </div>
  `).join("");
}

function setupStore() {
  setupNavigation();
  setupSearch();
  setupAuthForm();
  setupFloatingCustomerService();
  setupModalEvents();
  setupAccountMenu();

  startBannerSlider();
  renderCatalog();
  renderHistory();
  renderAccount();
  renderPublicDiscounts();

  initializeSupabaseAuth();

  setTimeout(() => showLoading(false), 500);
}

document.addEventListener("DOMContentLoaded", setupStore);

/* Fungsi global yang dipanggil langsung dari HTML. */
Object.assign(window, {
  showPage,
  toggleHeaderMenu,
  openCategory,
  goBack,
  clearSearch,
  openProduct,
  selectNominal,
  continueToCheckout,
  applyDiscount,
  updateCheckoutTotal,
  createOrder,
  closePaymentModal,
  confirmPaymentWhatsApp,
  openCustomerService,
  showAuthModal,
  closeAuthModal,
  toggleAuthMode,
  logoutUser,
  filterHistory,
  openOrderPayment,
  renderHistory,
  renderCatalog
});
