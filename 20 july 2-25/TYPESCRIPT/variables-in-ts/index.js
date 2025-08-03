// String
var firstName = "Umar";
var lastName = "Gul";
// Number
var age = 25;
// Boolean
var isActive = true;
var isLogIn = false;
// Array
var fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits);
var userData = ['Umar Gul', 25, "Software Engineer"];
console.log(userData);
var numbers = [1, 2, 3, 4, 5];
var mixedArray = [1, "two", 3, "four"];
console.log(mixedArray);
// Tuple (Fixed structure array)
var userInfo = ["Umar", 25, true];
// Enum (Enumeration)
var userRole;
(function (userRole) {
    userRole["admin"] = "ADMIN";
    userRole["User"] = "USER";
    userRole["Guest"] = "GUEST";
    userRole[userRole["Id"] = 25] = "Id";
})(userRole || (userRole = {}));
var role = userRole.admin;
console.log(role);
console.log(userRole);
// Any (can hold any type)
var something = "Hello";
something = 42;
// Union Type 
function userId(id) {
    console.log("User ID is:", id);
}
userId(24);
userId("UserId102");
var marks;
marks = 90;
marks = "Umar";
console.log(marks);
var boss = {
    name: 'Umar Gul',
    Id: 21151,
    department: "Information Technology",
    teamSize: 12
};
console.log(boss);
var combineData = {
    name: 'Umar',
    id: 107,
    sport: "Cricket",
    rank: 1
};
console.log(combineData);
