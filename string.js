console.log("This is a string tutorial")
let a = "Harry";
console.log(a[0])
console.log(a[1])
console.log(a[2])
console.log(a[3])
console.log(a[4])

console.log(a.length)

let real_name = "smita"
let friend = "Vaibhav"
console.log("Her name is " + real_name + " and Her friend name is " + friend)

console.log(`Her name is ${real_name} and her friend name is ${friend}`)

let b = "shivam"

console.log(b.toUpperCase())
console.log(b.toLowerCase()) 
// this is a function that is why we need brackets to be in the code line


console.log(b.length) 
// this is nopt a function so we don't need brackets for it

console.log(b.slice(1,4))
//  here the upper limit is not taken in string
console.log(b.slice(1))
// in this 1 is considered index so all after the characters will be included

console.log(b.replace("sh", "77"))
// if we take a string like shivamsh and we want to replace sh then only first occurance will be changed

console.log(b.concat(a))
console.log(b.concat(a, "shivani"))

console.log(b)
// this shows strings are immutable

console.log(b.endsWith("harry"))
//  this returns whether that string endswith that term or not it gic\ves true or false accordingly



