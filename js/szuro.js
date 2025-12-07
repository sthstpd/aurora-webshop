const materialFilter = document.getElementById("materialFilter");
const priceFilter = document.getElementById("priceFilter");
const priceValue = document.getElementById("priceValue");
const resetBtn = document.getElementById("resetFilters");

const cards = Array.from(document.querySelectorAll(".kartya"));

function formatFt(n){
  return n.toLocaleString("hu-HU") + " Ft";
}

function applyFilters(){
  const mat = materialFilter.value;
  const maxPrice = Number(priceFilter.value);

  priceValue.textContent = formatFt(maxPrice);

  cards.forEach(card => {
    const cMat = card.dataset.material;
    const cPrice = Number(card.dataset.price);

    const matOk = (mat === "all" || cMat === mat);
    const priceOk = (cPrice <= maxPrice);

    card.style.display = (matOk && priceOk) ? "" : "none";
  });
}

materialFilter.addEventListener("change", applyFilters);
priceFilter.addEventListener("input", applyFilters);

resetBtn.addEventListener("click", () => {
  materialFilter.value = "all";
  priceFilter.value = priceFilter.max;
  applyFilters();
});

applyFilters();