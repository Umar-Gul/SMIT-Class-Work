// Rest and spread oprators
// Array
const fruits = ['apple', 'banana']
const newFruits = [...fruits]
console.log('Fruits', fruits);
console.log('newFruits', newFruits);

const vegetable = ['Carot', 'Lemon']


// Object
const person = {
    fullName : 'Umar Gul',
    age : 25

}

const newObject = {
    ...person,
    fullName : 'Gul Khan',
    hobby : 'Cricket'
}
console.log('person', person);
console.log('newPerson', newObject);

// Rest
const fruit = ['apple', 'Banana', 'Mango', 'Orange']
const [firstFruit, secondFruit, ...restFruit] = fruit;
console.log(firstFruit);
console.log(secondFruit);
console.log(restFruit);

// Object
const data = {
    fullName : 'Umar Gul Khan',
    age : 24,
    contact : 123456789
}

const {age, ...restPerson} = data;
console.log(restPerson);
console.log(age);

const fruit2 = ['apple', 'Banana', 'Mango', 'Orange', 'Pineapple']
const newFr = [...fruit2]
console.log(fruit2);
console.log(newFr);

// const myData = {
//     fullName : 'Umar Gul Khan',
//     age : 24,
//     contact : 123456789,
//     address : {
//         city : 'Peshawar',
//         country : 'Pakistan'
//     }
// }

// const newData = [...myData]
// newData.address.city = 'Parachinar'

// console.log(myData);
// console.log(newData);

// rest parameter
const add = (a, b, c, d) => a+b+c+d;
const result = add(2, 3, 4, 6)
console.log('Result', result);

const addition = (...args) => {
    let sum = 0;
    args.forEach(item => sum += item)
    return sum 
}
const results = add(23, 7, 2, 12)
console.log('Addition', results);



// Ternary Operator
let message = ""
const isIndian = true;
if(isIndian){
    message = 'come and drink tea'
}
else{
    message = 'Drink Sting'
}
console.log(message);

const newMessege = isIndian















