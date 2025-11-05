// Exercise 1 : guess the number
const prompt = require("prompt-sync")();

let a = Math.random() * 100;
a = Number.parseInt(a);
let inp;
let score = 100;

while (inp != a) {
  score = score - 1;
  inp = prompt("Enter The Number : ");
  if (inp == a) {
    console.log("Congratulation! You Guess the correct numer");
    console.log(` You Guess the  actual  number in ${100 - score} chances. `);
  } else if (inp > a && inp < 100) {
    console.log("Your number is  greater then the actual number.");
  } else if (inp < a && inp > 0) {
    console.log("Your number is samller then the actual number.");
  } else {
    console.log("Enter number between 1 to 100");
  }
}
let b = Math.random() * 100;
b = Number.parseInt(b);
let oggy;
let scores = 100;

while (oggy != b) {
  scores = scores - 1;
  oggy = prompt("gusse my age : ");
  if (oggy == b) {
    console.log("congratulation! you gusse the correct age");
    console.log(`you gusse the correct age in ${100 - scores} chances`);
  } else if (oggy > b && oggy < 100) {
    console.log("your answer is greater then my age");
  } else if (oggy < b && oggy > 0) {
    console.log("your answer is smaller then my age");
  } else {
    console.log("enter the number between 1 to 100");
  }
}
