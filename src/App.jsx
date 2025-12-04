// ✨✨ Exercise 1: List of Names ✨✨
// ✅ Render each name inside an unordered list (<ul>).
// ✅ Hint: Think about how you would loop through an array in JavaScript. How can you return JSX inside a loop?
// ✅ const names = ["Alice", "Bob", "Charlie", "Diana", "Ethan"];

//  ✨✨ Exercise 2: Favorite Foods ✨✨
// ✅ Display each food item inside a <p>.
// ✅ Try using map instead of a for...of loop.
// ✅ const favoriteFoods = ["Pizza", "Sushi", "Tacos", "Pasta", "Burgers"];

// ✨✨ Exercise 3: Numbers as List Items ✨✨
// ✅ Render each number inside an <li> inside a <ul>.
// ✅ const numbers = [10, 20, 30, 40, 50];

// ✨✨ Exercise 4: Display Animal Emojis ✨✨
// ✅ Render each emoji inside a <div>.
// ✅ const animals = ["🐶", "🐱", "🐰", "🐼", "🦊"];

// ✨✨ Exercise 5: Capitalizing Cities ✨✨
// ✅ Capitalize the first letter of each city before displaying it.
// ✅ Hint: Research how to modify a string in JavaScript.
// ✅ const cities = ["london", "paris", "tokyo", "new york", "berlin"];

// ✨✨ Exercise 6: Button Colors ✨✨
// ✅ Render a <button> for each color.
// ✅ The button's text should be the color's name.
// ✅ const colors = ["red", "blue", "green", "yellow", "purple"];

// ✨✨ Exercise 7: List of Books ✨✨
// ✅ Display each book inside an <h3> element.
// ✅ const books = [
// ✅  "1984",
// ✅  "To Kill a Mockingbird",
// ✅  "The Great Gatsby",
// ✅  "Moby Dick",
// ✅  "Pride and Prejudice"
// ✅ ];

// ✨✨ Exercise 8: Filtering Numbers ✨✨
// ✅ Only display numbers that are greater than 50.
// ✅ const numArray = [54, 23, 67, 12, 2, 89, 103, 43];

import "./App.css"; // Imports css styling.

export default function App() {
  // Main component that runs the whole app.
  const names = ["Alice", "Bob", "Charlie", "Diana", "Ethan"]; // Array of name strings
  const favoriteFoods = ["Pizza", "Sushi", "Tacos", "Pasta", "Burgers"]; // Array of favorite food strings
  const numbers = [10, 20, 30, 40, 50]; // Array of numbers
  const animals = ["🐶", "🐱", "🐰", "🐼", "🦊"]; // Array of animal emojis
  const cities = ["london", "paris", "tokyo", "new york", "berlin"]; // Array of cities
  const colors = ["red", "blue", "green", "yellow", "purple"]; // Array of colors
  const books = [
    // Array of books.
    "1984",
    "To Kill a Mockingbird",
    "The Great Gatsby",
    "Moby Dick",
    "Pride and Prejudice",
  ];
  const numArray = [54, 23, 67, 12, 2, 89, 103, 43]; // Array of random numbers for filtering.

  // Returns the JSX to display on screen
  return (
    <div>
      {/* Main title*/}
      <h1 className="mainHeading">Loop and Render Practice</h1>
      {/* Container that holds all the cards */}
      <div className="container">
        {/* Cards showing names in a list */}
        <div className="card">
          <h1>Names</h1>
          <ul>
            {/* Loops through names array & makes a list item for each */}
            {names.map((name) => (
              <li>{name}</li>
            ))}
          </ul>
        </div>

        {/* Card showing favorite foods */}
        <div className="card">
          <h1>Favorite Foods</h1>
          {/* Loops through foods and makes a paragraph for each */}
          {favoriteFoods.map((food) => (
            <p>{food}</p>
          ))}
        </div>

        {/* Card showing numbers in a list */}
        <div className="card">
          <h1>Numbers</h1>
          <ul>
            {/* Loops through numbers and make a list item for each */}
            {numbers.map((number) => (
              <li>{number}</li>
            ))}
          </ul>
        </div>

        {/* Card showing animal emojis */}
        <div className="card">
          <h1>Animals</h1>
          {/* Loops through animals and make a div for each */}
          {animals.map((animal) => (
            <div>{animal}</div>
          ))}
        </div>

        {/* Card showing cities with capital first letter */}
        <div className="card">
          <h1>Cities</h1>
          {/* Loop through cities and capitalize first letter */}
          {cities.map((city) => (
            <p>{city[0].toUpperCase() + city.slice(1)}</p>
          ))}
        </div>

        {/* Card showing colors as buttons */}
        <div className="card">
          <h1>Colors</h1>
          {/* Loops through colors & make a button for each */}
          {colors.map((color) => (
            <button>{color}</button>
          ))}
        </div>
        {/* Card showing book titles */}
        <div className="card">
          <h1>Books</h1>
          {/* Loops through books & makes a heading for each */}
          {books.map((book) => (
            <h3>{book}</h3>
          ))}
        </div>

        {/* Card showing only numbers greater than 50 */}
        <div className="card">
          <h1>Filtering Numbers</h1>
          {/* First filter to keep only numbers > 50, then loops through them */}
          {numArray
            .filter((num) => num > 50)
            .map((num) => (
              <p>{num}</p>
            ))}
        </div>
      </div>
    </div>
  );
}
