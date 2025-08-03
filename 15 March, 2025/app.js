console.log("Hello I am back toaday class about high order and callback fuction");


function greet() {
    return "wellcome my friend";

}
const message = greet('Umar Gul')
console.log('message', message);
// callback
// heigh order 
// clouser

function messages() {
    console.log("Simple function");

}
messages()

// callback
function chaiBangaye() {
    console.log("Chai bangaye");

}

// high order
function chaiBanao(callback) {
    console.log("I am making a chai");

}
chaiBanao(chaiBangaye())


// Clouser Function : when one function return another function is call clouser function
function multipltBy(num) {
    // anonymous function
    return function (value) {
        return num * value
    }
}
const result = multipltBy(5)
console.log('result', result);
console.log('result', result(7));
console.log('result', result(4));
console.log('result', result(9));



function counter() {
    let count = 0;
    return function () {
        count++;
        return count
    }
}

const increment = counter()
console.dir(increment)
console.log('Increment:', increment());
console.log('Increment:', increment());
console.log('Increment:', increment());
increment()

function meracounter() {
    let count = 0;
    count++;
    return count
}
const ok = meracounter()
console.log('Ok increment :', ok);
console.log('Ok increment :', ok);
console.log('Ok increment :', ok);
console.log('Ok increment :', ok);

const numbers = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i++) {
    const element = numbers[i];
    const quare = element * element
    console.log(quare);


}



console.log('Numbers :', numbers);




