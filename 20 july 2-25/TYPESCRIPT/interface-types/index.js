//Eample 1
var person1 = {
    name: 'Umar_Gul',
    age: 25,
    isStudent: true
};
console.log("Person 1", person1);
// Example 2
var Gender;
(function (Gender) {
    Gender["male"] = "MALE";
    Gender["female"] = "FEMALE";
    Gender["other"] = "Other";
})(Gender || (Gender = {}));
var user1 = {
    username: "Umar Gul Khan",
    email: "umar@email.com",
    isLoggedIn: true,
    gender: Gender.male
};
console.log(user1);
var item = {
    id: 21151,
    title: "Mac laptop ",
    price: 120000,
    inStock: true
};
console.log("Item:", item);
var student1 = {
    name: "Umar Gul"
};
student1.name = "Hafsa";
console.log(student1);
var add = function (num1, num2) { return num1 + num2; };
var subtract = function (num1, num2) { return num1 - num2; };
var multiply = function (num1, num2) { return num1 * num2; };
var devide = function (num1, num2) { return num1 / num2; };
console.log("Add", add(12, 8));
console.log("Subtract", subtract(12, 8));
console.log("Multiply", multiply(12, 8));
console.log("Devide", devide(12, 8));
var consoleLogger = {
    log: function (msg) {
        console.log("Log:", msg);
    }
};
consoleLogger.log("Hello world!");
var consoleLogger2 = {
    log: function (msg) {
        console.log("📄 Console Log:", msg);
    }
};
var fileLogger = {
    log: function (msg) {
        console.log("💾 Saving to file:", msg);
    }
};
var myLogger = {
    log: function (msg) {
        console.log("Message for you:", msg);
    }
};
var finalLogger = {
    log: function (msg) {
        console.log("Final logger:", msg);
    }
};
consoleLogger2.log("Hello from console logger!");
fileLogger.log("Hello from file logger!");
myLogger.log("Hello from my logger!");
finalLogger.log("Hello from final logger!");
