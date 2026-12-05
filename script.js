let currentPage = "home";
let selectedProduct = null;
let selectedItem = null;
let selectedDiscount = null;
let currentOrder = null;
let categoryLimit = STORE_CONFIG.initialProducts;
let activeCategory = "GAME";
let bannerIndex = 0;
let bannerTimer = null;

const rupiah = n => new Intl.NumberFormat("id-ID", {
  style:"currency",currency:"IDR",maximumFractionDigits:0
}).format(Number(n || 0));

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.style.display = "block";
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.style.display = "none", 3000);
}

function showPage(page) {
  const pages = ["home","category","detail","checkout","payment","history","account"];
  pages.forEach(name => {
    document.getElementById(name+"Page")?.classList.toggle("active", name === page);
  });
  currentPage = page;
  if (page === "history") loadHistory();
  if (page === "account") updateAccount();
  window.scrollTo({top:0,behavior:"smooth"});
}

function openCategory(category) {
  activeCategory = category;
  categoryLimit = STORE_CONFIG.initialProducts;
  document.getElementById("categoryTitle").textContent = category;
  document.getElementById("productSearch").value = "";
  renderCategory();
  showPage("category");
}

function getCategoryProducts() {
  return CATALOG.filter(p => p.category === activeCategory);
}

function productCard(p) {
  return `
    <article class="product-card" onclick="openProduct(${p.id})">
      <img src="assets/games/${p.image}" alt="${p.name}"
           onerror="this.src='assets/logo/logo.png'">
      <h3>${escapeHTML(p.name)}</h3>
      <p>${p.groups.length} pilihan kategori produk</p>
      <span class="product-arrow">LIHAT PRODUK →</span>
    </article>`;
}

function renderCategory() {
  const products = getCategoryProducts();
  const search = document.getElementById("productSearch").value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(search));
  const shown = filtered.slice(0, categoryLimit);

  document.getElementById("categoryProducts").innerHTML =
    shown.map(productCard).join("") || `<p class="muted">Produk tidak ditemukan.</p>`;

  document.getElementById("showAllButton")
    .classList.toggle("hidden", filtered.length <= categoryLimit);
}

function filterCategory() {
  categoryLimit = STORE_CONFIG.initialProducts;
  renderCategory();
}

function showAllProducts() {
  categoryLimit = 1000;
  renderCategory();
}

function openProduct(id) {
  selectedProduct = CATALOG.find(p => p.id === id);
  selectedItem = null;
  if (!selectedProduct) return;

  const groups = selectedProduct.groups.map(group => {
    const items = selectedProduct.items.filter(i => i.group === group);
    return `
      <h3 class="group-title">${escapeHTML(group)}</h3>
      <div class="item-list">
        ${items.map((item,index) => `
          <button class="item-option" onclick="chooseItem(${index},'${escapeJS(group)}')">
            <b>${escapeHTML(item.name)}</b>
            <small>${rupiah(item.price)}</small>
            ${item.note ? `<small>${escapeHTML(item.note)}</small>` : ""}
          </button>`).join("")}
      </div>`;
  }).join("");

  document.getElementById("productDetail").innerHTML = `
    <div class="detail-head">
      <img src="assets/games/${selectedProduct.image}" onerror="this.src='assets/logo/logo.png'">
      <div><h2>${escapeHTML(selectedProduct.name)}</h2>
      <p>Pilih kategori dan nominal yang ingin kamu beli.</p></div>
    </div>
    ${groups || `<div class="surface-card">Nominal produk belum dimasukkan ke katalog. Lengkapi items di data.js terlebih dahulu.</div>`}
    <div id="gameFields" class="surface-card">
      <h3>Data Akun Game</h3>
      <label class="field-label">User ID / Player ID</label>
      <input id="playerId" placeholder="Masukkan User ID">
      <label class="field-label">Zone ID / Server (jika diperlukan)</label>
      <input id="serverId" placeholder="Masukkan Zone ID / Server ID">
      <p class="helper-text">Pastikan data akun benar sebelum melanjutkan.</p>
    </div>
    <button class="primary-button full-button" onclick="goCheckout()">LANJUTKAN</button>`;

  showPage("detail");
}

