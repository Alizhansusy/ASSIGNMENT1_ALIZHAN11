const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.on("close", () => process.stdin.destroy());

let calls1 = 0;
let calls2 = 0;

function power1(a, n, m) {
    calls1++;
    if (n === 0) return 1n % m;
    return a * power1(a, n - 1, m) % m;
}

function power2(a, n, m) {
    calls2++;
    if (n === 0) return 1n % m;
    let half = power2(a, Math.floor(n / 2), m);
    let result = half * half % m;
    if (n % 2 === 1) result = result * a % m;
    return result;
}

rl.question("", (line) => {
    let input = line.trim().split(/\s+/).map(Number);
    let a = input[0];
    let n = input[1];
    let m = input[2];

    if (input.length !== 3 || !Number.isSafeInteger(a) || !Number.isSafeInteger(n) || !Number.isSafeInteger(m) || n < 0 || m < 1) {
        console.log("Invalid input.");
    } else {
        m = BigInt(m);
        a = BigInt(a);
        a = (a % m + m) % m;

        try {
            console.log("Linear result:", power1(a, n, m).toString());
            console.log("Linear calls:", calls1);
        } catch (error) {
            console.log("Linear recursion: call stack limit exceeded.");
            console.log("Linear calls before stopping:", calls1);
        }
        console.log("Fast result:", power2(a, n, m).toString());
        console.log("Fast calls:", calls2);
    }
    rl.close();
});
rl.on("close", () => process.stdin.destroy());
