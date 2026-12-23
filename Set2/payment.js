function describe(payment) {
    switch (payment.type) {
        case "cash":
            return "Payment made using Cash";
        case "card":
            return `Payment made using Card ending in ${payment.last4}`;
        case "upi":
            return `Payment made using UPI ID: ${payment.upiId}`;
    }
}
// Creating payment examples
const p1 = { type: "cash" };
const p2 = {
    type: "card",
    last4: "1234"
};
const p3 = {
    type: "upi",
    upiId: "hema@okaxis"
};
// Displaying payment descriptions
console.log(describe(p1));
console.log(describe(p2));
console.log(describe(p3));
export {};
