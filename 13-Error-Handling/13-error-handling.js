// Task 1: Safe Divide Function

function safeDivide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
}

try {
    console.log("Division Result:", safeDivide(20, 5));
    console.log("Division Result:", safeDivide(10, 0));
} catch (error) {
    console.log("Error:", error.message);
}


// Task 2: Email Validation using Custom Error

class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

function validateEmail(email) {
    if (!email.includes("@")) {
        throw new ValidationError("Email must contain @ symbol");
    }

    return "Valid Email";
}

try {
    console.log(validateEmail("dinakar@gmail.com"));
    console.log(validateEmail("dinakargmail.com"));
} catch (error) {
    console.log(`${error.name}: ${error.message}`);
}


// Task 3: Debugging using Breakpoints

let total = 0;

for (let i = 1; i <= 5; i++) {
    total = total + i;

    console.log("i:", i, "Total:", total);
}
