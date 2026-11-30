// Task 1: Bank Account Closure

function bankAccount() {
    let balance = 0;

    return {
        deposit: function (amount) {
            balance += amount;
            console.log("Deposited:", amount);
        },

        withdraw: function (amount) {
            if (amount <= balance) {
                balance -= amount;
                console.log("Withdrawn:", amount);
            } else {
                console.log("Insufficient balance");
            }
        },

        balance: function () {
            return balance;
        }
    };
}

const account = bankAccount();

account.deposit(1000);
account.withdraw(300);
console.log("Current Balance:", account.balance());

// Task 2: Function That Can Be Called Only Once

function once(fn) {
    let called = false;

    return function () {
        if (!called) {
            called = true;
            return fn();
        } else {
            console.log("Function already called!");
        }
    };
}

const greetOnce = once(function () {
    console.log("Hello! Welcome.");
});

greetOnce();
greetOnce();

// Task 3: setTimeout with var

for (var i = 1; i <= 3; i++) {
    setTimeout(function () {
        console.log("var:", i);
    }, 1000);
}

// setTimeout with let

for (let j = 1; j <= 3; j++) {
    setTimeout(function () {
        console.log("let:", j);
    }, 1000);
}