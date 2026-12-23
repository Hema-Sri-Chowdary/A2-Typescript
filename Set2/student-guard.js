// Creating a type guard
function isStudent(value) {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    const obj = value;
    return (typeof obj.name === "string" &&
        typeof obj.marks === "number" &&
        (!("email" in obj) || typeof obj.email === "string"));
}
// Good JSON
const goodJSON = `{
    "name": "Hema",
    "marks": 95,
    "email": "hema@gmail.com"
}`;
// Bad JSON
const badJSON = `{
    "name": "Ravi",
    "marks": "eighty"
}`;
// Convert JSON strings into JavaScript objects
const goodData = JSON.parse(goodJSON);
const badData = JSON.parse(badJSON);
// Testing the type guard
console.log("Good JSON:", isStudent(goodData));
console.log("Bad JSON:", isStudent(badData));
// Access student properties safely
if (isStudent(goodData)) {
    console.log("Student Name:", goodData.name);
    console.log("Student Marks:", goodData.marks);
}
export {};
