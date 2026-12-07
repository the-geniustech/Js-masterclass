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
