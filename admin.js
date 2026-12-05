async function adminLogin() {
  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;
  const message = document.getElementById("adminMessage");

  const {error} = await db.auth.signInWithPassword({email,password});
  if (error) {
    message.textContent = error.message;
    return;
  }

  await checkAdmin();
}

async function checkAdmin() {
  const {data:{user}} = await db.auth.getUser();
  if (!user) return;

  const {data:profile,error} = await db.from("profiles")
    .select("role").eq("id",user.id).single();

  if (error || profile?.role !== "admin") {
    await db.auth.signOut();
    document.getElementById("adminMessage").textContent = "Akun ini bukan admin.";
    return;
  }

  document.getElementById("adminLogin").hidden = true;
  document.getElementById("adminDashboard").hidden = false;
  await loadAdminOrders();
  subscribeAdminOrders();
}

async function adminLogout() {
  await db.auth.signOut();
  location.reload();
}

async function loadAdminOrders() {
  const {data,error} = await db.from("orders")
    .select("*").order("created_at",{ascending:false}).limit(200);

  if (error) return alert(error.message);

  document.getElementById("statOrders").textContent = data.length;
  document.getElementById("statWaiting").textContent =
    data.filter(x=>x.status==="MENUNGGU PEMBAYARAN").length;
  document.getElementById("statVerify").textContent =
    data.filter(x=>x.status==="MENUNGGU VERIFIKASI").length;
  document.getElementById("statDone").textContent =
    data.filter(x=>x.status==="DONE").length;

  document.getElementById("adminOrders").innerHTML = data.map(o => `
    <tr>
      <td>${safe(o.order_number)}</td>
      <td>${safe(o.user_id)}</td>
      <td>${safe(o.product_name)}<br>${safe(o.item_name)}</td>
      <td>${money(o.total)}</td>
      <td>${safe(o.status)}</td>
      <td>
        <button onclick="changeOrderStatus('${o.id}','DIPROSES')">PROSES</button>
        <button onclick="changeOrderStatus('${o.id}','DONE')">DONE</button>
        <button onclick="changeOrderStatus('${o.id}','DITOLAK')">TOLAK</button>
      </td>
    </tr>`).join("");
}

async function changeOrderStatus(id,status) {
  if (!confirm("Ubah status pesanan menjadi "+status+"?")) return;
  const {error} = await db.from("orders").update({status}).eq("id",id);
  if (error) return alert(error.message);
  await loadAdminOrders();
}

function subscribeAdminOrders() {
  db.channel("admin-order-changes")
    .on("postgres_changes",{
      event:"*",schema:"public",table:"orders"
    },loadAdminOrders)
    .subscribe();
}

function safe(v) {
  return String(v ?? "").replace(/[&<>"']/g,c=>({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
}

function money(v) {
  return new Intl.NumberFormat("id-ID",{
    style:"currency",currency:"IDR",maximumFractionDigits:0
  }).format(v||0);
}

document.addEventListener("DOMContentLoaded",checkAdmin);
