# 🍳 Recipe Finder App

A dynamic and interactive **Recipe Finder Web Application** built using **HTML, CSS, and JavaScript**. The application allows users to search for recipes from around the world using the **TheMealDB API** and view complete recipe information including ingredients, measurements, cooking instructions, and YouTube videos.

The application also includes a **recipe analytics and rating system** that tracks recipe access and user ratings using **Browser LocalStorage**.

---

## 📌 Features

* 🔍 Search recipes by meal name or keyword
* 🍽️ Display recipe images and categories
* 📖 View complete cooking instructions
* 🥕 Display ingredients with measurements
* 🎥 Watch recipe videos on YouTube
* 👤 Enter and save a User ID
* 📊 Track recipe access history
* ⭐ Rate recipes from 1 to 5
* 🏆 Identify the most accessed recipe
* 🌟 Identify the highest-rated recipe
* 💾 Store user and analytics data using LocalStorage
* ⏱️ Handle API request timeouts
* ❌ Display error messages for invalid searches or failed requests
* 🔙 Navigate between recipe results and detailed recipe views

---

## 🛠️ Technologies Used

| Technology        | Purpose                                       |
| ----------------- | --------------------------------------------- |
| **HTML5**         | Creates the structure of the web application  |
| **CSS3**          | Provides styling and layout                   |
| **JavaScript**    | Handles application logic and dynamic content |
| **TheMealDB API** | Provides recipe and meal data                 |
| **Fetch API**     | Communicates with the REST API                |
| **LocalStorage**  | Stores User ID, recipe accesses, and ratings  |
| **Font Awesome**  | Provides icons                                |

---

## 🔌 API Used

This project uses the **TheMealDB API** to retrieve recipe information.

The application uses two main API endpoints:

### Search Recipes

```text
https://www.themealdb.com/api/json/v1/1/search.php?s=
```

This endpoint searches for recipes based on the entered keyword.

### Get Recipe Details

```text
https://www.themealdb.com/api/json/v1/1/lookup.php?i=
```

This endpoint retrieves detailed information about a selected recipe using its meal ID.

---

## ⚙️ How the Application Works

```text
Enter Recipe Name
        ↓
Click Search
        ↓
Send Request to TheMealDB API
        ↓
Receive Recipe Data
        ↓
Display Recipe Cards
        ↓
Select a Recipe
        ↓
Fetch Complete Recipe Details
        ↓
Display Ingredients & Instructions
        ↓
Record Recipe Access
        ↓
Rate the Recipe
        ↓
Store Analytics in LocalStorage
```

---

## 🔍 Recipe Search

Users can enter a recipe or keyword such as:

```text
Chicken
Pizza
Pasta
Cake
Beef
```

The application sends the search term to TheMealDB API and dynamically generates recipe cards using JavaScript.

Each recipe card contains:

* Recipe image
* Recipe name
* Recipe category
* Unique recipe ID

---

## 📖 Recipe Details

When a user selects a recipe, the application retrieves its complete information using the recipe ID.

The details page displays:

* Recipe image
* Recipe name
* Category
* Ingredients
* Measurements
* Cooking instructions
* YouTube video link
* Total number of accesses
* Last accessed time
* User who accessed the recipe

---

## 👤 User Tracking

The application provides a **User ID** field where users can enter their name or email.

The User ID is stored in the browser using:

```javascript
localStorage.setItem("recipe-finder-user-id", userId);
```

This allows the application to remember the User ID even after refreshing the page.

---

## 📊 Recipe Analytics

The application maintains analytics for recipes that users open.

The following information is tracked:

* Recipe name
* Number of accesses
* User ID
* Last accessed time
* Access history
* Number of ratings
* Total rating score
* Individual ratings

The analytics data is stored in the browser using LocalStorage.

---

## ⭐ Rating System

Users can rate each recipe from **1 to 5**:

| Rating | Meaning   |
| -----: | --------- |
|      1 | Poor      |
|      2 | Fair      |
|      3 | Good      |
|      4 | Very Good |
|      5 | Excellent |

Each recipe access can be rated only once using a unique access ID.

---

## 🏆 Analytics Dashboard

The application displays two main analytics:

### Most Accessed

Shows the recipe that has been opened the greatest number of times.

Example:

```text
Chicken Curry (5 accesses)
```

### Highest Rated

Calculates the average rating for each recipe and displays the recipe with the highest average rating.

Example:

```text
Pizza (4.75 / 5 from 4 ratings)
```

---

## 💾 LocalStorage

The application uses the browser's LocalStorage to persist data.

### User ID

```text
recipe-finder-user-id
```

Stores the current user's ID.

### Recipe Analytics

```text
recipe-analytics
```

Stores recipe access and rating information.

You can view this data in Chrome:

```text
Developer Tools
      ↓
Application
      ↓
Local Storage
      ↓
Your Website
```

---

## 📁 Project Structure

```text
Recipe-Finder/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## 🚀 How to Run

### 1. Clone the repository

```bash
git clone https://github.com/your-username/recipe-finder.git
```

### 2. Open the project folder

```bash
cd recipe-finder
```

### 3. Run the application

Open `index.html` in your browser.

For the best development experience, you can use **VS Code Live Server**.

---

## 🎯 Learning Outcomes

Through this project, I learned and implemented:

* REST API integration
* JavaScript Fetch API
* Asynchronous JavaScript using `async/await`
* DOM manipulation
* Event handling
* Dynamic HTML generation
* LocalStorage
* JSON data handling
* Error handling
* API request timeout handling
* User interaction and data tracking
* Basic analytics implementation


---

## 👨‍💻 Author

**Snehal Bhagat**

---


