const RecipeApp = (() => {

  const recipes = [
    {
      id: 1,
      title: "Pasta",
      difficulty: "easy",
      time: 20,
      ingredients: ["pasta", "salt", "water"],
      steps: ["Boil water", "Add pasta", "Cook 10 mins"]
    },
    {
      id: 2,
      title: "Fried Rice",
      difficulty: "medium",
      time: 35,
      ingredients: ["rice", "soy sauce", "vegetables"],
      steps: [
        "Cook rice",
        {
          text: "Prepare vegetables",
          substeps: ["Chop carrots", "Chop beans"]
        },
        "Stir fry everything"
      ]
    }
  ];

  let currentFilter = "all";
  let currentSort = "none";
  let searchQuery = "";
  let favorites = JSON.parse(localStorage.getItem("recipeFavorites")) || [];
  let debounceTimer;

  const recipeContainer = document.getElementById("recipe-container");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const sortButtons = document.querySelectorAll("[data-sort]");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const recipeCounter = document.getElementById("recipe-counter");

  const renderSteps = (steps) => {
    return steps.map(step => {
      if (typeof step === "string") {
        return `<li>${step}</li>`;
      } else {
        return `
          <li>${step.text}
            <ul>
              ${renderSteps(step.substeps)}
            </ul>
          </li>
        `;
      }
    }).join("");
  };

  const createRecipeCard = (recipe) => {
    const isFavorite = favorites.includes(recipe.id);

    return `
      <div class="recipe-card">
        <div>
          <h3>${recipe.title}</h3>
          <button class="favorite-btn ${isFavorite ? "active" : ""}" data-id="${recipe.id}">
            ♥
          </button>
        </div>

        <p>Difficulty: ${recipe.difficulty}</p>
        <p>Time: ${recipe.time} mins</p>

        <button class="toggle-btn" data-id="${recipe.id}" data-type="steps">Show Steps</button>
        <div class="steps-container" id="steps-${recipe.id}">
          <ul>${renderSteps(recipe.steps)}</ul>
        </div>

        <button class="toggle-btn" data-id="${recipe.id}" data-type="ingredients">Show Ingredients</button>
        <div class="ingredients-container" id="ingredients-${recipe.id}">
          <ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
        </div>
      </div>
    `;
  };

  const applySearch = (data) => {
    if (!searchQuery) return data;
    const q = searchQuery.toLowerCase();
    return data.filter(r =>
      r.title.toLowerCase().includes(q) ||
      r.ingredients.some(i => i.toLowerCase().includes(q))
    );
  };

  const applyFilter = (data) => {
    switch (currentFilter) {
      case "easy":
      case "medium":
      case "hard":
        return data.filter(r => r.difficulty === currentFilter);
      case "quick":
        return data.filter(r => r.time < 30);
      case "favorites":
        return data.filter(r => favorites.includes(r.id));
      default:
        return data;
    }
  };

  const applySort = (data) => {
    const copy = [...data];
    if (currentSort === "name") {
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    }
    if (currentSort === "time") {
      return copy.sort((a, b) => a.time - b.time);
    }
    return copy;
  };

  const updateCounter = (visibleCount) => {
    recipeCounter.textContent = `Showing ${visibleCount} of ${recipes.length} recipes`;
  };

  const updateDisplay = () => {
    let data = recipes;
    data = applySearch(data);
    data = applyFilter(data);
    data = applySort(data);

    updateCounter(data.length);
    recipeContainer.innerHTML = data.map(createRecipeCard).join("");
  };

  const toggleFavorite = (id) => {
    id = Number(id);
    if (favorites.includes(id)) {
      favorites = favorites.filter(f => f !== id);
    } else {
      favorites.push(id);
    }
    localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
    updateDisplay();
  };

  const handleClicks = (e) => {

    if (e.target.classList.contains("favorite-btn")) {
      toggleFavorite(e.target.dataset.id);
    }

    if (e.target.classList.contains("toggle-btn")) {
      const id = e.target.dataset.id;
      const type = e.target.dataset.type;
      const container = document.getElementById(`${type}-${id}`);
      container.classList.toggle("visible");
      e.target.textContent =
        container.classList.contains("visible")
          ? `Hide ${type}`
          : `Show ${type}`;
    }
  };

  const setupEventListeners = () => {

    filterButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        updateDisplay();
      });
    });

    sortButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        currentSort = btn.dataset.sort;
        updateDisplay();
      });
    });

    recipeContainer.addEventListener("click", handleClicks);

    searchInput.addEventListener("input", () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        searchQuery = searchInput.value;
        clearSearchBtn.style.display = searchQuery ? "block" : "none";
        updateDisplay();
      }, 300);
    });

    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchQuery = "";
      clearSearchBtn.style.display = "none";
      updateDisplay();
    });
  };

  const init = () => {
    setupEventListeners();
    updateDisplay();
  };

  return { init };

})();

document.addEventListener("DOMContentLoaded", RecipeApp.init);
