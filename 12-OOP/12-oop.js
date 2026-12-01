// Task 1: Shape, Circle and Rectangle

class Shape {
    area() {
        return 0;
    }
}

class Circle extends Shape {
    constructor(radius) {
        super();
        this.radius = radius;
    }

    area() {
        return Math.PI * this.radius * this.radius;
    }
}

class Rectangle extends Shape {
    constructor(length, width) {
        super();
        this.length = length;
        this.width = width;
    }

    area() {
        return this.length * this.width;
    }
}

const circle = new Circle(5);
const rectangle = new Rectangle(10, 5);

console.log("Circle Area:", circle.area().toFixed(2));
console.log("Rectangle Area:", rectangle.area());

// Task 2: Library Class

class Library {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        this.books.push(book);
    }

    removeBook(book) {
        this.books = this.books.filter(b => b !== book);
    }

    listBooks() {
        console.log("Books in Library:", this.books);
    }
}

const library = new Library();

library.addBook("JavaScript Basics");
library.addBook("Python Programming");
library.addBook("Data Structures");

library.listBooks();

library.removeBook("Python Programming");

library.listBooks();

// Task 3: Bank Account with Private PIN

class BankAccount {
    #pin;

    constructor(pin) {
        this.#pin = pin;
    }

    verifyPin(inputPin) {
        return this.#pin === inputPin;
    }
}

const account = new BankAccount(1234);

console.log("Correct PIN:", account.verifyPin(1234));
console.log("Incorrect PIN:", account.verifyPin(9999));