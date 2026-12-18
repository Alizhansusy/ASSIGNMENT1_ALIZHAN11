const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.on("close", () => process.stdin.destroy());

let calls = 0;

function digitSum(n, b) {
    calls++;
    if (n === 0) return 0;
    return n % b + digitSum(Math.floor(n / b), b);
}

rl.question("", (line) => {
    const input = line.trim().split(/\s+/).map(Number);
    const n = input[0];
    const b = input[1];

    if (input.length !== 2 || !Number.isSafeInteger(n) || !Number.isSafeInteger(b) || b < 2) {
        console.log("Invalid input.");
    } else {
        console.log(digitSum(Math.abs(n), b));
        console.log("Calls:", calls);
    }
    rl.close();
});
rl.on("close", () => process.stdin.destroy());
