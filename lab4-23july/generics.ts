type Box<T> = { 
value: T; 
}; 
let numberBox: Box<number> = { value: 42 }; 
let stringBox: Box<string> = { value: "Hello, TypeScript" }; 
console.log("Number Box:", numberBox.value); 
console.log("String Box:", stringBox.value); 


function identity<T>(arg: T): T { 
return arg; 
} 
console.log("Identity (number):", identity<number>(100)); 
console.log("Identity (string):", identity("Generic Function")); 


function merge<T1, T2>(obj1: T1, obj2: T2): T1 & T2 { 
return { ...obj1, ...obj2 }; 
} 
const mergedObj = merge({ name: "Alice" }, { age: 30 }); 
console.log("Merged Object:", mergedObj); 
