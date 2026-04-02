/**
 * Function and Type
 */

// Normal function with type
function addNumber(a: number, b: number): number {
    return a + b
}

console.log("Addition:", addNumber(10, 20))

// Arrow function with type
const subNumber = (a: number, b: number): number => {
    return a - b
}

console.log("Subtraction:", subNumber(10, 20))

// By type inference
const divideNumber = function (a: number, b: number) {
    // Type is inferer automatically by TS
    // inference - Which is clear by evidence
    return a / b
}

console.log("Division:", divideNumber(20, 10))

// Optional param
const greetUser = function (name: string, greeting?: string): void {
    console.log(`${greeting ?? "Hello"}, ${name}`);
}

greetUser("Akshay", "Good Morining")
greetUser("Akshay",)

// Default param
const gradeXStudent = function (name: string, grade: string = "X") {
    console.log(`${name} is in grade ${grade}`)
}

gradeXStudent("Nanda")
gradeXStudent("Nandini", "V")

// Generics - Function: These are used for reusability as any will lead to issues related to TS not recognising the type and duplication will make it redundant

function getFirstElement<T>(arr: T[]): T | undefined {
    return arr[0]
}

getFirstElement([1, 2, 3])        // T = number, returns number
getFirstElement(["a", "b", "c"]) // T = string, returns string

/**
 * Objects, interface and types
 */

// Inline object typing
function printUser(user: { name: string, age: number }) {
    return user.name
}

console.log(printUser({ name: "Sam", age: 10 }))

// Basic interface
interface humanInterface {
    name: string,
    age?: number,
    readonly id: number
}

interface habbits {
    goodHabbit: string[]
}

// Creating an object with the pre-defined interface
const personObject: humanInterface = {
    name: "Sumanraj",
    id: 123445 // This is the only time we can set readonly
}

// Extending the interface
interface habbitInfo extends habbits {
    badHabbit: string[]
}

// Using type to create a new interface with union of two interfaces
type newHumanInterface = humanInterface & habbitInfo;

// Creating a new object with new union interface
const newPerson: newHumanInterface = {
    id: 12345,
    name: "Antonio",
    goodHabbit: ["reading", "walking"],
    badHabbit: ["procrastination", "overthinking"]
}