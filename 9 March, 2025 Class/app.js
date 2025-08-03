console.log("Hello I'm back");

const car = [
    {
        type: "Fiat",
        model: "500",
        color: "white",

    },
    {
        firstName: "John",
        lastName: "Doe",
        age: 50,
        eyeColor: "blue"
    }
]
console.log(car);
console.log(car.type);
console.log(car.color);
console.log(car.model);

for (i = 0; i <= car.length; i++) {
    // console.log(car[i]);
    // console.log(car[i].age);
    // console.log(car[i].firstName);
    // console.log(car[i].lastName);

}

const student = {
    fullName: function () {
        return this.firstname + " " + this.lastname;
    }
}
student.firstname = "Umar"
student.lastname = "Gul"
student.age = "23"
student.address = "Peshawar"
console.log(student);
console.log("The student age is :", student["age"]);
console.log(student.fullName());

// Create a copy of an object
let Student = student
Student.age = 25     // this will change the age property
console.log(Student);

delete Student.address
console.log(student);

const course = {
    first: "Javascript",
    second: "React",
    third: "Node",
    nextCourse: {
        fourth: "C++",
        fifth: "Python"
    }
}
console.log("The nested object is :", course.nextCourse);
console.log("The nested fifth object is :", course.nextCourse.fifth);


let courses = ""
for (let x in course) {
    courses += course[x] + ", ";
    console.log(courses);

}

const person = {
    name: "John",
    age: 30,
    city: "New York"
};
console.log(person);

let newObj = Object.values(person)
console.log(newObj);









