// Task 1: Countdown using setInterval

console.log("Task 1: Countdown");

let count = 5;

const countdown = setInterval(() => {

    console.log(count);

    count--;

    if (count === 0) {
        console.log(count);
        clearInterval(countdown);
        console.log("Countdown completed!");
    }

}, 1000);


// Task 2: Delay Function using Promise

console.log("\nTask 2: Delay Function");

function delay(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

async function runDelay() {
    console.log("Waiting for 2 seconds...");

    await delay(2000);

    console.log("2 seconds completed!");
}

runDelay();


// Task 3: Promise.allSettled

console.log("\nTask 3: Promise.allSettled");

const task1 = Promise.resolve("Task 1 completed");

const task2 = Promise.reject(new Error("Task 2 failed"));

const task3 = Promise.resolve("Task 3 completed");

Promise.allSettled([task1, task2, task3])
    .then(results => {

        results.forEach((result, index) => {

            console.log(
                `Task ${index + 1}:`,
                result.status
            );

        });

    });