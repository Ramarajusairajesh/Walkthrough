// Example TypeScript code - Reference for learners

// 1. Basic Types
let message: string = "Hello, TypeScript!";
let count: number = 42;
let isComplete: boolean = false;

// 2. Arrays
let numbers: number[] = [1, 2, 3, 4, 5];
let fruits: Array<string> = ["apple", "banana", "orange"];

// 3. Objects and Interfaces
interface User {
  name: string;
  age: number;
  email?: string; // Optional property
}

const user: User = {
  name: "Alice",
  age: 30,
};

// 4. Functions
function greet(name: string): string {
  return `Hello, ${name}!`;
}

// Arrow function with types
const add = (a: number, b: number): number => a + b;

// 5. Union Types
type ID = string | number;
let userId: ID = "user123";
userId = 456; // Also valid

// 6. Classes
class Animal {
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  public speak(): void {
    console.log(`${this.name} makes a sound`);
  }
}

// 7. Generics
function identity<T>(arg: T): T {
  return arg;
}

let output = identity<string>("hello");
let numberOutput = identity<number>(123);

// 8. Type Aliases
type Point = {
  x: number;
  y: number;
};

type EventHandler = (event: string) => void;

// 9. Utility Types
interface Todo {
  title: string;
  description: string;
  completed: boolean;
}

// Make all properties optional
type PartialTodo = Partial<Todo>;

// Pick specific properties
type TodoPreview = Pick<Todo, "title" | "completed">;

// 10. Modules
export { User, greet, add };
export default Animal;

// This file demonstrates key TypeScript concepts
// that are covered in the CLI game!
