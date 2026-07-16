// Arrow function with optional parameter
const greet = (name?: string): string => {
    return name ? `Hello, ${name}!` : "Hello, Guest!";
};

// Arrow function with default parameter
const calculateArea = (length: number, width: number = 10): number => {
    return length * width;
};

// Arrow function with rest parameters
//It allows the function to take any number of numeric arguments.
//These arguments are collected into an array called numbers.
//The : number[] means it is an array of numbers.
const sumAll = (...numbers: number[]): number => {
    return numbers.reduce((total, num) => total + num, 0);
};


// Arrow function returning an object
const createUser = (id: number, name: string = "Anonymous") => ({
    userId: id,
    username: name
});

// Testing the functions
console.log("Greeting (with name):", greet("Harsha"));     // Hello, Raghuram!
console.log("Greeting (without name):", greet());            // Hello, Guest!
console.log("Area (with both params):", calculateArea(5, 4)); // 20
console.log("Area (with default width):", calculateArea(7)); // 70
console.log("Sum of numbers:", sumAll(1, 2, 3, 4, 5));       // 15
console.log("User object:", createUser(101, "John"));        // { userId: 101, username: "John" }
console.log("User with default name:", createUser(102));     // { userId: 102, username: "Anonymous" }

