console.log("Advanced javascript");

// Destructuring

// Array Distructuring
const array = [1, 2, 3, 4, 5, ["a", "b", ["c", "d"]]];
const [one, two, three, , five, [a, b, [c, d]]] = array;
console.log(one);
console.log(two);
console.log(three);
// console.log(four);
console.log(five);
// console.log(subArray);
console.log(a);
console.log(b);
console.log(c);
console.log(d);

const arr = [1, 2, 3];
const [first, second, third, fourth = 23] = arr;
console.log(first);
console.log(second);
console.log(third);
console.log(fourth);

//Object Distructuring
const person = {
  fullName: "Umar Gul",
  age: 23,
  contact: "03299009300",
  address: {
    city: "Peshawar",
    state: "KPK",
  },
};

const {
  fullName,
  age,
  contact = "03075484089",
  contact: phone,
  address: { city, state } = { city: 'Parachinar', state: 'FATA' },
} = person;
console.log(fullName);
console.log(age);
console.log(contact);
console.log(phone);
console.log(city);
console.log(state);



// Defoult Parameter

const greet = (message = 'Hi') => {
  console.log(message);

}
greet()
greet('Hello World')

const dis = ([a, b, c] = [11, 22, 33]) => {

  console.log(a);
  console.log(b);
  console.log(c);
}

dis([1, 2, 3])
dis()

const greets = ({ fullname = 'Hammad', age = 25 } = {}) => {
  console.log(fullname);
  console.log(age);

}
greets({ fullname: 'Umar Gul', age: 24 })
greets()

//JavaScript
// Create a button to change the color red and then press the button to change the color yello