//display meals
// export async function getMeals() {
//   const res = await fetch(
//     "https://www.themealdb.com/api/json/v1/1/search.php?s="
//   );
//   const data = await res.json();
//   displayMeals(data.meals);
// }

// export function displayMeals(meals, containerId = "mealsContainer") {
//   const container = document.getElementById(containerId);
//   container.innerHTML = meals
//     .map(
//       (meal) =>
//         `<div class="col-md-3">
//               <div class="meal-card position-relative overflow-hidden" data-id=${meal.idMeal}>
//                 <img src="${meal.strMealThumb}" class="w-100 rounded-3  " alt="">
//                 <div class="overlay d-flex align-items-center">
//                 <h5 class='fs-2 ms-4'>${meal.strMeal}</h5>
//                 </div>
                
//               </div>
//             </div>
//         `
//     )
//     .join("");
// }


// export function displayCategories(categories) {
//   const container = document.getElementById("categoriesContainer");
//   container.innerHTML = categories
//     .map(
//       (cat) =>
//         `<div class="col-md-3">
//           <div class="category-card text-center position-relative overflow-hidden" data-cat="${cat.strCategory}">
//             <img src="${cat.strCategoryThumb}" class="w-100 rounded" alt="">
//             <div class="overlay d-flex flex-column align-items-center justify-content-center">
//               <h5 class="my-2">${cat.strCategory}</h5>
//             </div>
//           </div>
//         </div>`
//     )
//     .join("");


//   document.querySelectorAll(".category-card").forEach((card) => {
//     card.addEventListener("click", async () => {
//       const category = card.dataset.cat;
//       const meals = await getMealsByCategory(category);
//       if (!meals) {
//         document.getElementById("mealsContainer").innerHTML = "<p class='text-white'>No meals found for this category.</p>";
//       } else {
//         displayMeals(meals);
//       }
//       displaySection("mealsSection");
//     });
//   });
// }


// export function displayIngredients(ingredients) {
//   const container = document.getElementById("ingredientsContainer");
//   container.innerHTML = ingredients
//     .slice(0, 40)
//     .map(
//       (ing) =>
//         `<div class="col-md-3">
//           <div class="ingredient-card text-center" data-ing="${ing.strIngredient}">
//             <h5>${ing.strIngredient}</h5>
//           </div>
//         </div>`
//     )
//     .join("");

  
//   document.querySelectorAll(".ingredient-card").forEach((card) => {
//     card.addEventListener("click", async () => {
//       const ingredient = card.dataset.ing;
//       const meals = await getMealsByIngredients(ingredient);
//       if (!meals) {
//         document.getElementById("mealsContainer").innerHTML = "<p class='text-white'>No meals found for this ingredient.</p>";
//       } else {
//         displayMeals(meals);
//       }
//       displaySection("mealsSection");
//     });
//   });
// }


// export function displayArea(areas) {
//   const container = document.getElementById("areaContainer");
//   container.innerHTML = areas
//     .map(
//       (area) =>
//         `<div class="col-md-3 text-white">
//           <div class="area-card text-center" data-area="${area.strArea}">
//             <i class="fa-solid fa-house-laptop fs-1"></i>
//             <h3>${area.strArea}</h3>
//           </div>
//         </div>`
//     )
//     .join("");


//   document.querySelectorAll(".area-card").forEach((card) => {
//     card.addEventListener("click", async () => {
//       const area = card.dataset.area;
//       const meals = await getMealsByArea(area);
//       if (!meals) {
//         document.getElementById("mealsContainer").innerHTML = "<p class='text-white'>No meals found for this area.</p>";
//       } else {
//         displayMeals(meals);
//       }
//       displaySection("mealsSection");
//     });
//   });
// }

  


// export function displayMealDetails(meal) {
//   const container = document.getElementById("mealDetailsContainer");
//   container.innerHTML = ` <div class="col-md-4 text-white">
//                 <img src="${meal.strMealThumb}" class="w-100 rounded-2" alt="">
//                 <h2 class='mt-2'>${meal.strMeal}</h2>
//               </div>

//               <div class="col-md-8 text-white">
//                 <h2>Instructions</h2>
//                 <p>${meal.strInstructions}</p>
//                 <h3> <span class="fw-bold">Area : ${meal.strArea} </span> </h3>
//                 <h3> <span class="fw-bold">Category : ${
//                   meal.strCategory
//                 } </span> </h3>
//                 <h3> <span class="fw-bold">Recipes :  </span> </h3>
//                 <ul class="list-unstyled d-flex flex-wrap g-3" id="ingredientsList">
                  
                  
//                 </ul>
//                 <h3> <span class="fw-bold">Tags : ${
//                   meal.strTags ? meal.strTags : "No Tags"
//                 }</span> </h3>

//                 <a href="${meal.strSource || "#"}" target="_blank" class="mt-3
//                 btn btn-success">Source</a>
//                 <a href="${
//                   meal.strYoutube
//                 }" target="_blank" class="mt-3 ms-2 btn btn-danger">Youtube</a>
//               </div>`;

