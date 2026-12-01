// Task 1: Second Largest Number

const numbers = [10, 25, 40, 15, 30];

const uniqueNumbers = [...new Set(numbers)];
uniqueNumbers.sort((a, b) => b - a);

console.log("Second Largest:", uniqueNumbers[1]);

// Task 2: Remove Duplicate Values

const values = [10, 20, 10, 30, 20, 40, 30];

const uniqueValues = [...new Set(values)];

console.log("Original Array:", values);
console.log("Array Without Duplicates:", uniqueValues);

// Task 3: Students Scoring Above 60

const students = [
    { name: "Arun", marks: 75 },
    { name: "Divya", marks: 55 },
    { name: "Kumar", marks: 85 },
    { name: "Priya", marks: 60 },
    { name: "Ravi", marks: 45 }
];

const qualifiedStudents = students.filter(student => student.marks > 60);

console.log("Students scoring above 60:");

qualifiedStudents.forEach(student => {
    console.log(student.name);
});