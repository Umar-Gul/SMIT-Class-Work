// String
let greeting: string = "Hello, Umar"
console.log(greeting);

var myName:string = "Umar"
console.log(myName);


// Number
let age: number = 25;
console.log(age);

// Boolean
let isActive: boolean = true;
console.log(isActive);

// Array
let hobbies: string[] = ["Coding", "Reading", "Gaming"];

let scores: number[] = [90, 45, 50]

// Tuple
let userNum: [string, number] = ["Umar", 25]

//Enum
enum Direction {
    left,
    right,
    up,
    down
}

// Any
let random: any = "Hello";
random = 42;

// Union
let id: string | number = "Umar";

// Functions with Types 
function greet(name: string): string {
    return `Hello, ${name}`;
}
console.log(greet("Umar"));

function add(a: number, b: number): number {
    return a + b;
}
add(5, 7);

// Void Function
function logMessage(message: string): void {
     console.log(message);
}
logMessage("This is a void function")








