

// const sidebar = document.getElementById("sidebar");
// const toggleBtn = document.getElementById("toggleBtn");
// const openIcon = document.querySelector(".open-icon");
// const closeIcon = document.querySelector(".close-icon");

// toggleBtn.addEventListener("click", () => {
//   sidebar.classList.toggle("open");

//   openIcon.classList.toggle("d-none");
//   closeIcon.classList.toggle("d-none");
// });


// const menuItems = document.querySelectorAll(".menu li");
// const sections = document.querySelectorAll(".section");

// menuItems.forEach((item) => {
//   item.addEventListener("click", async () => {
    

//     sections.forEach((sec) => {
//       sec.classList.add("d-none");
//     });

   
//     const targetID = item.getAttribute("data-target");
//     document.getElementById(targetID).classList.remove("d-none");


//      if (targetID === "categoriesSection") {
//       displayCategories(await getCategories());
//     }
//     if (targetID === "areaSection") {
//       displayArea(await getAreas());
//     }
//     if (targetID === "ingredientsSection") {
//       displayIngredients(await getIngredients());
//     }
//     if (targetID === "searchSection") {
//       document.getElementById("searchResults").innerHTML = "";
//     }

    
//     sidebar.classList.remove("open");
//     openIcon.classList.remove("d-none");
//     closeIcon.classList.add("d-none");
//   });
// });

// import {
//   searchByName,
//   searchByFirstLetter,
//   getCategories,
//   getMealsByCategory,
//   getAreas,
//   getMealsByArea,
//   getIngredients,
//   getMealsByIngredients,
//   getMealDetails,
// } from "./api.js";

// import {
//   displayMeals,
//   displayCategories,
//   displayIngredients,
//   displayArea,
//   displayMealDetails,
// } from "./ui.js";



// function displaySection(id) {
//   document
//     .querySelectorAll(".section")
//     .forEach((sec) => sec.classList.add("d-none"));
//   document.getElementById(id).classList.remove("d-none");
// }



// document.getElementById("searchName").oninput = async (e) => {
//   const meals = await searchByName(e.target.value);
//   displayMeals(meals, "searchResults");
// };



// document.getElementById("searchFirstLetter").oninput = async (e) => {
//     e.target.value = e.target.value.charAt(0);

//     if(e.target.value === '') return ;

//   const meals = await searchByFirstLetter(e.target.value);
//   displayMeals(meals || [], "searchResults");
// };




// document.addEventListener("click", async (e) => {
//     const card = e.target.closest(".meal-card");
//   if (card) {
//     const id = card.dataset.id;
//     const meal = await getMealDetails(id);

//     displayMealDetails(meal);
//     displaySection("mealDetailsSection");
//   }
// });



// document.addEventListener("DOMContentLoaded", async () => {
//   const meals = await searchByName("");
//   displayMeals(meals);
//   displaySection("mealsSection");
// });




// const regexName = /^[A-Za-z ]{3,}$/;
// const regexEmail = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
// const regexPhone = /^(\+?\d{10,13})$/;
// const regexAge = /^[1-9][0-9]?$/;  
// const regexPassword = /^[A-Za-z0-9!@#$%^&*]{6,}$/;

// document.getElementById("contactLink").onclick = () => {
//     showSection("contactSection");
// };


// const inputs = {
//     name: document.getElementById("contactName"),
//     email: document.getElementById("contactEmail"),
//     phone: document.getElementById("contactPhone"),
//     age: document.getElementById("contactAge"),
//     password: document.getElementById("contactPassword"),
//     repassword: document.getElementById("contactRePassword"),
// };

// const submitBtn = document.getElementById("submitBtn");
// const errorMsg = document.getElementById("contactError");


// function isValidName() { return regexName.test(inputs.name.value); }
// function isValidEmail() { return regexEmail.test(inputs.email.value); }
// function isValidPhone() { return regexPhone.test(inputs.phone.value); }
// function isValidAge() { return regexAge.test(inputs.age.value); }
// function isValidPassword() { return regexPassword.test(inputs.password.value); }
// function isValidRePassword() { return inputs.repassword.value === inputs.password.value && inputs.password.value !== ""; }


// function validateContactForm() {
//     if (
//         isValidName() &&
//         isValidEmail() &&
//         isValidPhone() &&
//         isValidAge() &&
//         isValidPassword() &&
//         isValidRePassword()
//     ) {
//         submitBtn.removeAttribute("disabled");
//         errorMsg.classList.add("d-none");
//          } else {
//         submitBtn.setAttribute("disabled", true);
//         errorMsg.classList.remove("d-none");
//     }
// }

