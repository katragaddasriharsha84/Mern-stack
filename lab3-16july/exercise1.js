//Simple Types
let age = 25;
let name = "Harsha";
let isStudent = true;
//Array Type
let scores = [85, 90, 78];
//Tuple Type
let student = ["Harsha", 54];
//Enum Type
var Direction;
(function (Direction) {
    Direction[Direction["North"] = 0] = "North";
    Direction[Direction["South"] = 1] = "South";
    Direction[Direction["East"] = 2] = "East";
    Direction[Direction["West"] = 3] = "West";
})(Direction || (Direction = {}));
let dir = Direction.East;
// Special Types
// 1. any - can hold any type 
// any is a type that disables type checking
let randomValue = "Hello";
randomValue = 42;
randomValue = true;
// 2. unknown - like any, but safer
let unknownValue = "Possible string";
if (typeof unknownValue === "string") {
    console.log("unknownValue is a string");
}
// 3. void - used when a function returns nothing
function greet() {
    console.log("Hello, welcome!");
}
// 4. null and undefined
let u = undefined;
let n = null;
// 5. never - used for functions that never return
function throwError(message) {
    throw new Error(message);
}
//Output some values
console.log("Name:", name);
console.log("Age:", age);
console.log("Is Student:", isStudent);
console.log("Scores:", scores);
console.log("Student Tuple:", student);
console.log("Direction:", Direction[dir]);
console.log(dir);
greet();
export {};
