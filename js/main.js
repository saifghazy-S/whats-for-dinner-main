var meals = [
  {
    name: "French Onion Soup",
    desc: "Rich beef broth with caramelized onions and melted cheese",
    img: "./images/receipe-img-1.avif",
    rating: "4.7 ",
    review: " (267 reviews)",
    PrepTime: "15 min",
    CookTime: "60 min",
    Servings: "4 people",
    level: "Intermediate",
    cusine: "Mediterranean",
    ingrediants: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated",
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes , stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.",
    ],
    nutrition: {
      calories: "380",
      protien: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980gm",
    },
    tips: [
      " Use low heat when caramelizing onions for the best flavor.",
      " Use good quality beef broth for best flavor.",
      " Gruyère can be substituted with Swiss cheese.",
      " Watch carefully when broiling to avoid burning.",
    ],
  },
  {
    name: "Creamy Alfredo Pasta",
    desc: "Classic creamy Alfredo sauce with parmesan cheese",
    img: "./images/receipe-img-12.avif",
    rating: "4.6 ",
    review: "(198 reviews)",
    PrepTime: "10 min",
    CookTime: "25 min",
    Servings: "3 people",
    level: "Easy",
    cusine: "Italian",
    ingrediants: [
      "250g fettuccine pasta",
      "2 tablespoons butter",
      "1 cup heavy cream",
      "1/2 cup parmesan cheese",
      "2 cloves garlic, minced",
      "Salt and black pepper",
      "Fresh parsley",
    ],
    instructions: [
      "Cook pasta according to package instructions.",
      "Melt butter in a pan and sauté garlic until fragrant.",
      "Add heavy cream and simmer for 5 minutes.",
      "Stir in parmesan cheese until sauce thickens.",
      "Add cooked pasta and toss well.",
      "Garnish with parsley and serve hot.",
    ],
    nutrition: {
      calories: "520",
      protien: "16g",
      carbs: "48g",
      fat: "28g",
      fiber: "3g",
      sodium: "760mg",
    },
    tips: [
      "Do not boil the cream to avoid splitting.",
      "Use freshly grated parmesan for best taste.",
      "Add grilled chicken for extra protein.",
      "Serve immediately.",
      "Add chicken if desired.",
    ],
  },

  {
    name: "Grilled Chicken Salad",
    desc: "Healthy grilled chicken with fresh vegetables",
    img: "./images/receipe-img-14.avif",
    rating: "4.8 ",
    review: "(312 reviews)",
    PrepTime: "15 min",
    CookTime: "20 min",
    Servings: "2 people",
    level: "Easy",
    cusine: "Healthy",
    ingrediants: [
      "2 chicken breasts",
      "Mixed salad greens",
      "Cherry tomatoes",
      "Cucumber slices",
      "Olive oil",
      "Lemon juice",
      "Salt and pepper",
    ],
    instructions: [
      "Season chicken with salt, pepper, and olive oil.",
      "Grill chicken until fully cooked.",
      "Slice chicken into strips.",
      "Mix salad greens with vegetables.",
      "Top with grilled chicken and lemon dressing.",
      "Garnish and serve.",
    ],
    nutrition: {
      calories: "340",
      protien: "32g",
      carbs: "12g",
      fat: "14g",
      fiber: "5g",
      sodium: "420mg",
    },
    tips: [
      "Let chicken rest before slicing.",
      "Use fresh lemon juice for better flavor.",
      "Add avocado for healthy fats.",
      "Add chicken if desired.",
    ],
  },
  {
    name: "Beef Burger",
    desc: "Juicy grilled beef burger",
    img: "./images/receipe-img-4.avif",
    rating: "4.5",
    review: "(221 reviews)",
    PrepTime: "10 min",
    CookTime: "15 min",
    Servings: "2 people",
    level: "Easy",
    cusine: "American",
    ingrediants: [
      "Beef patty",
      "Burger buns",
      "Cheese",
      "Lettuce",
      "Tomato",
      "Onion",
      "Butter",
      "Salt",
    ],
    instructions: [
      "Season beef.",
      "Grill patty.",
      "Toast buns.",
      "Assemble burger.",
      "Add toppings.",
      "Serve hot.",
    ],
    nutrition: {
      calories: "650",
      protien: "35g",
      carbs: "42g",
      fat: "38g",
      fiber: "4g",
      sodium: "890mg",
    },
    tips: [
      "Do not press burger while grilling.",
      "Do not press burger.",
      "Use fresh buns.",
      "Serve immediately.",
      "Add sauce carefully.",
    ],
  },

  {
    name: "Creamy Spaghetti Carbonara",
    desc: "Middle Eastern spiced chicken",
    img: "./images/receipe-img-12.avif",
    rating: "4.9 ",
    review: "(410 reviews)",
    PrepTime: "20 min",
    CookTime: "30 min",
    Servings: "4 people",
    level: "Intermediate",
    cusine: "Middle Eastern",
    ingrediants: [
      "Chicken thighs",
      "Yogurt",
      "Garlic",
      "Spices",
      "Lemon juice",
    ],
    instructions: [
      "Marinate chicken.",
      "Grill or pan fry.",
      "Serve with bread.",
    ],
    nutrition: {
      calories: "420",
      protien: "34g",
      carbs: "18g",
      fat: "22g",
      fiber: "2g",
      sodium: "680mg",
    },
    tips: ["Marinate overnight for best taste."],
  },

  {
    name: "Margherita Pizza",
    desc: "Classic Italian pizza",
    img: "./images/receipe-img-5.avif",
    rating: "4.6 ",
    review: "(300 reviews)",
    PrepTime: "20 min",
    CookTime: "15 min",
    Servings: "4 people",
    level: "Intermediate",
    cusine: "Italian",
    ingrediants: ["Pizza dough", "Tomato sauce", "Mozzarella", "Basil"],
    instructions: ["Prepare dough.", "Add sauce and cheese.", "Bake in oven."],
    nutrition: {
      calories: "480",
      protien: "20g",
      carbs: "55g",
      fat: "18g",
      fiber: "4g",
      sodium: "720mg",
    },
    tips: ["Bake at high temperature."],
  },

  {
    name: "Salmon with Lemon",
    desc: "Oven baked salmon fillet",
    img: "./images/receipe-img-3.avif",
    rating: "4.8 ",
    review: " (280 reviews)",
    PrepTime: "10 min",
    CookTime: "18 min",
    Servings: "2 people",
    level: "Easy",
    cusine: "Seafood",
    ingrediants: ["Salmon fillet", "Lemon", "Olive oil", "Garlic"],
    instructions: ["Season salmon.", "Bake in oven.", "Serve hot."],
    nutrition: {
      calories: "390",
      protien: "34g",
      carbs: "4g",
      fat: "24g",
      fiber: "0g",
      sodium: "360mg",
    },
    tips: ["Do not overcook salmon."],
  },

  {
    name: "Vegetable Stir Fry",
    desc: "Quick and healthy vegetables",
    img: "./images/receipe-img-8.avif",
    rating: "4.4 ",
    review: "(190 reviews)",
    PrepTime: "10 min",
    CookTime: "12 min",
    Servings: "2 people",
    level: "Easy",
    cusine: "Asian",
    ingrediants: ["Mixed vegetables", "Soy sauce", "Garlic", "Ginger"],
    instructions: ["Heat pan.", "Add vegetables.", "Stir fry quickly."],
    nutrition: {
      calories: "260",
      protien: "8g",
      carbs: "32g",
      fat: "10g",
      fiber: "6g",
      sodium: "520mg",
    },
    tips: ["Cook on high heat."],
  },

  /* ===== 8 كمان ===== */

  {
    name: "Chicken Biryani",
    desc: "Spiced rice with chicken",
    img: "./images/receipe-img-11.avif",
    rating: "4.9 ",
    review: "(500 reviews)",
    PrepTime: "30 min",
    CookTime: "45 min",
    Servings: "5 people",
    level: "Hard",
    cusine: "Indian",
    ingrediants: ["Rice", "Chicken", "Spices"],
    instructions: ["Cook rice.", "Cook chicken.", "Layer and steam."],
    nutrition: {
      calories: "560",
      protien: "30g",
      carbs: "65g",
      fat: "22g",
      fiber: "4g",
      sodium: "740mg",
    },
    tips: ["Use basmati rice."],
  },

  {
    name: "Pancakes",
    desc: "Fluffy breakfast pancakes",
    img: "./images/receipe-img-10.avif",
    rating: "4.5",
    review: "(260 reviews)",
    PrepTime: "10 min",
    CookTime: "10 min",
    Servings: "3 people",
    level: "Easy",
    cusine: "Breakfast",
    ingrediants: ["Flour", "Milk", "Eggs"],
    instructions: ["Mix ingredients.", "Cook on pan."],
    nutrition: {
      calories: "310",
      protien: "9g",
      carbs: "45g",
      fat: "10g",
      fiber: "2g",
      sodium: "410mg",
    },
    tips: ["Do not overmix batter."],
  },

  {
    name: "Omelette",
    desc: "Classic egg omelette",
    img: "./images/receipe-img-11.avif",
    rating: "4.3",
    review: "(150 reviews)",
    PrepTime: "5 min",
    CookTime: "5 min",
    Servings: "1 person",
    level: "Easy",
    cusine: "Breakfast",
    ingrediants: ["Eggs", "Salt", "Butter"],
    instructions: ["Beat eggs.", "Cook gently."],
    nutrition: {
      calories: "220",
      protien: "13g",
      carbs: "2g",
      fat: "18g",
      fiber: "0g",
      sodium: "320mg",
    },
    tips: ["Low heat gives best result."],
  },

  {
    name: "Greek Moussaka",
    desc: "Traditional layered eggplant casserole with lamb",
    img: "./images/receipe-img-6.avif",
    rating: "4.8 ",
    review: "(234 reviews)",
    PrepTime: "30 min",
    CookTime: "60 min",
    Servings: "4 people",
    level: "Intermediate",
    cusine: "Mediterranean",
    ingrediants: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil",
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving.",
    ],
    nutrition: {
      calories: "620",
      protien: "28g",
      carbs: "58g",
      fat: "34g",
      fiber: "4g",
      sodium: "820mg",
    },
    tips: [
      "Salt eggplant to remove bitterness",
      "Don't skip the resting time - it helps set the layers",
      "Use ground beef if lamb is unavailable",
      "Make ahead and reheat for easier serving",
    ],
  },

  {
    name: "Creamy Spaghetti Carbonara",
    desc: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    img: "./images/receipe-img-12.avif",
    rating: "4.8",
    review: "(234 reviews)",
    PrepTime: "15 min",
    CookTime: "20 min",
    Servings: "4 person",
    level: "Easy",
    cusine: "Italian",
    ingrediants: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water",
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
    ],
    nutrition: {
      calories: "290",
      protien: "22g",
      carbs: "28g",
      fat: "10g",
      fiber: "2g",
      sodium: "460mg",
    },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only",
    ],
  },

  {
    name: "Beef Tacos",
    desc: "Flavorful Mexican tacos with seasoned ground beef",
    img: "./images/receipe-img-10.avif",
    rating: "4.6",
    review: "(287 reviews)",
    PrepTime: "15 min",
    CookTime: "20 min",
    Servings: "4 people",
    level: "Easy",
    cusine: "American",
    ingrediants: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
    ],
    nutrition: {
      calories: "480",
      protien: "26g",
      carbs: "34g",
      fat: "28g",
      fiber: "2g",
      sodium: "690mg",
    },
    tips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option",
    ],
  },

  {
    name: "Caprese Sandwich",
    desc: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    img: "./images/receipe-img-16.avif",
    rating: "4.5 ",
    review: "(189 reviews)",
    PrepTime: "10 min",
    CookTime: "5 min",
    Servings: "2 people",
    level: "Easy",
    cusine: "Italian",
    ingrediants: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper",
      "Close sandwich, cut in half, and serve immediately.",
    ],
    nutrition: {
      calories: "450",
      protien: "6g",
      carbs: "58g",
      fat: "22g",
      fiber: "4g",
      sodium: "380mg",
    },
    tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich",
    ],
  },
];

