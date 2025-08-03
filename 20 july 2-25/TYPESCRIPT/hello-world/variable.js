var greeting = "Hello, Umar";
console.log(greeting);
var myName = "Umar";
console.log(myName);
// Number
var age = 25;
console.log(age);
// Boolean
var isActive = true;
console.log(isActive);
// Array
var hobbies = ["Coding", "Reading", "Gaming"];
var scores = [90, 45, 50];
// Tuple
var userNum = ["Umar", 25];
//Enum
var Direction;
(function (Direction) {
    Direction[Direction["left"] = 0] = "left";
    Direction[Direction["right"] = 1] = "right";
    Direction[Direction["up"] = 2] = "up";
    Direction[Direction["down"] = 3] = "down";
})(Direction || (Direction = {}));
// Any
var random = "Hello";
random = 42;
// Union
var id = "Umar";
// Functions with Types 
function greet(name) {
    return "Hello, ".concat(name);
}
console.log(greet("Umar"));
function add(a, b) {
    return a + b;
}
add(5, 7);
// Void Function
function logMessage(message) {
    console.log(message);
}
logMessage("This is a void function");
