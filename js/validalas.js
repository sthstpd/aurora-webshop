const form = document.getElementById("checkoutForm");
const msg = document.getElementById("formMsg");

const fields = {
  fullName: document.getElementById("fullName"),
  email: document.getElementById("email"),
  phone: document.getElementById("phone"),
  shipping: document.getElementById("shipping"),
  zip: document.getElementById("zip"),
  address: document.getElementById("address"),
  terms: document.getElementById("terms"),
};

function setError(id, text) {
  document.getElementById("err-" + id).textContent = text;
}
function clearError(id) {
  document.getElementById("err-" + id).textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^(\+36|06)?\s?\d{1,2}\s?\d{3}\s?\d{3,4}$/.test(phone.replace(/\s/g, ""));
}

function validate() {
  let ok = true;

  // Név
  const name = fields.fullName.value.trim();
  if (!name) {
    setError("fullName", "A név megadása kötelező.");
    ok = false;
  } else if (name.split(" ").length < 2) {
    setError("fullName", "Add meg a vezeték- és keresztneved is.");
    ok = false;
  } else clearError("fullName");

  // Email
  const email = fields.email.value.trim();
  if (!email) {
    setError("email", "Az e-mail megadása kötelező.");
    ok = false;
  } else if (!isValidEmail(email)) {
    setError("email", "Hibás e-mail formátum.");
    ok = false;
  } else clearError("email");

  // Telefon
  const phone = fields.phone.value.trim();
  if (!phone) {
    setError("phone", "Telefonszám kötelező.");
    ok = false;
  } else if (!isValidPhone(phone)) {
    setError("phone", "Hibás telefonszám formátum.");
    ok = false;
  } else clearError("phone");

  // Szállítás
  if (!fields.shipping.value) {
    setError("shipping", "Válassz szállítási módot.");
    ok = false;
  } else clearError("shipping");

  // Irányítószám
  const zip = fields.zip.value.trim();
  if (!zip) {
    setError("zip", "Irányítószám kötelező.");
    ok = false;
  } else if (!/^\d{4}$/.test(zip)) {
    setError("zip", "Az irányítószám 4 számjegy.");
    ok = false;
  } else clearError("zip");

  // Cím
  const address = fields.address.value.trim();
  if (!address) {
    setError("address", "Cím megadása kötelező.");
    ok = false;
  } else if (address.length < 8) {
    setError("address", "Túl rövid cím.");
    ok = false;
  } else clearError("address");

  // Fizetés radio
  const payment = form.querySelector("input[name='payment']:checked");
  if (!payment) {
    setError("payment", "Válassz fizetési módot.");
    ok = false;
  } else clearError("payment");

  // ÁSZF
  if (!fields.terms.checked) {
    setError("terms", "Az ÁSZF elfogadása kötelező.");
    ok = false;
  } else clearError("terms");

  return ok;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  msg.textContent = "";

  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  if (cart.length === 0) {
    msg.textContent = "A kosár üres, nem tudsz rendelni.";
    msg.style.color = "#4d0011";
    return;
  }

  if (validate()) {
    msg.textContent = "Sikeres rendelés ✔ Köszönjük!";
    msg.style.color = "#103d39";

    localStorage.removeItem("cart");
    form.reset();
  } else {
    msg.textContent = "Kérlek javítsd a hibákat.";
    msg.style.color = "#4d0011";
  }
});

// élő validálás blur-re
Object.values(fields).forEach(el => el?.addEventListener("blur", validate));