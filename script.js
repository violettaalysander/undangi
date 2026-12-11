
const categoryButtons = document.querySelectorAll("#categories [data-category]");
const filterButtons = document.querySelectorAll("#filters [data-filter]");
const templateCards = document.querySelectorAll("#gallery [data-category]");

let selectedCategory = "all";
let selectedFilter = "all";

function updateGallery() {
  templateCards.forEach((card) => {
    const categoryMatches =
      selectedCategory === "all" || card.dataset.category === selectedCategory;
    const filterMatches =
      selectedFilter === "all" || card.dataset.tier === selectedFilter;

    card.hidden = !(categoryMatches && filterMatches);
  });
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;

    categoryButtons.forEach((item) => item.classList.toggle("on", item === button));
    updateGallery();
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedFilter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("on", item === button));
    updateGallery();
  });
});

document.querySelectorAll(".dm, .use").forEach((button) => {
  button.addEventListener("click", () => {
    alert("Ini hanya demo tampilan beranda.");
  });
});

document.querySelector("#themeToggle")?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
