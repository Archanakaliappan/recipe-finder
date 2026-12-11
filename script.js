// ============================================
// 1. DATA: our recipes, stored as an array of objects
// ============================================
// "emoji" is used as the food picture. To use a real photo instead,
// see the tip in the README notes (change how the card image is built).
const recipes = [
  {
    id: 1,
    name: "Veg Upma",
    category: "Breakfast",
    emoji: "🥣",
    description: "Soft, savoury semolina cooked with veggies.",
    ingredients: ["1 cup rava (semolina)", "1 onion, chopped", "1 carrot, chopped", "1 green chilli", "1 tsp mustard seeds", "2 cups water", "Salt and oil"],
    steps: ["Dry roast the rava until it smells nutty, then keep aside.", "Heat oil and add mustard seeds.", "Add onion, chilli and carrot and cook for 3 minutes.", "Pour in water and salt and let it boil.", "Slowly add rava while stirring, then cover and cook for 3 minutes."]
  },
  {
    id: 2,
    name: "Banana Pancakes",
    category: "Breakfast",
    emoji: "🥞",
    description: "Fluffy pancakes made with ripe bananas.",
    ingredients: ["2 ripe bananas", "1 cup flour", "1 egg", "1/2 cup milk", "1 tsp baking powder", "Butter for the pan"],
    steps: ["Mash the bananas in a bowl.", "Add egg and milk and mix well.", "Stir in flour and baking powder to make a batter.", "Heat a pan with a little butter.", "Pour a ladle of batter and cook both sides until golden."]
  },
  {
    id: 3,
    name: "Lemon Rice",
    category: "Lunch",
    emoji: "🍋",
    description: "Tangy, light rice that is quick to make.",
    ingredients: ["2 cups cooked rice", "2 lemons (juice)", "1 tsp mustard seeds", "2 tbsp peanuts", "Curry leaves", "1/2 tsp turmeric", "Salt and oil"],
    steps: ["Heat oil and add mustard seeds and peanuts.", "Add curry leaves and turmeric.", "Switch off the flame and add the cooked rice.", "Add lemon juice and salt.", "Mix gently and serve."]
  },
  {
    id: 4,
    name: "Veg Sandwich",
    category: "Lunch",
    emoji: "🥪",
    description: "Fresh veggie sandwich for a quick lunch.",
    ingredients: ["4 bread slices", "1 cucumber, sliced", "1 tomato, sliced", "1 boiled potato, sliced", "Green chutney or butter", "Salt and pepper"],
    steps: ["Spread chutney or butter on the bread.", "Layer cucumber, tomato and potato.", "Sprinkle salt and pepper.", "Close with the second slice.", "Toast on a pan if you like, then cut and serve."]
  },
  {
    id: 5,
    name: "Chapati with Paneer Curry",
    category: "Dinner",
    emoji: "🍛",
    description: "Soft chapati with a mild, creamy paneer curry.",
    ingredients: ["200 g paneer cubes", "2 tomatoes, pureed", "1 onion, chopped", "1 tsp ginger-garlic paste", "1 tsp curry masala", "Chapatis", "Salt and oil"],
    steps: ["Fry the onion in oil until golden.", "Add ginger-garlic paste and cook for a minute.", "Add tomato puree, masala and salt and cook until thick.", "Add the paneer and a little water.", "Simmer for 5 minutes and serve with hot chapati."]
  },
  {
    id: 6,
    name: "Tomato Pasta",
    category: "Dinner",
    emoji: "🍝",
    description: "Simple pasta in a homemade tomato sauce.",
    ingredients: ["2 cups pasta", "3 tomatoes, chopped", "2 garlic cloves", "1 tsp mixed herbs", "1 tbsp olive oil", "Salt and pepper"],
    steps: ["Boil the pasta in salted water, then drain.", "Heat oil and fry the garlic.", "Add tomatoes and cook until soft.", "Add herbs, salt and pepper.", "Mix in the pasta and cook for 2 minutes."]
  },
  {
    id: 7,
    name: "Masala Popcorn",
    category: "Snacks",
    emoji: "🍿",
    description: "Crunchy popcorn with a spicy kick.",
    ingredients: ["1/4 cup popcorn kernels", "2 tbsp oil or butter", "1/2 tsp chilli powder", "1/2 tsp chaat masala", "Salt"],
    steps: ["Heat oil in a deep pot with a lid.", "Add the kernels and cover.", "Shake the pot until the popping slows down.", "Pour into a bowl.", "Sprinkle chilli powder, chaat masala and salt, then toss."]
  },
  {
    id: 8,
    name: "Fruit Yogurt Bowl",
    category: "Snacks",
    emoji: "🍓",
    description: "Cool and healthy snack with fresh fruit.",
    ingredients: ["1 cup curd or yogurt", "1 apple, chopped", "1 banana, sliced", "A handful of grapes", "1 tbsp honey", "Chopped nuts"],
    steps: ["Add the yogurt to a bowl.", "Top with all the chopped fruits.", "Drizzle honey over it.", "Sprinkle the nuts on top.", "Serve cold."]
  }
];

