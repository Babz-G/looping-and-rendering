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

import "./App.css";

export default function App() {
  const names = ["Alice", "Bob", "Charlie", "Diana", "Ethan"];
  const favoriteFoods = ["Pizza", "Sushi", "Tacos", "Pasta", "Burgers"];
  const numbers = [10, 20, 30, 40, 50];
  const animals = ["🐶", "🐱", "🐰", "🐼", "🦊"];
  const cities = ["london", "paris", "tokyo", "new york", "berlin"];
  const colors = ["red", "blue", "green", "yellow", "purple"];
  const books = [
    "1984",
    "To Kill a Mockingbird",
    "The Great Gatsby",
    "Moby Dick",
    "Pride and Prejudice",
  ];
  const numArray = [54, 23, 67, 12, 2, 89, 103, 43];

  return (
    <div>
      <h1 className="mainHeading">Loop and Render Practice</h1>
      <div className="container">
        <div className="card">
          <h1>Names</h1>
          <ul>
            {names.map((name) => (
              <li>{name}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h1>Favorite Foods</h1>
          {favoriteFoods.map((food) => (
            <p>{food}</p>
          ))}
        </div>

        <div className="card">
          <h1>Numbers</h1>
          <ul>
            {numbers.map((number) => (
              <li>{number}</li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h1>Animals</h1>
          {animals.map((animal) => (
            <div>{animal}</div>
          ))}
        </div>

        <div className="card">
          <h1>Cities</h1>
          {cities.map((city) => (
            <p>{city[0].toUpperCase() + city.slice(1)}</p>
          ))}
        </div>

        <div className="card">
          <h1>Colors</h1>
          {colors.map((color) => (
            <button>{color}</button>
          ))}
        </div>
        <div className="card">
          <h1>Books</h1>
          {books.map((book) => (
            <h3>{book}</h3>
          ))}
        </div>

        <div className="card">
          <h1>Filtering Numbers</h1>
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
