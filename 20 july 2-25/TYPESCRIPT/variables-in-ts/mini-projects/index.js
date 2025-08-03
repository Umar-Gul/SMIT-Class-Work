// Example 1
var isLoggedIn = true;
var user = "Umar Gul";
if (isLoggedIn) {
    console.log("Welcome ".concat(user, ". Please log in  "));
}
// Example 2
var productName = "laptop";
var quantity = 15;
var orderQuantity = 12;
var pricePerItem = 1000;
var totalprice = orderQuantity * pricePerItem;
console.log("We have: ".concat(quantity, "  ").concat(productName, " You ordered: ").concat(orderQuantity, " and your price: Rs ").concat(totalprice, " "));
// Example 3
var studentName = "Umar Gul";
var rollNo = 21151;
var subjects = ["Maths", "Phusics", "Chemistry"];
console.log("Student Name: ".concat(studentName, " Roll No: ").concat(rollNo, " is inrolled in ").concat(subjects.length, " (").concat(subjects, ") subjects"));
