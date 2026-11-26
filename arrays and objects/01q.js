// creating an array

// METHOD 1 
// using square brackets

// METHOD 2 
// using the array constructor
// usme humko new keyword aur array keyword ka use krna padega
let student=new Array("mona","danny","chetan","monty","siya");
console.log(student);
console.log(student[0]);
console.log(student[4]);
console.log(student.length);
console.log(student.indexOf("mona"));
console.log(student.indexOf("manvi"));

let students=["rahul","david","chetan","sam","riya"];
for(let   i=0;i<=students.length-1;i++){
    console.log(i);        
}
let j=0;
while (j<=students.length-1) {
    console.log(students[j]);
    j++;
}