function chooseItem(index, group) {
  const items = selectedProduct.items.filter(i => i.group === group);
  selectedItem = items[index];
  document.querySelectorAll(".item-option").forEach(el => el.classList.remove("selected"));
  event.currentTarget.classList.add("selected");
}

function goCheckout() {
  if (!selectedItem) return toast("Pilih nominal produk terlebih dahulu.");

  const playerId = document.getElementById("playerId")?.value.trim();
  const serverId = document.getElementById("serverId")?.value.trim();

  if (!playerId) return toast("Masukkan User ID terlebih dahulu.");

  selectedProduct.playerId = playerId;
  selectedProduct.serverId = serverId || "";
  selectedDiscount = null;

  document.getElementById("checkoutSummary").innerHTML = `
    <b>${escapeHTML(selectedProduct.name)}</b>
    <p>${escapeHTML(selectedItem.name)}</p>
    <p class="muted">User ID: ${escapeHTML(playerId)}</p>
    <p class="muted">Server: ${escapeHTML(serverId || "-")}</p>
    <b>${rupiah(selectedItem.price)}</b>`;

  renderCheckoutTotal();
  showPage("checkout");
}

function renderCheckoutTotal() {
  let total = Number(selectedItem?.price || 0);
  if (selectedDiscount) total = Math.max(0,total-selectedDiscount.amount);

  document.getElementById("checkoutTotal").innerHTML =
    `<span>Total pembayaran</span><strong>${rupiah(total)}</strong>`;
}

function applyDiscount() {
  const code = document.getElementById("discountInput").value.trim().toUpperCase();
  const msg = document.getElementById("discountMessage");
  const regular = STORE_CONFIG.discounts.regular;
  const flash = STORE_CONFIG.discounts.flash;

  if (code === regular.code && regular.enabled) {
    if (!regular.value) {
      msg.textContent = "Kode ditemukan, tetapi nominal potongan belum diatur admin.";
      return;
    }
    selectedDiscount = {code,amount:regular.type === "percentage"
      ? Math.floor(selectedItem.price*regular.value/100)
      : regular.value};
    msg.textContent = "Kode diskon reguler berhasil diterapkan.";
    renderCheckoutTotal();
    return;
  }

  if (code === flash.code && flash.enabled) {
    msg.textContent = "Kode perang diskon hanya bisa diklaim melalui validasi server pada pukul 22.00 WIB.";
    return;
  }

  selectedDiscount = null;
  msg.textContent = "Kode diskon tidak valid.";
  renderCheckoutTotal();
}

async function createOrder() {
  if (!window.db) return toast("Supabase belum dikonfigurasi.");
  const {data:{user}} = await db.auth.getUser();
  if (!user) {
    toast("Login atau daftar akun sebelum membuat pesanan.");
    showPage("account");
    return;
  }

  if (!selectedProduct || !selectedItem) return toast("Pilih produk terlebih dahulu.");

  const {data,error} = await db.rpc("create_store_order", {
    p_product_id:selectedProduct.id,
    p_item_name:selectedItem.name,
    p_player_id:selectedProduct.playerId,
    p_server_id:selectedProduct.serverId || "",
    p_discount_code:selectedDiscount?.code || null
  });

  if (error) return toast(error.message);

  currentOrder = data;
  document.getElementById("paymentInfo").innerHTML = `
    <p>Nomor pesanan</p><h3>${escapeHTML(data.order_number)}</h3>
    <p>Produk: ${escapeHTML(selectedProduct.name)}</p>
    <p>Nominal: ${escapeHTML(selectedItem.name)}</p>
    <h2>${rupiah(data.total)}</h2>
    <span class="status wait">MENUNGGU PEMBAYARAN</span>`;
  showPage("payment");
}

