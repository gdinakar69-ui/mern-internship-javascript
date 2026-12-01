// Task 1: Book Object

const book = {
    title: "Atomic Habits",
    author: "James Clear",
    year: 2018,

    summary: function () {
        return `${this.title} was written by ${this.author} in ${this.year}.`;
    }
};

console.log(book.summary());

// Task 2: Character Frequency

const word = "javascript";
const frequency = {};

for (let char of word) {
    if (frequency[char]) {
        frequency[char]++;
    } else {
        frequency[char] = 1;
    }
}

console.log("Character Frequency:", frequency);

// Task 3: Group Employees by Department

const employees = [
    { name: "Arun", department: "IT" },
    { name: "Divya", department: "HR" },
    { name: "Kumar", department: "IT" },
    { name: "Priya", department: "Finance" },
    { name: "Ravi", department: "HR" }
];

const groupedEmployees = {};

for (let employee of employees) {
    const department = employee.department;

    if (!groupedEmployees[department]) {
        groupedEmployees[department] = [];
    }

    groupedEmployees[department].push(employee.name);
}

console.log("Employees Grouped by Department:");
console.log(groupedEmployees);