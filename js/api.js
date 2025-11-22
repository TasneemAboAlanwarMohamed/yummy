// search by name
export async function searchByName(name) {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
  const data = await res.json();
  return data.meals || [];
}

// search by first letter
export async function searchByFirstLetter(letter) {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
  const data = await res.json();
  return data.meals || [];
}

// categories
export async function getCategories() {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
  const data = await res.json();
  return data.categories || [];
}

// meals by category
export async function getMealsByCategory(category) {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
  const data = await res.json();
  return data.meals || [];
}

// areas
export async function getAreas() {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
  const data = await res.json();
  return data.meals || [];
}

// meals by area
export async function getMealsByArea(area) {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
  const data = await res.json();
  return data.meals || [];
}


export async function getIngredients() {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
  const data = await res.json();
  return data.meals || [];
}

// meals by ingredient
export async function getMealsByIngredients(ingredient) {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
  const data = await res.json();
  return data.meals || [];
}

// meal details
export async function getMealDetails(id) {
  const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
  const data = await res.json();
  return data.meals ? data.meals[0] : null;
}