function confirmPayment() {
  if (!currentOrder) return toast("Pesanan belum tersedia.");
  const message = [
    "Halo DUGUL STORE, saya ingin konfirmasi pembayaran.",
    "Nomor pesanan: "+currentOrder.order_number,
    "Total: "+rupiah(currentOrder.total),
    "Mohon verifikasi pembayaran saya."
  ].join("\n");

  window.open(
    "https://wa.me/"+STORE_CONFIG.paymentWhatsApp+"?text="+encodeURIComponent(message),
    "_blank"
  );
}

async function loadHistory() {
  const el = document.getElementById("historyList");
  const {data:{user}} = await db.auth.getUser();
  if (!user) {
    el.innerHTML = `<div class="surface-card">Login untuk melihat riwayat transaksi.</div>`;
    return;
  }

  const {data,error} = await db.from("orders")
    .select("*").eq("user_id",user.id).order("created_at",{ascending:false});

  if (error) {
    el.textContent = "Gagal memuat riwayat transaksi.";
    return;
  }

  el.innerHTML = data.length ? data.map(o => `
    <div class="order-card">
      <b>${escapeHTML(o.order_number)}</b>
      <p>${escapeHTML(o.product_name)} — ${escapeHTML(o.item_name)}</p>
      <p>${rupiah(o.total)}</p>
      <span class="status ${o.status==="DONE"?"done":o.status.includes("MENUNGGU")?"wait":""}">
        ${escapeHTML(o.status)}
      </span>
    </div>`).join("") : `<p class="muted">Belum ada transaksi.</p>`;
}

async function register() {
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  if (password.length < 8) return toast("Password minimal 8 karakter.");

  const {error} = await db.auth.signUp({email,password});
  if (error) return toast(error.message);
  toast("Pendaftaran berhasil. Periksa email jika verifikasi diaktifkan.");
}

async function login() {
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  const {error} = await db.auth.signInWithPassword({email,password});
  if (error) return toast(error.message);
  toast("Berhasil login.");
  updateAccount();
  loadHistory();
}

async function logout() {
  const {error} = await db.auth.signOut();
  if (error) return toast(error.message);
  toast("Kamu sudah logout.");
  updateAccount();
}

async function updateAccount() {
  const el = document.getElementById("accountStatus");
  const {data:{user}} = await db.auth.getUser();
  el.textContent = user ? "Login sebagai "+user.email : "Kamu belum login.";
}

function openHelp() {
  window.open("https://wa.me/"+STORE_CONFIG.helpWhatsApp,"_blank");
}

function showInfo(title,message) {
  alert(title+"\n\n"+message);
}

function showDiscountInfo() {
  showInfo("Kode Diskon",
    "ADMIN TAMPAN1: kode diskon reguler.\n"+
    "WARDISKONJADI5PERAK: promo terbatas mulai pukul 22.00 WIB, satu pemenang.");
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
}

function escapeJS(value) {
  return String(value).replace(/\\/g,"\\\\").replace(/'/g,"\\'");
}

function initBanners() {
  const track = document.getElementById("bannerTrack");
  const indicators = document.getElementById("bannerIndicators");

  track.innerHTML = STORE_CONFIG.banners.map((src,i) => `
    <div class="banner-slide"><img src="${src}" alt="Banner ${i+1}"></div>
  `).join("");

  indicators.innerHTML = STORE_CONFIG.banners.map((_,i) =>
    `<span class="${i===0?"active":""}"></span>`).join("");

  if (bannerTimer) clearInterval(bannerTimer);
  bannerTimer = setInterval(() => {
    bannerIndex = (bannerIndex+1)%STORE_CONFIG.banners.length;
    track.scrollTo({left:track.clientWidth*bannerIndex,behavior:"smooth"});
    [...indicators.children].forEach((el,i) => el.classList.toggle("active",i===bannerIndex));
  },STORE_CONFIG.bannerInterval);
}

function initStore() {
  initBanners();

  document.getElementById("popularProducts").innerHTML =
    CATALOG.slice(0,8).map(productCard).join("");

  db.auth.onAuthStateChange(() => {
    updateAccount();
    if (currentPage === "history") loadHistory();
  });

  updateAccount();
}

document.addEventListener("DOMContentLoaded",initStore);
