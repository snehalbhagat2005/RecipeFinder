// DOM Elements
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const mealsContainer = document.getElementById("meals");
const resultHeading = document.getElementById("result-heading");
const errorContainer = document.getElementById("error-container");
const mealDetails = document.getElementById("meal-details");
const mealDetailsContent = document.querySelector(".meal-details-content");
const backBtn = document.getElementById("back-btn");
const userIdInput = document.getElementById("user-id-input");
const storageStatus = document.getElementById("storage-status");
const mostAccessedItem = document.getElementById("most-accessed-item");
const highestRatedItem = document.getElementById("highest-rated-item");

const BASE_URL = "https://www.themealdb.com/api/json/v1/1/";
const SEARCH_URL = `${BASE_URL}search.php?s=`;
const LOOKUP_URL = `${BASE_URL}lookup.php?i=`;

const USER_STORAGE_KEY = "recipe-finder-user-id";

let analyticsData = { recipes: {}, accessEvents: [] };
let activeAccessEvent = null;

/* ✅ FIX ADDED ONLY HERE */
function generateUUID() {
  return 'xxxx-xxxx-4xxx-yxxx-xxxx'.replace(/[xy]/g, function(c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

searchBtn.addEventListener("click", searchMeals);
mealsContainer.addEventListener("click", handleMealClick);
backBtn.addEventListener("click", () => mealDetails.classList.add("hidden"));
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchMeals();
});
userIdInput.addEventListener("change", persistUserId);

initializeApp();

function initializeApp() {
  userIdInput.value = localStorage.getItem(USER_STORAGE_KEY) || "";
  analyticsData = loadAnalyticsData();
  storageStatus.textContent = "";
  renderAnalytics();
}

function persistUserId() {
  const userId = userIdInput.value.trim();
  localStorage.setItem(USER_STORAGE_KEY, userId);
}

function getUserId() {
  const userId = userIdInput.value.trim();
  return userId || "anonymous-user";
}

async function searchMeals() {
  const searchTerm = searchInput.value.trim();

  if (!searchTerm) {
    errorContainer.textContent = "Please enter a search term";
    errorContainer.classList.remove("hidden");
    return;
  }

  try {
    resultHeading.textContent = `Searching for "${searchTerm}"...`;
    mealsContainer.innerHTML = "";
    errorContainer.classList.add("hidden");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    const response = await fetch(`${SEARCH_URL}${searchTerm}`, {
      signal: controller.signal,
    });
    clearTimeout(timeout);

    const data = await response.json();

    if (data.meals === null) {
      resultHeading.textContent = "";
      mealsContainer.innerHTML = "";
      errorContainer.textContent = `No recipes found for "${searchTerm}". Try another search term!`;
      errorContainer.classList.remove("hidden");
    } else {
      resultHeading.textContent = `Search results for "${searchTerm}":`;
      displayMeals(data.meals);
      searchInput.value = "";
    }
  } catch (error) {
    if (error.name === "AbortError") {
      errorContainer.textContent = "Request timed out. Please try again.";
    } else {
      errorContainer.textContent = `Something went wrong: ${error.message}`;
    }
    errorContainer.classList.remove("hidden");
  }
}

function displayMeals(meals) {
  mealsContainer.innerHTML = "";

  meals.forEach((meal) => {
    mealsContainer.innerHTML += `
      <div class="meal" data-meal-id="${meal.idMeal}">
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <div class="meal-info">
          <h3 class="meal-title">${meal.strMeal}</h3>
          ${meal.strCategory ? `<div class="meal-category">${meal.strCategory}</div>` : ""}
        </div>
      </div>
    `;
  });
}

async function handleMealClick(e) {
  const mealEl = e.target.closest(".meal");
  if (!mealEl) return;

  const mealId = mealEl.getAttribute("data-meal-id");

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    const response = await fetch(`${LOOKUP_URL}${mealId}`, {
      signal: controller.signal,
    });
    clearTimeout(timeout);

    const data = await response.json();

    if (data.meals && data.meals[0]) {
      const meal = data.meals[0];
      const ingredients = [];

      for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`] && meal[`strIngredient${i}`].trim() !== "") {
          ingredients.push({
            ingredient: meal[`strIngredient${i}`],
            measure: meal[`strMeasure${i}`],
          });
        }
      }

      /* ✅ ONLY CHANGE HERE */
      activeAccessEvent = createAccessEvent(meal);

      registerMealAccess(meal, activeAccessEvent);
      saveAnalyticsData(analyticsData);
      renderAnalytics();

      mealDetailsContent.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="meal-details-img">
        <h2 class="meal-details-title">${meal.strMeal}</h2>
        <div class="meal-details-category">
          <span>${meal.strCategory || "Uncategorized"}</span>
        </div>
        <div class="meal-details-meta">
          <p><strong>Total Accesses:</strong> ${analyticsData.recipes[meal.idMeal].accessCount}</p>
          <p><strong>Last Accessed:</strong> ${new Date(activeAccessEvent.accessedAt).toLocaleString()}</p>
          <p><strong>Accessed By:</strong> ${activeAccessEvent.userId}</p>
        </div>
        <div class="meal-rating-panel">
          <h3>Rate this access</h3>
          <p class="rating-hint">Please rate this recipe each time you open it.</p>
          <div class="rating-controls">
            <select id="rating-select">
              <option value="">Choose rating</option>
              <option value="1">1 - Poor</option>
              <option value="2">2 - Fair</option>
              <option value="3">3 - Good</option>
              <option value="4">4 - Very Good</option>
              <option value="5">5 - Excellent</option>
            </select>
            <button id="submit-rating-btn" data-meal-id="${meal.idMeal}" data-access-id="${activeAccessEvent.accessId}">Submit Rating</button>
          </div>
          <p id="rating-feedback" class="rating-feedback"></p>
        </div>
        <div class="meal-details-instructions">
          <h3>Instructions</h3>
          <p>${meal.strInstructions}</p>
        </div>
        <div class="meal-details-ingredients">
          <h3>Ingredients</h3>
          <ul class="ingredients-list">
            ${ingredients
              .map(
                (item) => `
              <li><i class="fas fa-check-circle"></i> ${item.measure} ${item.ingredient}</li>
            `
              )
              .join("")}
          </ul>
        </div>
        ${
          meal.strYoutube
            ? `<div class="meal-details-video">
                <h3>Video</h3>
                <a href="${meal.strYoutube}" target="_blank" rel="noopener noreferrer">
                  Watch on YouTube
                </a>
              </div>`
            : ""
        }
      `;

      const ratingButton = document.getElementById("submit-rating-btn");
      ratingButton.addEventListener("click", submitRating);

      mealDetails.classList.remove("hidden");
      mealDetails.scrollIntoView({ behavior: "smooth" });
    }
  } catch (error) {
    if (error.name === "AbortError") {
      errorContainer.textContent = "Request timed out. Please try again.";
    } else {
      errorContainer.textContent = `Could not load recipe details: ${error.message}`;
    }
    errorContainer.classList.remove("hidden");
  }
}

