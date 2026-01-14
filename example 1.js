// let person = prompt("Please enter your name", "Harry Potter");

// if(person != null) {
//     document.getElementById("demo").innerHTML =
//     "Hello" + person + "! How are you today?";
// } this is used with html file
let random = Math.random()
let a = prompt("Enter your first number")
let b = prompt("Enter your second number")
let c = prompt("Enter your operation")

let obj = {
    "+": "-",
    "*": "+",
    "-": "/",
    "/": "*",
}

console.log(random)
if(random > 0.1){
alert(`the result is ${eval(`${a} ${c} ${b}`)}`)
}

else{
    c= obj[c]
}
// const readlineSync = require('readline-sync');

// let number1 = readlineSync.question('Please enter your number: ', {
//     defaultInput: '23'
// });
// console.log(` ${number1}`);


// let number2 = readlineSync.question('Please enter your number: ', {
//     defaultInput: '23'
// });
// console.log(` ${number2}`); this is used with node files


