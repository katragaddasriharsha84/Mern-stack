// b. Write a program to understand function parameter and return types. 

// Function to add two numbers and return a number
function add(a: number, b: number): number 
{
    return a + b;
}

// Function to greet a user and return a string
function greet(name: string): string 
{
    return `Hello, ${name}! Welcome to TypeScript.`;
}

// Function with no return value (void type)
function logMessage(message: string): void 
{
    console.log(`Log: ${message}`);
}

// Function with optional parameter
function multiply(a: number, b?: number): number 
{
    if (b !== undefined) {
        return a * b;
    }
    return a * a; // if only one parameter is provided
}

// Function with default parameter
function divide(a: number, b: number = 1): number 
{
    return a / b;
}

// Testing the functions
console.log("Addition:", add(5, 3));                 // Output: 8
console.log("Greeting:", greet("Harsha"));         // Output: Hello, Raghuram! Welcome to TypeScript.
logMessage("This is a simple log.");                 // Output: Log: This is a simple log.
console.log("Multiply with two params:", multiply(4, 2)); // Output: 8
console.log("Multiply with one param:", multiply(5));     // Output: 25
console.log("Divide with default param:", divide(10));    // Output: 10
console.log("Divide with both params:", divide(10, 2));   // Output: 5
