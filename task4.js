const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.on("close", () => process.stdin.destroy());

let calls = 0;

function G(p, q, n) {
    calls++;
    if (n === 0) return p;
    if (n === 1) return q;
    return G(p, q, n - 1) + G(p, q, n - 2);
}

rl.question("", (line) => {
    let input = line.trim().replace(/[pqn]\s*=\s*/g, "").split(/\s+/).map(Number);
    let p = input[0];
    let q = input[1];
    let n = input[2];

    if (input.length !== 3 || !Number.isSafeInteger(p) || !Number.isSafeInteger(q) || !Number.isSafeInteger(n) || n < 0) {
        console.log("Invalid input.");
    } else if (n > 30) {
        console.log("n is too large for naive recursion. Use n <= 30.");
    } else {
        console.log(G(BigInt(p), BigInt(q), n).toString());
        console.log("Calls:", calls);
    }
    rl.close();
});
rl.on("close", () => process.stdin.destroy());