// ============================================
// 2. STATE: things that change while the page is used
// ============================================
let selectedCategory = "All";   // which filter button is active
let searchText = "";            // what the user typed in the search bar
let favourites = [];            // list of favourite recipe ids, like [1, 5]

// ============================================
// 3. GETTING HTML ELEMENTS
// ============================================
const recipeGrid = document.getElementById("recipeGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const emptyMessage = document.getElementById("emptyMessage");
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");
const closeModal = document.getElementById("closeModal");

// ============================================
// 4. SHOW RECIPE CARDS
// ============================================
// This function decides which recipes to show (search + category),
// then builds a card for each one.
function showRecipes() {
  recipeGrid.innerHTML = "";   // clear old cards first
  let shownCount = 0;

  for (let i = 0; i < recipes.length; i++) {
    const recipe = recipes[i];

    // Does the name contain what the user typed? (ignore capital letters)
    const matchesSearch = recipe.name.toLowerCase().includes(searchText.toLowerCase());

    // Does the recipe match the selected category?
    let matchesCategory = false;
    if (selectedCategory === "All") {
      matchesCategory = true;
    } else if (selectedCategory === "Favourites") {
      matchesCategory = favourites.includes(recipe.id);
    } else {
      matchesCategory = recipe.category === selectedCategory;
    }

    // Only show the recipe if both are true
    if (matchesSearch && matchesCategory) {
      recipeGrid.appendChild(createCard(recipe));
      shownCount++;
    }
  }

  // Show the "no recipes" message if nothing matched
  emptyMessage.hidden = shownCount > 0;
}

// Builds one recipe card and returns it
function createCard(recipe) {
  const isFavourite = favourites.includes(recipe.id);

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML =
    '<button class="fav-btn ' + (isFavourite ? "saved" : "") + '" title="Favourite">' +
      (isFavourite ? "♥" : "♡") +
    '</button>' +
    '<div class="card-image">' + recipe.emoji + '</div>' +
    '<div class="card-body">' +
      '<span class="category-tag">' + recipe.category + '</span>' +
      '<h3>' + recipe.name + '</h3>' +
      '<p>' + recipe.description + '</p>' +
    '</div>';

  // Clicking the card opens the details
  card.addEventListener("click", function () {
    openDetails(recipe);
  });

  // Clicking the heart toggles favourite
  const favButton = card.querySelector(".fav-btn");
  favButton.addEventListener("click", function (event) {
    event.stopPropagation();   // stops the click from also opening the details
    toggleFavourite(recipe.id);
  });

  return card;
}

// ============================================
// 5. FAVOURITES
// ============================================
// If the id is already in the list, remove it. Otherwise, add it.
function toggleFavourite(id) {
  if (favourites.includes(id)) {
    favourites = favourites.filter(function (favId) {
      return favId !== id;
    });
  } else {
    favourites.push(id);
  }
  showRecipes();   // redraw so the heart updates
}

// ============================================
// 6. RECIPE DETAILS (MODAL)
// ============================================
function openDetails(recipe) {
  // Build the list of ingredients
  let ingredientsHTML = "";
  for (let i = 0; i < recipe.ingredients.length; i++) {
    ingredientsHTML += "<li>" + recipe.ingredients[i] + "</li>";
  }

  // Build the list of steps
  let stepsHTML = "";
  for (let i = 0; i < recipe.steps.length; i++) {
    stepsHTML += "<li>" + recipe.steps[i] + "</li>";
  }

  modalContent.innerHTML =
    '<div class="modal-emoji">' + recipe.emoji + '</div>' +
    '<span class="category-tag">' + recipe.category + '</span>' +
    '<h2>' + recipe.name + '</h2>' +
    '<p>' + recipe.description + '</p>' +
    '<h4>Ingredients</h4><ul>' + ingredientsHTML + '</ul>' +
    '<h4>Preparation steps</h4><ol>' + stepsHTML + '</ol>';

  modal.hidden = false;   // show the modal
}

closeModal.addEventListener("click", function () {
  modal.hidden = true;
});

// Clicking the dark background also closes the modal
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.hidden = true;
  }
});

// ============================================
// 7. SEARCH AND CATEGORY BUTTONS
// ============================================
// Runs every time the user types a letter
searchInput.addEventListener("input", function () {
  searchText = searchInput.value;
  showRecipes();
});

// Add a click to every filter button
for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    // Remove "active" from all buttons, then add it to the clicked one
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    filterButtons[i].classList.add("active");

    selectedCategory = filterButtons[i].dataset.category;
    showRecipes();
  });
}

// ============================================
// 8. START: show all recipes when the page loads
// ============================================
showRecipes();
