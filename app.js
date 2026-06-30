const favouriteKey = "medicine_favourites";
let favourites = JSON.parse(localStorage.getItem(favouriteKey)) || [];
let showingFavourites = false;

const grid = document.getElementById("medicineGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const resultsTitle = document.getElementById("resultsTitle");
const showFavouritesBtn = document.getElementById("showFavouritesBtn");

function saveFavourites() {
  localStorage.setItem(favouriteKey, JSON.stringify(favourites));
}

function toggleFavourite(name) {
  favourites = favourites.includes(name)
    ? favourites.filter(item => item !== name)
    : [...favourites, name];
  saveFavourites();
  render();
}

function medicineMatchesQuery(medicine, query) {
  const searchable = [medicine.name, medicine.category, medicine.uses, medicine.warnings, ...medicine.keywords, ...medicine.alternatives].join(" ").toLowerCase();
  return searchable.includes(query);
}

function getFilteredMedicines() {
  const query = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;

  return medicines.filter(medicine => {
    const matchesText = !query || medicineMatchesQuery(medicine, query);
    const matchesCategory = category === "all" || medicine.category === category;
    const matchesFavourite = !showingFavourites || favourites.includes(medicine.name);
    return matchesText && matchesCategory && matchesFavourite;
  });
}

function render() {
  const filtered = getFilteredMedicines();
  resultsTitle.textContent = showingFavourites ? "Favourite Medicines" : `${filtered.length} Medicine Result${filtered.length === 1 ? "" : "s"}`;
  showFavouritesBtn.textContent = showingFavourites ? "Show All" : "Show Favourites";

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty"><h3>No results found</h3><p>Try searching for fever, allergy, cough, pain, or acid.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(medicine => `
    <article class="card">
      <span class="category">${medicine.category}</span>
      <h3>${medicine.name}</h3>
      <p class="meta"><strong>Uses:</strong> ${medicine.uses}</p>
      <p class="meta"><strong>Warnings:</strong> ${medicine.warnings}</p>
      <p><strong>Common side effects</strong></p>
      <ul class="list">${medicine.sideEffects.map(item => `<li>${item}</li>`).join("")}</ul>
      <p><strong>Possible alternatives</strong></p>
      <ul class="list">${medicine.alternatives.map(item => `<li>${item}</li>`).join("")}</ul>
      <button class="fav" onclick="toggleFavourite('${medicine.name}')">
        ${favourites.includes(medicine.name) ? "Remove Favourite" : "Save Favourite"}
      </button>
    </article>
  `).join("");
}

searchInput.addEventListener("input", render);
categoryFilter.addEventListener("change", render);
showFavouritesBtn.addEventListener("click", () => {
  showingFavourites = !showingFavourites;
  render();
});

render();
