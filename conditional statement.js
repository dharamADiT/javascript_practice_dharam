// this tutorial runs on the terminal it does not have an html file linked

console.log("hey i am conditional tutorial");

let age = 1 ;

// let grace = 2;

// age += grace;

// console.log(age);
// console.log(age + grace);
// console.log(age - grace);
// console.log(age * grace);
// console.log(age / grace);
// console.log(age ** grace);
// console.log(age % grace);

/* i am a
 multiline
  comment*/

if(age == 18) {
  console.log("you can drive");
} 
else if(age == 0) {
  console.log("are you kidding");
}

else if(age == 1) {
  console.log("are you kidding me?");
}
else {
  console.log("you can not drive");
}


a= 6;
b= 8;
let c= a > b ? (a - b) : (b - a);

/*
translates to:
if(a>b
){
  let c= a-b;
}
  else{
  let c= b-a;
}
  */