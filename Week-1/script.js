// console.log("Hello World!");
// console.log("This JS Masterclass");

// console.log(3 + 5 - 6);

// console.warn("Stay alert!🐦‍🔥");

// console.error("Error logging in!");

// console.table(["Apple", "Orange", "Banana"]);

// // Data Types
// // Premitives Data Types
// // 1.) Sring
// console.log("Waris");
// console.log("Damilola");
// console.log("Apple");

// // 2.) Number
// console.log(764764);
// console.log(6.4);

// // 3.) Null
// console.log(null);

// // 4.) Undefined
// console.log(undefined);

// // 5.) Boolean
// console.log(true);
// console.log(false);

// // 6.) BigInt
// console.log(BigInt(344656766878777878787897878787665656565656));
// console.log(344656766878777878787897878787665656565656n);

// // 7.) Symbol
// console.log(Symbol(67));

// // Data type checking, conversion & coersion
// console.log(typeof "IQ");
// console.log(typeof 56);
// console.log(typeof true);
// console.log(typeof undefined);
// console.log(typeof null);
// console.log(typeof 656565656n);
// console.log(typeof Symbol(67));

// console.log("25" - 4);
// console.log(Number("25") + 4);
// console.log(String(74567856829));
// console.log(Boolean(true));
// console.log(Boolean(false));

// // 5 Falsy Values
// console.log(Boolean(0));
// console.log(Boolean(-0));
// console.log(Boolean(null));
// console.log(Boolean(undefined));
// console.log(Boolean(false));
// console.log(Boolean(""));

// // Operators
// // Arithmetic Operators
// console.log(45 + 8); // Addition
// console.log(45 - 8); // Substraction
// console.log(20 * 2); // Multiplication
// console.log(100 / 5); // Division
// console.log(2 ** 2); // Exponential
// console.log(2 % 2); // Remainder
// console.log(5 % 2); // Remainder
// let number = 50;
// console.log(number);

// number = number + 8;
// number = number + 1;
// number += 1;
// number -= 5;
// number *= 2;
// console.log(number);
// ++number;
// console.log(number);

// // Comparison Operators
// console.log(45 > 3); // Greater than
// console.log(45 >= 3); // Greater than Or Equals to
// console.log(10 < 8); // Less than
// console.log(10 <= 8); // Less than Or Equals to
// console.log(5 === 0); // Strict equality operator
// console.log(5 !== 0); // Not equals to
// // console.log("5" == 5); // Avoid using loose equal operator

// // Variables
// var username = "Wisdom";
// console.log("Hello", " ", username);
// console.log("Hi", " ", username);

// let age = 80;
// console.log(username, "is", age, "years old");

// const profession = "Software Engineer";
// console.log(username, "is a", profession);

// // Variables Re-assignment (Note: only variables declared with var & let keywords can be reassigned)
// username = "Precious";
// console.log(username);

// age = 100;
// console.log(age);

// // profession = "Cyber security"; // This is not allowed

// // Variables naming convention
// let TITLECASE;
// let PascalCase;
// let snake_case;
// let camelCase;
// let username2;
// // let 2username; // this is not allowed
// // let function;

// // Logical Operators (AND | OR | NOT)
// console.log(true && true && false); // AND (&&)
// console.log(true || true); // OR (||)
// console.log(!true); // NOT (!)

// Tenary operator ?
// condition ? "True result" : "Falsy Result"
const age = 70;
const canVote =
  age >= 18 ? "Yes he/she can vote" : "This person is not eligible to vote";

console.log(canVote);

// Template Literals
const username = "Wisdom";
console.log("Hello " + username + " " + "\n" + "You're Welcome back");

console.log(`
Hello ${username}
You're Welcome back`);