// Object.values(inputs).forEach(input => {
//     input.addEventListener("input", validateContactForm);
// });





import {
  searchByName,
  searchByFirstLetter,
  getCategories,
  getMealsByCategory,
  getAreas,
  getMealsByArea,
  getIngredients,
  getMealsByIngredients,
  getMealDetails,
} from "./api.js";

import {
  displayMeals,
  displayCategories,
  displayIngredients,
  displayArea,
  displayMealDetails,
} from "./ui.js";


// --------------------------- Sidebar Toggle ---------------------------
const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggleBtn");
const openIcon = document.querySelector(".open-icon");
const closeIcon = document.querySelector(".close-icon");

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("open");
  openIcon.classList.toggle("d-none");
  closeIcon.classList.toggle("d-none");
});


// --------------------------- Sections ---------------------------
const menuItems = document.querySelectorAll(".menu li");
const sections = document.querySelectorAll(".section");

function showSection(id) {
  sections.forEach(sec => sec.classList.add("d-none"));
  document.getElementById(id).classList.remove("d-none");
}

menuItems.forEach(item => {
  item.addEventListener("click", async () => {
    const targetID = item.dataset.target;

    showSection(targetID);

    if (targetID === "categoriesSection") {
      displayCategories(await getCategories());
    }

    if (targetID === "areaSection") {
      displayArea(await getAreas());
    }

    if (targetID === "ingredientsSection") {
      displayIngredients(await getIngredients());
    }

    if (targetID === "searchSection") {
      document.getElementById("searchResults").innerHTML = "";
    }

    sidebar.classList.remove("open");
    openIcon.classList.remove("d-none");
    closeIcon.classList.add("d-none");
  });
});


// --------------------------- Search ---------------------------
document.getElementById("searchName").oninput = async (e) => {
  const text = e.target.value.trim();
  const meals = await searchByName(text);
  displayMeals(meals, "searchResults");
};

document.getElementById("searchFirstLetter").oninput = async (e) => {
  let val = e.target.value.trim();
  if (val.length > 1) val = val.charAt(0);

  e.target.value = val;

  if (val === "") return;

  const meals = await searchByFirstLetter(val);
  displayMeals(meals, "searchResults");
};


// --------------------------- Click Meal Card ---------------------------
document.addEventListener("click", async (e) => {
  const card = e.target.closest(".meal-card");

  if (card) {
    const id = card.dataset.id;
    const meal = await getMealDetails(id);
    displayMealDetails(meal);
    showSection("mealDetailsSection");
  }
});


// --------------------------- Load Meals on Start ---------------------------
document.addEventListener("DOMContentLoaded", async () => {
  const meals = await searchByName("");
  displayMeals(meals);
  showSection("mealsSection");
});


// --------------------------- Contact Form Validation ---------------------------
const regexName = /^[A-Za-z ]{3,}$/;
const regexEmail = /^[\w.-]+@[\w.-]+\.\w{2,}$/;
const regexPhone = /^(\+?\d{10,13})$/;
const regexAge = /^[1-9][0-9]?$/;
const regexPassword = /^[A-Za-z0-9!@#$%^&*]{6,}$/;

const inputs = {
  name: document.getElementById("contactName"),
  email: document.getElementById("contactEmail"),
  phone: document.getElementById("contactPhone"),
  age: document.getElementById("contactAge"),
  password: document.getElementById("contactPassword"),
  repassword: document.getElementById("contactRePassword"),
};

const submitBtn = document.getElementById("submitBtn");
const errorMsg = document.getElementById("contactError");

function isValidName() { return regexName.test(inputs.name.value); }
function isValidEmail() { return regexEmail.test(inputs.email.value); }
function isValidPhone() { return regexPhone.test(inputs.phone.value); }
function isValidAge() { return regexAge.test(inputs.age.value); }
function isValidPassword() { return regexPassword.test(inputs.password.value); }
function isValidRePassword() { return inputs.repassword.value === inputs.password.value && inputs.password.value !== ""; }

function validateContactForm() {
  if (isValidName() && isValidEmail() && isValidPhone() && isValidAge() && isValidPassword() && isValidRePassword()) {
    submitBtn.classList.remove("disabled");
    submitBtn.removeAttribute("disabled");
    errorMsg.classList.add("d-none");
  } else {
    submitBtn.classList.add("disabled");
    submitBtn.setAttribute("disabled", true);
    errorMsg.classList.remove("d-none");
  }
}

Object.values(inputs).forEach(input => input.addEventListener("input", validateContactForm));