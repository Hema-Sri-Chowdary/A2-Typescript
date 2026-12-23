
type Payment =
    | { type: "cash" }
    | { type: "card"; last4: string }
    | { type: "upi"; upiId: string };

function describe(payment: Payment): string {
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
const p1: Payment = { type: "cash" };

const p2: Payment = {
    type: "card",
    last4: "1234"
};

const p3: Payment = {
    type: "upi",
    upiId: "hema@okaxis"
};

// Displaying payment descriptions
console.log(describe(p1));
console.log(describe(p2));
console.log(describe(p3));

export {};
