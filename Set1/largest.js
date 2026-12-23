"use strict";
function findLargest(numbers) {
    if (numbers.length === 0) {
        return null;
    }
    let largest = numbers[0] ?? 0;
    for (let i = 1; i < numbers.length; i++) {
        const current = numbers[i];
        if (current !== undefined && current > largest) {
            largest = current;
        }
    }
    return largest;
}
const arr1 = [10, 45, 20, 89, 30];
const arr2 = [-5, -2, -10];
const arr3 = [];
console.log("Largest number:", findLargest(arr1));
console.log("Largest number:", findLargest(arr2));
console.log("Largest number:", findLargest(arr3));
