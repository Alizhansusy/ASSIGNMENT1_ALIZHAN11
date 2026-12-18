const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.on("close", () => process.stdin.destroy());

let calls = 0;
let input = [];

function maximum(arr, i) {
    calls++;
    if (i === arr.length - 1) return arr[i];
    return Math.max(arr[i], maximum(arr, i + 1));
}

rl.on("line", (line) => {
    if (line.trim() === "") return;
    input = input.concat(line.trim().split(/\s+/).map(Number));
    let n = input[0];

    if (!Number.isSafeInteger(n) || n < 1) {
        console.log("Invalid input.");
        rl.close();
        return;
    }
    if (input.length < n + 1) return;

    let arr = input.slice(1);
    if (arr.length !== n || arr.some(x => !Number.isFinite(x))) {
        console.log("Invalid input.");
    } else {
        try {
            console.log(maximum(arr, 0));
            console.log("Calls:", calls);
        } catch (error) {
            console.log("The array is too large for the recursive call stack.");
            console.log("Calls before stopping:", calls);
        }
    }
    rl.close();
});
rl.on("close", () => process.stdin.destroy());
