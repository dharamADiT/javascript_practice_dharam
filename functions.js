function nice(name) {
  console.log("Hey " + name + " it's me");
  console.log("Hey " + name + " it was great to see you today");
  console.log("Hey " + name + " Today is such a nice day");
  console.log(
    "Hey " + name + " Hope we come across each other more in the future"
  );
}

nice("rohan");

nice("abhi");

// console.log("Hey Smita it's me!!");
// console.log("Hey Smita it was great to see you today");
// console.log("Hey Smita Today is such a nice day");
// console.log("Hey Smita Hope we come across each other more in the future")

function sum(a, b, c = 3) {
  // console.log(a + b)
  return a + b + c;
}

result1 = sum(3, 5);
result2 = sum(8, 5);
result3 = sum(9, 5, 1);

console.log("the sum of these number is: ", result1);
console.log("the sum of these number is: ", result2);
console.log("the sum of these number is: ", result3);


const func1 = (x)=>{
    console.log("I am an arrow fuction", x)
}

func1(34);
func1(56);
func1(67);