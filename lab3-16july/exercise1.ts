//Simple Types
let age: number = 25;
let name: string = "Harsha";
let isStudent: boolean = true;

//Array Type
let scores: number[] = [85, 90, 78];

//Tuple Type
let student: [string, number] = ["Harsha", 54];

//Enum Type
enum Direction {
    North,
    South,
    East,
    West
}
let dir: Direction = Direction.East;

// Special Types

// 1. any - can hold any type 
// any is a type that disables type checking
let randomValue: any = "Hello";
randomValue = 42;
randomValue = true;

// 2. unknown - like any, but safer
let unknownValue: unknown = "Possible string";
if (typeof unknownValue === "string") {
    console.log("unknownValue is a string");
}

// 3. void - used when a function returns nothing
function greet(): void {
    console.log("Hello, welcome!");
}

// 4. null and undefined
let u: undefined = undefined;
let n: null = null;

// 5. never - used for functions that never return
function throwError(message: string): never {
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

// Uncomment the next line to see `never` in action
// throwError("This is a fatal error!");
export {}

