// QUESTION N0 01
var ascii = prompt("Enter a character :");

if (ascii >= 48 && ascii <= 57) {
  alert("Ye Number hai");
}
else if (ascii >= 65 && ascii <= 90) {
  alert("Ye Upper-Case Letter hai");
}
else if (ascii >= 97 && ascii <= 122) {
  alert("Ye Lower-Case Letter hai");
}
else {
  alert("Ye na number hai na letter");
}

// QUESTION NO 02
var num1 = prompt("Enter first number:");
var num2 = prompt("Enter second number:");

if (num1 > num2) {
  alert(num1 + " is larger");
}
else if (num2 > num1) {
  alert(num2 + " is larger");
}
else {
  alert("Both numbers are equal");
}

// QUESTION NO 03
var positiveNum = prompt("Enter a positive or a negative number :");

if (positiveNum > 0) {
  alert("The number is positive");
}
else if (positiveNum < 0) {
  alert("The number is negative");
}
else {
  alert("The number is zero");
}

// QUESTION NO 04
var vowel = prompt("Enter a vowel letter :");

if (vowel === "a") {
  alert(true);
}
else if (vowel === "e") {
  alert(true);
}
else if (vowel === "i") {
  alert(true);
}
else if (vowel === "o") {
  alert(true);
}
else if (vowel === "u") {
  alert(true);
}
else {
  alert(false);
}

// QUESTION NO 05 
var correctPassword = "abc123";

var userPassword = prompt("Enter your password");

if (userPassword === "" || userPassword === null) {
  alert("Please enter your password");

}
else if (userPassword === correctPassword) {
  alert("Correct! The password you entered matches the original password");

}
else {
  alert("Incorrect password");

}

// QUESTION NO 06
var greeting;
var hour = 13;

if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}
alert(greeting);

// QUESTION NO 07
var time = prompt("Enter time in 24 hour format (1900) :");
time = Number(time);

if (time >= 0 && time < 1200) {
  alert("Good Morning");
}
else if (time >= 1200 && time < 1700) {
  alert("Good Afternoon");
}
else if (time >= 1700 && time < 2100) {
  alert("Good Evening");
}
else if (time >= 2100 && time <= 2359) {
  alert("Good Night");
}
else {
  alert("Invalid Time");
}


