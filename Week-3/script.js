// Default Parameters
function priceWithVat(price, vatRate = 0.07) {
  console.log(vatRate);
  return price + price * vatRate;
}

console.log(priceWithVat(1000));

// Early Return
function gradeFor(score) {
  if (score < 0 || score > 100) {
    return "Invalid score";
  }

  if (score >= 70) return "A";
  if (score >= 60) return "B";
  if (score >= 50) return "C";
  return "F";
}

console.log(gradeFor(75));
console.log(gradeFor(52));
console.log(gradeFor(120));

// function expressions
const square = function (n) {
  return n * n;
};

console.log(square(5));

// Arrow Function
const cube = (n) => {
  return n * n * n;
};

// Impicit return: one expression and no braces
const double = (n) => n * 2;

// No parameters: empty brackets are required
const randomDigit = () => Math.floor(Math.random() * 10) + 1;

// One parameter; the bracketare optional
const triple = (n) => n * 3;

console.log(cube(3));
console.log(double(4));
console.log(triple(5));
console.log(typeof randomDigit());

// Scope
const schoolName = "720 Degree"; // global scope: visible everywhere

function showInfo() {
  const city = "Abeokuta"; // function scope: visible only inside
  console.log(schoolName, city);

  if (true) {
    const room = "Lab 2"; // // block scope: visible only in this {}
    console.log(room);
    console.log(city);
  }

  // console.log(room);
}

showInfo();

// {
//   const test = "Only here";
//   console.log(test);
// }
// console.log(test);

// console.log(city); // Reference Error: city is not define

// Shadowing
const message = "outer";
// const message = "outer";

function test() {
  const message = "inner";
  console.log(message);
}

test();
console.log(message);

// Var only is only scope to function and not block scoped
if (true) {
  var leaky = "I escape the block";
  let contained = "I stye inside";
}

console.log(leaky);
// console.log(contained);

// Array
const fruits = ["mango", "orange", "banana"];
console.log(fruits[0]);
console.log(fruits.length);
console.log(fruits[fruits.length - 1]);
console.log(fruits.at(-1));
console.log(fruits[5]);
console.log(fruits);

const mixed = ["Ada", 25, true, null];
const grid = [
  [1, 2],
  [3, 4],
];
console.log(mixed.length, grid[1][0]);
console.log(typeof mixed, Array.isArray(mixed));

// Changing Elements
const colours = ["red", "green", "blue"];
colours[1] = "yellow";
colours[3] = "purple"; // adds a new value at the end
console.log(colours);
// colours = [8, 7, 8]; // Not allowed

// Reference and Copies
const original = [40, 50, 60, 70, 80, 90];
const alias = original;
const copy = original.slice();

console.log("original: ", original);
console.log("alias: ", alias);

// alias.push(4);
copy.push(4);
console.log(copy);
console.log("New original: ", original);
// console.log(copy);
// console.log([4,7] === [4,7]);

//Array methods for adding, removing and extracting items
const queue = ["Ada", "Waris"];
queue.push("Wisdom", "IQ");
console.log(queue);
queue.unshift("Dami");
console.log(queue);

const last = queue.pop();
console.log(last);
const fist = queue.shift();
console.log(fist);

const letters = ["a", "b", "c", "d", "e"];

const remove = letters.splice(1, 2); // From index 1 remove 2
console.log("Remove: ", remove);
console.log("Letters: ", letters);

letters.splice(1, 0, "x", "y");
console.log(letters);
