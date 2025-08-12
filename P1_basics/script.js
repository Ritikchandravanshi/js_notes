// const user = {
//   name: "Alice",
//   age: 30
// };

// Object.freeze(user);

// user.age = 31; // This change will be ignored in non-strict mode, or throw an error in strict mode.
// user.city = "New York"; // This addition will be ignored in non-strict mode, or throw an error in strict mode.
// delete user.name; // This deletion will be ignored in non-strict mode, or throw an error in strict mode.

// console.log(user); // Output: { name: "Alice", age: 30 }

// updation is allowed in js objects which are const but hamne yah object.freeze use kar liya h toh vo strict mode m ban diya ab updation bhi ni kar sakte app 

// let a = 9007199254740991n; // BigInt literal

// console.log(a); // Output: 9007199254740991n

// a = a + 1n; // BigInt addition add karte time bhi n lagna h 
// console.log(a); // Output: 9007199254740992n     

//type coercion
//jisme ek type ko dusre type m convert karte h

// 1 + "1"; // String concatenation

//truthy and falsy values
// 0 false "" null undefined NaN document.all false hote h tirck to check !!
// baaki sab truthy hote h

// first class  functions
// functions ko ki value ki tarah treat kiya jata h
// functions can be assigned to variables, passed as arguments, and returned from other functions

// let abcd = function(VAL) {
// VAL();
// }

// abcd(function() {
// console.log("Hello from the function!"); // This function can be passed as an argument
// });

//higher order functions jese ki abcs hof h or Val ek first class function hai
// functions that take other functions as arguments or return functions 

//one more example 

// let abc = function(VAL) {
//   return function() {
//     console.log("Hello from abc k andar se !");
//   };
// }

// abc()(); // This will call the inner function returned by abc

// let shery = (function(){
// let score = 0; 
// return {
//       getScore : function(){
//         console.log(score)
//       },
      
//       setScore : function(newScore) {
//         score = newScore;
//       }
// };
// })();

// function discountCalculate(discount){

//   return function(price){
//     return price - (price * discount / 100);
//   };
// }

// // Example usage:
// let tenPercentDiscount = discountCalculate(10); // Create a 10% discount function
// let twentyPercentDiscount = discountCalculate(20); // Create a 20% discount function

// console.log(tenPercentDiscount(100)); // Output: 90
// console.log(twentyPercentDiscount(100)); // Output: 80


//**********array **************/

// let arr = [1, 2, 3, 4, 5];

//splice method  it will change the original array
// arr.splice(start, deleteCount, item1, item2, ...)

// arr.splice(3 , 1);
// console.log(arr); // Output: [1, 2, 3, 5] 


// let newarr = arr.slice(1, 3); // This will create a new array with elements from index 1 to 2 (3 is not included)
// console.log(newarr); // Output: [2, 3]

//shift method
//shift() method removes the first element from an array and returns that removed element.
//unshift method
//unshift() method adds one or more elements to the beginning of an array and returns the

// arr.sort((a , b)=>{
//   return b-a ;
// })
// console.log(arr); // Output: [5, 4, 3, 2, 1]


// arr.forEach((element) => {
   
//   console.log(element * 2); // This will log each element of the array doses not change the original array
// })

// arr.forEach((element, index) => {
//  arr[index] = element * 2; // This will modify the original array
// })

//map method 
//map jab use hoga jab apko ek naya array chahiye hoga jo ki original array se kuch changes ke sath ho

//map ate hi ek blank array bana lena diamag m 

//map jab use karna h jab koysa esa case bane jissme ek naya array banne or usme kuch value hi rakhni ho original array m se 

// let  arr1 = arr.map((element) => {

//   return 12;
// })
// console.log(arr1); // Output: [12, 12, 12, 12, 12]

// let  arr1 = arr.map((element) => {

// if(element % 2 === 0) {
 // If the element is even or baki m undefined ayega 
//   return element;
// }
// })
// console.log(arr1); // Output: [12, 12, 12, 12, 12]
// const users = [
//   { name: "Ravi", age: 22, active: true },
//   { name: "Priya", age: 30, active: false },
//   { name: "Aman", age: 19, active: true },
//   { name: "Neha", age: 25, active: false },
// ];
// const names = users.map(user => user.name);

// console.log(names); // ["Ravi", "Priya", "Aman", "Neha"]



//filter method use jab kare jab kuch value select karni h 
//smaller than orginal array 
//return array of selecte // elements


// const activeUsers = users.filter(user => user.active);

// console.log(activeUsers);
 /*
[
  { name: "Ravi", age: 22, active: true },
  { name: "Aman", age: 19, active: true }
]
*/


