interface User {
    name: string;
    age: number;
    email?: string;
}
declare function greet(name: string): string;
declare const add: (a: number, b: number) => number;
declare class Animal {
    private name;
    constructor(name: string);
    speak(): void;
}
export { User, greet, add };
export default Animal;
//# sourceMappingURL=examples.d.ts.map