function random() {
  var randomRecipe = Math.floor(Math.random() * meals.length);
  console.log(meals[randomRecipe]);
  var ingred = "";
  for (var i = 0; i < meals[randomRecipe].ingrediants.length; i++) {
    ingred += `
    <div class="ingredient-item mb-3 ">
                  <span class="num rounded-circle text-white">${i + 1}</span> ${
      meals[randomRecipe].ingrediants[i]
    }
                </div>
  `;
  }

  var instru = "";
  for (var i = 0; i < meals[randomRecipe].instructions.length; i++) {
    instru += `
    <div class="instructions-item mb-3 d-flex align-items-center">
                  <span class="num-square text-white rounded-4 fw-bold me-3 align-self-center">${
                    i + 1
                  }</span> <p class="align-self-center">${
      meals[randomRecipe].instructions[i]
    }</p>
                </div>
  `;
  }

  var tip = "";
  for (var i = 0; i < meals[randomRecipe].tips.length; i++) {
    tip += `
    <div class="alert alert-warning rounded-4 mt-3 p-3">
                <i class="fa-solid fa-circle-check me-2"></i>
                  ${meals[randomRecipe].tips[i]}
              </div>
  `;
  }

  var prep = parseInt(meals[randomRecipe].PrepTime) || 0;
  var cook = parseInt(meals[randomRecipe].CookTime) || 0;
  var total = prep + cook;

  var extendedBox = "";
  if (total > 45) {
    extendedBox = `
    <div class="time rounded-3 p-2 d-flex mb-5">
      <i class="fa-solid fa-triangle-exclamation align-self-center mb-3 me-2"></i>
      <div class="align-self-center">
        <p class="fw-bold mb-0">Extended Preparation Time</p>
        <p>This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
      </div>
    </div>
  `;
  }
  document.getElementById("demo").innerHTML = `
    <div class="receipe row rounded-4 bg-white">
          <div class="col-lg-5 col-sm-12 col-12 p-0">
            <div class="img position-relative">
              <img src="${meals[randomRecipe].img}" alt="receipe-img-1" />
              <div class="absoluteReview position-absolute bg-white p-2">
                <i class="fa-solid fa-star"></i>
                <span class="fw-bolder">${meals[randomRecipe].rating}</span>
                <span>${meals[randomRecipe].review}</span>
              </div>
              <div class="absoluteDetails position-absolute bg-white pt-4">
                <div
                  class="all d-flex justify-content-around align-items-center"
                >
                  <div>
                    <i class="fa-solid fa-clock align-self-center ms-3"></i>
                    <p class="small mb-0">Prep Time</p>
                    <p class="fw-bold text-center">${meals[randomRecipe].PrepTime}</p>
                  </div>

                  <div>
                    <i class="fa-solid fa-fire-burner ms-3"></i>
                    <p class="small mb-0">Cook Time</p>
                    <p class="fw-bold text-center">${meals[randomRecipe].CookTime}</p>
                  </div>

                  <div>
                    <i class="fa-solid fa-users ms-3"></i>
                    <p class="small mb-0">Servings</p>
                    <p class="fw-bold text-center">${meals[randomRecipe].Servings}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="recipe-content col-lg-7 col-sm-12 col-12 pt-4 ps-4">
            <div class="d-flex justify-content-between">
              <div>
                <div class="pb-3">
                  <span class="intermed rounded-4 me-2">${meals[randomRecipe].level}</span>
                  <span class="mediter rounded-4">${meals[randomRecipe].cusine}</span>
                </div>
                <h3 class="fw-bolder">${meals[randomRecipe].name}</h3>
                <p class="p-data">
                  ${meals[randomRecipe].desc}
                </p>
              </div>
              <div class="d-flex align-items-start pt-5">
                <div class="bookmark me-2">
                  <i class="fa-solid fa-bookmark"></i>
                </div>
                <div class="nodes">
                  <i class="fa-solid fa-share-nodes"></i>
                </div>
              </div>
            </div>
            ${extendedBox}
            <ul class="nav nav-tabs" id="myTab" role="tablist">
              <li class="nav-item" role="presentation">
                <button
                  class="nav-link active"
                  id="Ingredients-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#Ingredients-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="Ingredients-tab-pane"
                  aria-selected="true"
                >
                  <i class="fa-solid fa-list-check"></i>
                  Ingredients
                </button>
              </li>
              <li class="nav-item" role="presentation">
                <button
                  class="nav-link"
                  id="Instructions-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#Instructions-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="Instructions-tab-pane"
                  aria-selected="false"
                >
                  <i class="fa-solid fa-book-open"></i>
                  Instructions
                </button>
              </li>
              <li class="nav-item" role="presentation">
                <button
                  class="nav-link"
                  id="Nutrition-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#Nutrition-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="Nutrition-tab-pane"
                  aria-selected="false"
                >
                  <i class="fa-solid fa-chart-pie"></i>
                  Nutrition
                </button>
              </li>
              <li class="nav-item" role="presentation">
                <button
                  class="nav-link"
                  id="ChefTips-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#ChefTips-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="ChefTips-tab-pane"
                  aria-selected="false"
                >
                  <i class="fa-solid fa-lightbulb"></i>
                  Chef's Tips
                </button>
              </li>
            </ul>
            <div class="tab-content recipe-tab-box" id="myTabContent">
              <div
                class="tab-pane fade show active"
                id="Ingredients-tab-pane"
                role="tabpanel"
                aria-labelledby="Ingredients-tab"
                tabindex="0"
              >
                <div class="ingredient p-3 mt-3 mb-5 rounded-4 ">
                  ${ingred}
              </div>
              </div>
              <div
                class="tab-pane fade"
                id="Instructions-tab-pane"
                role="tabpanel"
                aria-labelledby="Instructions-tab"
                tabindex="0"
              >
                <div class="instructions p-3 mt-3 mb-5">
                  ${instru}
                </div>
              </div>
              <div
                class="tab-pane fade"
                id="Nutrition-tab-pane"
                role="tabpanel"
                aria-labelledby="Nutrition-tab"
                tabindex="0"
              >
  
              <div class="nutrition-wrapper mt-4 mb-5">
                <div class="nutrition-card">
                  <div class="nutrition-left">
                    <div class="fire p-2 rounded-3"><i class="fa-solid fa-fire"></i></div>
                    <span>Calories</span>
                  </div>
                  <strong>${meals[randomRecipe].nutrition.calories}</strong>
                </div>

                <div class="nutrition-card">
                  <div class="nutrition-left">
                    <div class="dumbbell p-2 rounded-3"><i class="fa-solid fa-dumbbell"></i></div>
                    <span>Protein</span>
                  </div>
                  <strong>${meals[randomRecipe].nutrition.protien}</strong>
                </div>

                <div class="nutrition-card">
                  <div class="nutrition-left">
                    <div class="wheat p-2 rounded-3"><i class="fa-solid fa-wheat-awn"></i></div>
                    <span>Carbohydrates</span>
                  </div>
                  <strong>${meals[randomRecipe].nutrition.carbs}</strong>
                </div>

                <div class="nutrition-card">
                  <div class="nutrition-left">
                    <div class="droplet p-2 rounded-3"><i class="fa-solid fa-droplet"></i></div>
                    <span>Fat</span>
                  </div>
                  <strong>${meals[randomRecipe].nutrition.fat}</strong>
                </div>

                <div class="nutrition-card">
                  <div class="nutrition-left">
                    <div class="seedling p-2 rounded-3"><i class="fa-solid fa-seedling"></i></div>
                    <span>Fiber</span>
                  </div>
                  <strong>${meals[randomRecipe].nutrition.fiber}</strong>
                </div>

                <div class="nutrition-card">
                  <div class="nutrition-left">
                    <div class="cube p-2 rounded-3"><i class="fa-solid fa-cube"></i></div>
                    <span>Sodium</span>
                  </div>
                  <strong>${meals[randomRecipe].nutrition.sodium}</strong>
                </div>
              </div>

              </div>
              <div
                class="tab-pane fade"
                id="ChefTips-tab-pane"
                role="tabpanel"
                aria-labelledby="ChefTips-tab"
                tabindex="0"
              >
              ${tip}
              
            </div>
            <div class="button mt-5">
              <button onclick="random()" class="btn mt-3 mb-4 text-white rounded-4"><i class="fa-solid fa-rotate"></i> Try Another Recipe</button>
            </div>
            </div>
            </div>
          </div>
          
        </div>
  `;
}
random();
