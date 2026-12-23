
console.log("\nQ3: Intentional TypeScript Errors");

// ERROR 1: Wrong data type
let age: number = "twenty";

// tsc error:
// Type 'string' is not assignable to type 'number'.


// ERROR 2: Missing required property
interface Student {
    name: string;
    marks: number;
}

const student: Student = {
    name: "Hema"
};

// tsc error:
// Property 'marks' is missing in type
// '{ name: string; }' but required in type 'Student'.


// ERROR 3: Wrong function argument
function add(a: number, b: number): number {
    return a + b;
}

add(10, "20");

// tsc error:
// Argument of type 'string' is not assignable
// to parameter of type 'number'.
