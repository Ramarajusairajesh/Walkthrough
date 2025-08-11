"use strict";
// Example TypeScript code - Reference for learners
Object.defineProperty(exports, "__esModule", { value: true });
exports.add = void 0;
exports.greet = greet;
// 1. Basic Types
let message = "Hello, TypeScript!";
let count = 42;
let isComplete = false;
// 2. Arrays
let numbers = [1, 2, 3, 4, 5];
let fruits = ["apple", "banana", "orange"];
const user = {
    name: "Alice",
    age: 30,
};
// 4. Functions
function greet(name) {
    return `Hello, ${name}!`;
}
// Arrow function with types
const add = (a, b) => a + b;
exports.add = add;
let userId = "user123";
userId = 456; // Also valid
// 6. Classes
class Animal {
    constructor(name) {
        this.name = name;
    }
    speak() {
        console.log(`${this.name} makes a sound`);
    }
}
// 7. Generics
function identity(arg) {
    return arg;
}
let output = identity("hello");
let numberOutput = identity(123);
exports.default = Animal;
// This file demonstrates key TypeScript concepts
// that are covered in the CLI game!
//# sourceMappingURL=examples.js.map