//   const ingredientsList = document.getElementById("ingredientsList");

//   for (let i = 1; i <= 20; i++) {
//     const ingredient = meal[`strIngredient${i}`];
//     const measure = meal[`strMeasure${i}`];

//     if (ingredient && ingredient.trim() !== "") {
//       const li = document.createElement("li");

//       li.classList = "alert alert-info m-2 p-1";
//       li.textContent = `${ingredient} - ${measure}`;

//       ingredientsList.appendChild(li);
//     }
//   }
// }

// document.addEventListener("DOMContentLoaded", () => {
//   getMeals();
// });


import { getMealsByCategory, getMealsByArea, getMealsByIngredients } from "./api.js";

// display meals
export function displayMeals(meals, containerId = "mealsContainer") {
  const container = document.getElementById(containerId);
  container.innerHTML = meals.length
    ? meals.map(meal => `
      <div class="col-md-3">
        <div class="meal-card position-relative overflow-hidden" data-id="${meal.idMeal}">
          <img src="${meal.strMealThumb}" class="w-100 rounded-3" alt="">
          <div class="overlay d-flex align-items-center">
            <h5 class='fs-2 ms-4'>${meal.strMeal}</h5>
          </div>
        </div>
      </div>
    `).join("")
    : "<p class='text-white'>No meals found.</p>";
}

// categories
export function displayCategories(categories) {
  const container = document.getElementById("categoriesContainer");

  container.innerHTML = categories.map(cat => {

    const desc = cat.strCategoryDescription
      ? cat.strCategoryDescription.split(" ").slice(0, 20).join(" ") 
      : "No description available";

    return `
      <div class="col-md-3 text-white">
        <div class="category-card position-relative overflow-hidden" data-cat="${cat.strCategory}">
          <img src="${cat.strCategoryThumb}" class="w-100 rounded" alt="">
          
          <div class="text-black overlay d-flex flex-column justify-content-center align-items-center text-center p-2">
            <h5>${cat.strCategory}</h5>
            <p class="small">${desc}</p>
          </div>
        </div>
      </div>
    `;
  }).join("");

  document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", async () => {
      displayMeals(await getMealsByCategory(card.dataset.cat));
      document.getElementById("mealsSection").classList.remove("d-none");
    });
  });
}

// areas
export function displayArea(areas) {
  const container = document.getElementById("areaContainer");

  container.innerHTML = areas.map(area => `
    <div class="col-md-3 text-white">
      <div class="area-card text-center" data-area="${area.strArea}">
        <i class="fa-solid fa-house-laptop fs-1"></i>
        <h3>${area.strArea}</h3>
      </div>
    </div>
  `).join("");

  document.querySelectorAll(".area-card").forEach(card => {
    card.addEventListener("click", async () => {
      displayMeals(await getMealsByArea(card.dataset.area));
      document.getElementById("mealsSection").classList.remove("d-none");
    });
  });
}

// ingredients
export function displayIngredients(ingredients) {
  const container = document.getElementById("ingredientsContainer");

  container.innerHTML = ingredients.slice(0, 40).map(ing => {

    
    const desc = ing.strDescription 
      ? ing.strDescription.split(" ").slice(0, 20).join(" ") 
      : "No description available";

    return `
      <div class="col-md-3 text-white">
        <div class="ingredient-card text-center" data-ing="${ing.strIngredient}">
          <i class="fa-solid fa-drumstick-bite h1"></i>
          <h5 class='fs-3'>${ing.strIngredient}</h5>
          <p class='fs-5'>${desc}</p>
        </div>
      </div>
    `;
  }).join("");

  document.querySelectorAll(".ingredient-card").forEach(card => {
    card.addEventListener("click", async () => {
      displayMeals(await getMealsByIngredients(card.dataset.ing));
      document.getElementById("mealsSection").classList.remove("d-none");
    });
  });
}

// meal details
export function displayMealDetails(meal) {
  const container = document.getElementById("mealDetailsContainer");

  container.innerHTML = `
    <div class="col-md-4 text-white">
      <img src="${meal.strMealThumb}" class="w-100 rounded-2" alt="">
      <h2 class="mt-2">${meal.strMeal}</h2>
    </div>

    <div class="col-md-8 text-white">
      <h2>Instructions</h2>
      <p>${meal.strInstructions}</p>
      <h3>Area: ${meal.strArea}</h3>
      <h3>Category: ${meal.strCategory}</h3>
      <h3>Recipes:</h3>
      <ul id="ingredientsList" class="list-unstyled d-flex flex-wrap"></ul>

      <h3>Tags: ${meal.strTags || "No Tags"}</h3>

      <a href="${meal.strSource || "#"}" target="_blank" class="btn btn-success mt-3">Source</a>
      <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger mt-3 ms-2">Youtube</a>
    </div>
  `;

  const list = document.getElementById("ingredientsList");

  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      list.innerHTML += `
      <li class="alert alert-info p-1 m-1">${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}</li>`;
    }
  }
}
