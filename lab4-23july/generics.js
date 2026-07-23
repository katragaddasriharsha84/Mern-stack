"use strict";
let numberBox = { value: 42 };
let stringBox = { value: "Hello, TypeScript" };
console.log("Number Box:", numberBox.value);
console.log("String Box:", stringBox.value);
function identity(arg) {
    return arg;
}
console.log("Identity (number):", identity(100));
console.log("Identity (string):", identity("Generic Function"));
function merge(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
const mergedObj = merge({ name: "Alice" }, { age: 30 });
console.log("Merged Object:", mergedObj);
