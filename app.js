const RecipeApp = (() => {

  console.log("RecipeApp initializing...");

  const recipes = [
    {
      id: 1,
      title: "Spaghetti Carbonara",
      time: 25,
      difficulty: "easy",
      description: "Classic creamy pasta.",
      category: "pasta",
      ingredients: ["Pasta", "Eggs", "Cheese", "Pancetta"],
      steps: [
        "Boil pasta",
        {
          text: "Prepare sauce",
          substeps: [
            "Whisk eggs",
            "Add cheese",
            {
              text: "Cook pancetta",
              substeps: ["Heat pan", "Cook until crispy"]
            }
          ]
        },
        "Mix everything together"
      ]
    },
    {
      id: 2,
      title: "Chicken Tikka",
      time: 45,
      difficulty: "medium",
      description: "Spicy Indian curry.",
      category: "curry",
      ingredients: ["Chicken", "Yogurt", "Spices"],
      steps: [
        "Marinate chicken",
        "Cook chicken",
        "Prepare gravy",
        "Combine and simmer"
      ]
    }
  ];

  let currentFilter = "all";
  let currentSort = "none";

  const recipeContainer = document.querySelector("#recipe-container");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const sortButtons = document.querySelectorAll("[data-sort]");

  const renderSteps = (steps, level = 0) => {
    let html = `<ol class="step-level-${level}">`;

    steps.forEach(step => {
      if (typeof step === "string") {
        html += `<li>${step}</li>`;
      } else {
        html += `<li>${step.text}`;
        if (step.substeps) {
          html += renderSteps(step.substeps, level + 1);
        }
        html += `</li>`;
      }
    });

    html += `</ol>`;
    return html;
  };

  const createRecipeCard = (recipe) => `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>
      <p>${recipe.description}</p>

      <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="steps">
        Show Steps
      </button>

      <button class="toggle-btn" data-recipe-id="${recipe.id}" data-toggle="ingredients">
        Show Ingredients
      </button>

      <div class="steps-container" data-recipe-id="${recipe.id}">
        ${renderSteps(recipe.steps)}
      </div>

      <div class="ingredients-container" data-recipe-id="${recipe.id}">
        <ul>
          ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;

  const renderRecipes = (data) => {
    recipeContainer.innerHTML = data.map(createRecipeCard).join("");
  };

  const applyFilter = (data) => {
    if (currentFilter === "all") return data;
    if (currentFilter === "quick") return data.filter(r => r.time < 30);
    return data.filter(r => r.difficulty === currentFilter);
  };

  const applySort = (data) => {
    if (currentSort === "name") {
      return [...data].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (currentSort === "time") {
      return [...data].sort((a, b) => a.time - b.time);
    }
    return data;
  };

  const updateActiveButtons = () => {
    filterButtons.forEach(btn =>
      btn.classList.toggle("active", btn.dataset.filter === currentFilter)
    );

    sortButtons.forEach(btn =>
      btn.classList.toggle("active", btn.dataset.sort === currentSort)
    );
  };

  const updateDisplay = () => {
    let result = applyFilter(recipes);
    result = applySort(result);
    renderRecipes(result);
  };

  const setupEventListeners = () => {

    filterButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        updateActiveButtons();
        updateDisplay();
      });
    });

    sortButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        currentSort = btn.dataset.sort;
        updateActiveButtons();
        updateDisplay();
      });
    });

    recipeContainer.addEventListener("click", (e) => {
      if (!e.target.classList.contains("toggle-btn")) return;

      const id = e.target.dataset.recipeId;
      const type = e.target.dataset.toggle;

      const container = document.querySelector(
        `.${type}-container[data-recipe-id="${id}"]`
      );

      container.classList.toggle("visible");

      e.target.textContent =
        container.classList.contains("visible")
          ? `Hide ${type}`
          : `Show ${type}`;
    });
  };

  const init = () => {
    setupEventListeners();
    updateDisplay();
    console.log("RecipeApp ready!");
  };

  return { init };

})();

document.addEventListener("DOMContentLoaded", RecipeApp.init);