/* ✅ ONLY FIX HERE */
function createAccessEvent(meal) {
  return {
    accessId: generateUUID(),   // replaced crypto.randomUUID()
    mealId: meal.idMeal,
    mealName: meal.strMeal,
    userId: getUserId(),
    accessedAt: new Date().toISOString(),
  };
}

function registerMealAccess(meal, event) {
  if (!analyticsData.recipes[meal.idMeal]) {
    analyticsData.recipes[meal.idMeal] = {
      mealName: meal.strMeal,
      accessCount: 0,
      ratingCount: 0,
      ratingTotal: 0,
      lastAccessedAt: null,
      lastAccessedBy: null,
      accessHistory: [],
      ratings: [],
    };
  }

  const recipeStats = analyticsData.recipes[meal.idMeal];
  recipeStats.accessCount += 1;
  recipeStats.lastAccessedAt = event.accessedAt;
  recipeStats.lastAccessedBy = event.userId;

  recipeStats.accessHistory.push({
    accessId: event.accessId,
    userId: event.userId,
    accessedAt: event.accessedAt,
  });

  analyticsData.accessEvents.push(event);
}

function submitRating(e) {
  const button = e.target;
  const mealId = button.getAttribute("data-meal-id");
  const accessId = button.getAttribute("data-access-id");
  const ratingSelect = document.getElementById("rating-select");
  const feedback = document.getElementById("rating-feedback");
  const rating = Number(ratingSelect.value);

  if (!rating || rating < 1 || rating > 5) {
    feedback.textContent = "Please choose a rating from 1 to 5.";
    return;
  }

  const recipeStats = analyticsData.recipes[mealId];
  const alreadyRated = recipeStats.ratings.some((item) => item.accessId === accessId);

  if (alreadyRated) {
    feedback.textContent = "This access has already been rated.";
    return;
  }

  const ratedAt = new Date().toISOString();
  recipeStats.ratingCount += 1;
  recipeStats.ratingTotal += rating;

  recipeStats.ratings.push({
    accessId,
    userId: getUserId(),
    rating,
    ratedAt,
  });

  const accessEvent = analyticsData.accessEvents.find((event) => event.accessId === accessId);
  if (accessEvent) {
    accessEvent.rating = rating;
    accessEvent.ratedAt = ratedAt;
  }

  saveAnalyticsData(analyticsData);
  renderAnalytics();
  feedback.textContent = "Rating saved successfully.";
}

function getMostAccessedRecipe() {
  const recipes = Object.values(analyticsData.recipes);
  if (!recipes.length) return null;
  return recipes.reduce((best, recipe) =>
    recipe.accessCount > best.accessCount ? recipe : best
  );
}

function getHighestRatedRecipe() {
  const recipes = Object.values(analyticsData.recipes).filter(
    (recipe) => recipe.ratingCount > 0
  );

  if (!recipes.length) return null;

  return recipes.reduce((best, recipe) => {
    const recipeAverage = recipe.ratingTotal / recipe.ratingCount;
    const bestAverage = best.ratingTotal / best.ratingCount;
    return recipeAverage > bestAverage ? recipe : best;
  });
}

function renderAnalytics() {
  const topAccessed = getMostAccessedRecipe();
  const topRated = getHighestRatedRecipe();

  mostAccessedItem.textContent = topAccessed
    ? `${topAccessed.mealName} (${topAccessed.accessCount} accesses)`
    : "No data yet";

  highestRatedItem.textContent = topRated
    ? `${topRated.mealName} (${(topRated.ratingTotal / topRated.ratingCount).toFixed(2)} / 5 from ${topRated.ratingCount} ratings)`
    : "No ratings yet";
}

function loadAnalyticsData() {
  const data = localStorage.getItem("recipe-analytics");
  return data ? JSON.parse(data) : { recipes: {}, accessEvents: [] };
}

function saveAnalyticsData(data) {
  localStorage.setItem("recipe-analytics", JSON.stringify(data));
}