
interface Student {
    name: string;
    marks: number;
    email?: string;
}

const students: Student[] = [
    {
        name: "Hema",
        marks: 92,
        email: "hema@gmail.com"
    },
    {
        name: "Ravi",
        marks: 85
    },
    {
        name: "Priya",
        marks: 96,
        email: "priya@gmail.com"
    }
];

let topper: Student | undefined = students[0];

for (let i = 1; i < students.length; i++) {
    const current = students[i];

    if (current !== undefined &&
        topper !== undefined &&
        current.marks > topper.marks) {
        topper = current;
    }
}

if (topper !== undefined) {
    console.log("Topper Details:");
    console.log("Name:", topper.name);
    console.log("Marks:", topper.marks);
    console.log("Email:", topper.email ?? "Not provided");
}
