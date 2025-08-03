// Syntex:
interface Person {
    name: string;
    age: number;
    isStudent: boolean;
}

//Eample 1
const person1: Person = {
    name: 'Umar_Gul',
    age: 25,
    isStudent: true
}
console.log("Person 1", person1 );

// Example 2
enum Gender {
    male = "MALE",
    female = "FEMALE",
    other = "Other"
}
interface User {
    username: string;
    email: string;
    isLoggedIn: true
    gender: Gender
}
const user1: User = {
    username: "Umar Gul Khan",
    email: "umar@email.com",
    isLoggedIn: true,
    gender: Gender.male
}
console.log(user1);

//Example 3

interface Product {
    id: number;
    title: string;
    price: number;
    inStock: boolean
}
const item: Product = {
    id: 21151,
    title: "Mac laptop ",
    price: 120000,
    inStock: true
}
console.log("Item:", item);

// Example 4 (Optional property)
interface Student {
    name: string
    grade?: number
}
const student1: Student = {
    name: "Umar Gul"
}
student1.name = "Hafsa"
console.log(student1);

// Function type
interface Calculator {
    (num1: number, num2: number): number;
}
const add: Calculator = (num1, num2) => num1 + num2;
const subtract: Calculator = (num1, num2) => num1 - num2;
const multiply: Calculator = (num1, num2) => num1 * num2;
const devide: Calculator = (num1, num2) => num1 / num2;

console.log("Add",add(12, 8));
console.log("Subtract",subtract(12, 8));
console.log("Multiply",multiply(12, 8));
console.log("Devide",devide(12, 8));

interface Logger {
  log(message: string): void;
}

const consoleLogger: Logger = {
  log(msg: string) {
    console.log("Log:", msg);
  }
};

consoleLogger.log("Hello world!");


interface logger {
    log(message: string): void;
}

const consoleLogger2: logger = {
    log(msg: string) {
        console.log("📄 Console Log:", msg);
        
    }
}

const fileLogger: logger = {
    log(msg: string) {
        console.log("💾 Saving to file:", msg);
        
    }
}

const myLogger: logger = {
    log(msg: string) {
        console.log("Message for you:", msg);
        
    }
}

const finalLogger: logger = {
    log(msg: string) {
        console.log("Final logger:", msg);
        
    }
}

consoleLogger2.log("Hello from console logger!")
fileLogger.log("Hello from file logger!")
myLogger.log("Hello from my logger!")
finalLogger.log("Hello from final logger!")





