document.addEventListener("DOMContentLoaded", () => {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const list = document.getElementById("cartList");
  const total = document.getElementById("total");

  if (!list || !total) return; // biztonság, ha máshol is betöltöd

  if (cart.length === 0) {
    list.innerHTML = "<p>A kosár üres.</p>";
    total.textContent = "";
    return;
  }

  list.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}">
      <div class="cart-info">
        <strong>${item.name}</strong><br>
        Méret: ${item.size || "-"} <br>
        Db: ${item.qty} <br>
        Ár: ${(item.price * item.qty).toLocaleString("hu-HU")} Ft
      </div>
    </div>
  `).join("");

  const sum = cart.reduce((s, i) => s + i.price * i.qty, 0);
  total.textContent = "Összesen: " + sum.toLocaleString("hu-HU") + " Ft";
});