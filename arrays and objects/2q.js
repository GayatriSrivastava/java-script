// create a array of 5 fruit  using for of loop
const fruitsName=["apple","pineapple","mango","pear","grapes"]
for (const eachName of fruitsName){
    console.log(eachName)
}
let len=fruitsName.push("orange");
console.log(fruitsName);
fruitsName.unshift("")