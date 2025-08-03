// javaScript Object Contructor
const myName = {
    firstName: 'Umar',
    lastName: 'Gul',
    fullName: function () {
        console.log(this.firstName + " " + this.lastName);

    }
}
myName.fullName()


function Person (first, last, age, eye) {
    this.firstName = first;
    this.lastName = last;
    this.age = age;
    this.eye = eye;

}
const person = new Person('Umar', 'Gul', 23, 'blue')
console.log(person);


const myData = new Person('Khan', 'G', '25', 'red')
console.log(myData);


