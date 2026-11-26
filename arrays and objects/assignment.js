let book = {
    title: "The Wood",
    author: "J.J Camline",
    pages : "110"
}

// Q2
var multi = {
    Strings : "String",
    number : 123,
    boolean : true
};

// Q3
const person = {
    namee : "Jamie",
    age : 20,
    isLanester: true,
    hobbiew: ["Drinking, Politics"],
    address: {
        city: "KingsLanding",
        location : "South"
    },
}

// Q4
var six = {
    word: "String",
    number: 12345,
    isTrue: false,
    array: [1,"Two",true],
    nestedObject: {
        obj1: "This is object number one",
        obj2: "This is object number two"
    },
    greet: function () {
        return "Hello" + six.word;
        // this.word
    }

}
console.log(six.greet())


// Q5
const studetn = {
    name: "Student 1",
    greeting : function(){
        return "Welcome " + studetn.name;
    } 
}
console.log(studetn.greeting())


// Section 2
// Q1

var info = {
    name: "Rahul",
    age: 20,
    city: "Delhi"
}

// Q2
const product = {
    name:"Sonata",
    price: 400,
    isAvailable : true
}

// Q3
// it allows us to use variables in combined form.

// Q4
let student = {
    name:"Student 1",
    age:17,
    class:11,
};
let bookk = {
    title: "Title 1",
    author: "Name",
    index: "First page",
};
console.log(student.name);
console.log(bookk.title)

// Q5
const carr = {
    brand: "Maybach",
    model: "S-class",
    style: "Royal-Comfy",
    color: "Golden-greyish",
    price: 4+  " crore"
}
console.log(carr.price)


// Section 3
// Q1

// let studentt = {
//     name: "Student 1",
//     age: 18,
//     class: 11,
//     subject: "Computer Science"
// };

// console.log(studentt);

// Q2

// Q3

let car = function(brand, model) {
    return {
        brand: brand,
        model: model
    };
};

let car1 = car("Mercedes", "S-Class");
let car2 = car("BMW", "M5");

console.log(car1);
console.log(car2);

// Q4
let employee = {
    name : "Name 2",
    task : "Task 1",
};

// 
let employe = function(namee , taskk) {
    return{
        namee: namee,
        taskk: taskk
    };
};
let emp1 = employe("Name 1" , "Task 1")
console.log(emp1)

// Q5
function sttudent(name, age, marks) {
    this.name = name;
    this.age = age;
    this.marks = marks;
}

const student1 = new sttudent("Priya", 18, 90);
const student2 = new sttudent("John", 19, 87);

console.log(student1);
console.log(student2);


// Section 4 
// Q1
let persin = {
    name:"William",
    age:24,
    "to be accessed":"accesible"
}
console.log(persin.name)
console.log(persin.age)


// Q2
console.log(persin["to be accessed"])

// Q3
let variableName = "name";
console.log(persin[variableName])


// Q4
let property = {
    prop1:"1st prop",
    prop2:"2nd prop",
    prop3:"3rd prop",
    prop4:"4th prop",
    prop5:"5th prop"
}