// let  arr = [1, 2, 3, 4, 5];

//reduce method use jab kare jab apko ek single value chahiye ho array se
//reduce method takes a callback function and an initial value as arguments
// The callback function takes two parameters: the accumulator and the current value

// let sum = arr.reduce((accumulator, currentValue) => {

//   return accumulator + currentValue;
// }, 0); // Initial value is 0 sum = 15


// let arr= [
//   { name: "Ravi", age: 22, active: true },
//   { name: "Priya", age: 30, active: false },
//   { name: "Aman", age: 19, active: true },
//   { name: "Neha", age: 25, active: false }, 
// ]

// let ans = arr.find((val)=>{
//   return val.age > 25
// })  // haa ye first element return karega jo condition ko satisfy karega
// console.log(ans); // Output: { name: "Priya", age: 30,

//some 

// let arr = [1, 2, 3, 4, 5];

// let ans = arr.some((val) => {
//   return val > 3
// })
// }) // ye true return karega kyuki koi bhi element 3 se bada hai
// console.log(ans); // Output: true check at least one element satisfies the condition

// arr.every((val) => {
//   return val > 3
// })  // agar sabhi element condition ko satisfy karega toh true return karega
// console.log(ans); // Output: false check if all elements satisfy the condition


//rest opeator

// function sum(...args) {
//   let total = 0;
//   for (let num of args) {
//     total += num;
//   }
//   return total;
// }

// sum(1, 2, 3, 4, 5); // Output: 15


//spread operator

// let arr = [1, 2, 3];

// let arr1 = [...arr]; // This creates a shallow copy of arr
// //now if we change arr1 it will not affect arr
// arr1.push(4); // Adding an element to arr1  
// console.log(arr); // Output: [1, 2, 3]
// console.log(arr1); // Output: [1, 2, 3, 4]




// let uniqueFruits = [...new Set(fruits)]; // This will create a new array with unique elements
// console.log(uniqueFruits); // Output: ["Apple", "Banana", "Cherry"]

// const fruits = ["banana", "apple", "orange", "apple", "grapes"];

// const updatedFruits = fruits.map(fruit => {
//   return fruit === "apple" ? "ritik" : fruit;
// });

// console.log(updatedFruits);
// ➤ ["banana", "ritik", "orange", "ritik", "grapes"]
// This code replaces all occurrences of "apple" with "ritik" in the fruits array


// const nums = [1, 2, 3, 4];

// let ans = nums.map((num) => {
//   return num * 2;
// })

// let user = {
//   name : "Alice",
//   age : 30,
//   id : 1,
//   address : {
//     city: "New York",
//     country: "USA"
//   }
// }

// for (let key in user) {
//   console.log(key ,user[key]); // This will log each key-value pair in the user object
// }

// let obj1 = {...user};

// obj1.name = "Bob"; // Changing the name in the copied object
// console.log(user); // Output: Alice (original object remains unchanged)
// console.log(obj1); // Output: Bob (copied object reflects the change)

//but in deep clone nsted  object does change in orignal aslo 

// obj1.address.city = "Los Angeles"; // Changing the city in the copied object
// console.log(user); // Output: Los Angeles (original object also reflects the change)

// solution

// let obj1 =  JSON.parse(JSON.stringify(user)); // Deep clone using JSON methods

// obj1.address.city = "Los Angeles"; // Changing the city in the copied object
// console.log(user); // Output: New York (original object remains unchanged)
// console.log(obj1); // Output: Los Angeles (copied object reflects the change)

// agar koy si proper nahi h or access kar rahe h toh error na aye isliye ?. use karte h

// console.log(user?.addresses?.city); // This will safely access the city property, returning undefined if any part is undefined


// let role = "admin";
// let key = "name";
// let user = {
//   name : "Alice",
//   age : 30,
//   id : 1,
//   address : {
//     city: "New York",
//     country: "USA"
//   },
//   [role]: "harsh" // Dynamic property name using a variable
// }
// user[key] = "Ritik"; // Dynamic property assignment using a variable

// let user = {
// "first-name" : "RITIK",
// city : "Delhi",
// age : 20,
// }
// 
// let {"first-name": firstName} = user; // Destructuring with a custom key name
// console.log(firstName); // Output: RITIK

//  Object.entries(user).forEach((element) => {
//   console.log(`${element[0]} : ${element[1]}`); // This will log each key-value pair in the user object
// });

// Object.entries(user);
// const words = ["I", "love", "JavaScript"];
// const sentence = words.reduce((a, b) => a + " " + b); // "I love JavaScript"
// console.log(sentence); // Output: "I love JavaScript"