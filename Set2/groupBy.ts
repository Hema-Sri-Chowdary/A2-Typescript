
function groupBy<T, K extends PropertyKey>(
    items: T[],
    keyFunction: (item: T) => K
): Record<K, T[]> {

    const groups = Object.create(null) as Record<K, T[]>;

    for (const item of items) {
        const key = keyFunction(item);

        if (groups[key]) {
            groups[key].push(item);
        } else {
            groups[key] = [item];
        }
    }

    return groups;
}

// Example 1: Group numbers by even and odd

const numbers = [1, 2, 3, 4, 5, 6];

const result = groupBy(numbers, (num) =>
    num % 2 === 0 ? "Even" : "Odd"
);

console.log("Grouped Numbers:", result);

// Example 2: Group students by department

const employees = [
    { name: "Hema", department: "IT" },
    { name: "Ravi", department: "HR" },
    { name: "Priya", department: "IT" },
    { name: "Arun", department: "HR" }
];

const groupedEmployees = groupBy(
    employees,
    (emp) => emp.department
);

console.log("Grouped Employees:", groupedEmployees);

export {};
