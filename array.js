let arr = [1, 2, 3, 4]
 //Index   0, 1, 2, 3
//  arr[0]= 344;
// console.log(arr, typeof arr)
// console.log(arr.length)
// console.log(arr[0])

console.log(arr.toString())
console.log(arr.join(" and "))
 
let a1 = [1, 2, 3]
let a2 = [4, 5, 6]
let a3 = [9, 8, 7]

console.log(a1.concat(a2, a3)) // this does not change the original array
console.log(a1)

let a = [7, 6, 9, 8]
// console.log(a.sort())
// console.log(a.splice(0, 2))
console.log(a.splice(0, 2, 345, 456))
console.log(a)
console.log(a.slice(2))
console.log(a.slice(0, 2,))