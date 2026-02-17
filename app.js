// =============================
// Recipe Data Array
// =============================

const recipes = [
    {
        id: 1,
        title: "Spaghetti Carbonara",
        time: 25,
        difficulty: "easy",
        description: "Classic Italian pasta with creamy sauce, eggs, and pancetta.",
        category: "pasta"
    },
    {
        id: 2,
        title: "Grilled Chicken Salad",
        time: 20,
        difficulty: "easy",
        description: "Fresh greens topped with juicy grilled chicken and vinaigrette.",
        category: "salad"
    },
    {
        id: 3,
        title: "Butter Chicken",
        time: 60,
        difficulty: "medium",
        description: "Rich and creamy Indian curry made with tender chicken pieces.",
        category: "curry"
    },
    {
        id: 4,
        title: "Vegetable Stir Fry",
        time: 30,
        difficulty: "medium",
        description: "Colorful vegetables sautéed with soy sauce and garlic.",
        category: "vegetarian"
    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Tender beef wrapped in puff pastry and baked to perfection.",
        category: "main course"
    },
    {
        id: 6,
        title: "Biryani",
        time: 90,
        difficulty: "hard",
        description: "Aromatic basmati rice layered with spiced meat and herbs.",
        category: "rice"
    },
    {
        id: 7,
        title: "Avocado Toast",
        time: 10,
        difficulty: "easy",
        description: "Toasted bread topped with smashed avocado and seasoning.",
        category: "breakfast"
    },
    {
        id: 8,
        title: "Paneer Tikka",
        time: 45,
        difficulty: "medium",
        description: "Grilled paneer cubes marinated in spiced yogurt mixture.",
        category: "appetizer"
    }
];

// =============================
// DOM Selection
// =============================

const recipeContainer = document.querySelector("#recipe-container");

// =============================
// Create Recipe Card Function
// =============================

const createRecipeCard = (recipe) => {
    return `
    <div class="recipe-card" data-id="${recipe.id}">
      <h3>${recipe.title}</h3>
      <div class="recipe-meta">
        <span>⏱️ ${recipe.time} min</span>
        <span class="difficulty ${recipe.difficulty}">
          ${recipe.difficulty}
        </span>
      </div>
      <p>${recipe.description}</p>
    </div>
  `;
};

// =============================
// Render Recipes Function
// =============================

const renderRecipes = (recipesArray) => {
    const recipeHTML = recipesArray
        .map(recipe => createRecipeCard(recipe))
        .join("");

    recipeContainer.innerHTML = recipeHTML;
};

// =============================
// Initialize App
// =============================

renderRecipes(recipes);
