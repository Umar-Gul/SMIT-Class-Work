// String
var firstName: string = "Umar"
var lastName: string = "Gul"

// Number
var age: number = 25

// Boolean
var isActive: boolean = true;
var isLogIn: boolean = false


// Array
var fruits: string[] = ["Apple", "Banana", "Cherry"]
console.log(fruits);
var userData: any[] = ['Umar Gul', 25, "Software Engineer"]
console.log(userData);


var numbers: number[] = [1, 2, 3, 4, 5]
var mixedArray: (number | string)[] = [1, "two", 3, "four"]
console.log(mixedArray);

// Tuple (Fixed structure array)
var userInfo:[string, number, boolean] = ["Umar", 25, true]

// Enum (Enumeration)
 enum userRole {
    admin = "ADMIN",
    User = "USER",
    Guest = "GUEST",
    Id = 25

} 
 var role: userRole = userRole.admin;
 console.log(role);
 console.log(userRole);
 

 // Any (can hold any type)
 var something: any = "Hello";
 something = 42;

 
// Union Type 
function userId(id: number |  string) {
    console.log("User ID is:", id);
    
}
userId(24)
userId("UserId102")

var marks: number | "Umar"
marks = 90
marks = "Umar"
console.log(marks);

// Intersection Type
//syntex
type A = { name: string}
type B = {age: number}
type C = A & B


// Real time example
type emplpyee = {
    name: string;
    department: string;
    Id: number;
}
type manager = {
    name: string;
    teamSize: number
}
type managerEmployee = emplpyee & manager;

const boss: managerEmployee = {
    name: 'Umar Gul',
    Id: 21151,
    department: "Information Technology",
    teamSize: 12
}
console.log(boss);

type Student = {
    name: string,
    id: number
}
type Athlete = {
    sport: string,
    rank: number
}

type studentAtlete = Student & Athlete
const combineData: studentAtlete = {
    name: 'Umar',
    id: 107,
    sport: "Cricket",
    rank: 1
}
console.log(combineData);





 
