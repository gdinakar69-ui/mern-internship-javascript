// Task 1: Prime Number Check

function isPrime(number) {
    if (number <= 1) {
        return false;
    }

    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            return false;
        }
    }

    return true;
}

console.log("Is 7 prime?", isPrime(7));
console.log("Is 10 prime?", isPrime(10));

// Task 2: Largest of Any Number of Arguments

const findLargest = (...numbers) => {
    return Math.max(...numbers);
};

console.log("Largest:", findLargest(10, 25, 5, 40, 15));

// Task 3: Fibonacci Number Using Recursion

function fibonacci(n) {
    if (n <= 1) {
        return n;
    }

    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log("Fibonacci number:", fibonacci(7));