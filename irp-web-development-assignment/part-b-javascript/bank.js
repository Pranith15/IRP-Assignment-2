"use strict";

// PART 1: Types & Coercion

// In "5" + 2, + performs string concatenation because one operand is a string.
// In "5" - 2, the numeric operator converts "5" to a number, producing 3.
// typeof null is "object" because null is a historical JavaScript type bug/legacy behavior.
function parseAmount(input) {
    if (input === null || input === undefined) {
        throw new Error("The amount is required.");
    }

    if (typeof input !== "string" && typeof input !== "number") {
        throw new Error("Invalid amount type.");
    }

    const normalizedInput = typeof input === "string" ? input.trim() : input;

    if (normalizedInput === "") {
        throw new Error("The amount cannot be blank.");
    }

    const amount = Number(normalizedInput);

    if (Number.isNaN(amount)) {
        throw new Error("The amount must be a valid number.");
    }

    if (amount <= 0) {
        throw new Error("The amount must be greater than zero.");
    }

    return amount;
}

const amountTests = ["500", " 250 ", "", "abc", null, undefined, "12.5.3", -10];

for (const testInput of amountTests) {
    try {
        const amount = parseAmount(testInput);
        console.log(amount);
    } catch (error) {
        console.log(error.message);
    }
}

// PART 2: Scoping & Hoisting

// const protects the permanent bank name; let allows the transaction counter to change.
const BANK_NAME = "JS National Bank";
let transactionCounter = 0;

console.log(BANK_NAME);

// HOISTING DEMO

// var declarations are created during execution-context setup, so reads return undefined.
console.log("var before declaration:", hoistedVar);
var hoistedVar = "Declared later";

// let is also hoisted, but remains uninitialized in the Temporal Dead Zone until its declaration.
try {
    console.log(uninitializedLet);
    let uninitializedLet = "Declared later";
} catch (error) {
    console.log(error.name + ": " + error.message);
}

// Function declarations are initialized during execution-context creation, so calls can precede them.
announce();

function announce() {
    console.log("Announcement: " + BANK_NAME);
}

// A var function expression is undefined before assignment, so calling it at that point throws TypeError.
try {
    notify();
} catch (error) {
    console.log(error.name + ": " + error.message);
}

var notify = function () {
    console.log("Notification sent.");
};

// Execution-context creation initializes declarations; execution then runs code line by line.

// The var loop shares one binding, which remains 3 after the callbacks begin running.
for (var i = 0; i < 3; i++) {
    setTimeout(function () {
        console.log("var loop:", i);
    }, 0);
}

// The let loop creates a new lexical binding for each iteration, preserving 0, 1, and 2.
for (let i = 0; i < 3; i++) {
    setTimeout(function () {
        console.log("let loop:", i);
    }, 0);
}

transactionCounter++;
