
function findLargest(numbers: number[]): number | null {
    if (numbers.length === 0) {
        return null;
    }

    let largest: number = numbers[0] ?? 0;

    for (let i = 1; i < numbers.length; i++) {
        const current = numbers[i];

        if (current !== undefined && current > largest) {
            largest = current;
        }
    }

    return largest;
}

const arr1: number[] = [10, 45, 20, 89, 30];
const arr2: number[] = [-5, -2, -10];
const arr3: number[] = [];

console.log("Largest number:", findLargest(arr1));
console.log("Largest number:", findLargest(arr2));
console.log("Largest number:", findLargest(arr3));
