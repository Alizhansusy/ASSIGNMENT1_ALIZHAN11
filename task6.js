const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.on("close", () => process.stdin.destroy());

let calls = 0;
let moves = 0;
let disk3Moves = 0;

function hanoi(n, from, to, auxiliary) {
    calls++;
    if (n === 0) return;
    hanoi(n - 1, from, auxiliary, to);
    console.log("disk " + n + ": " + from + " -> " + to);
    moves++;
    if (n === 3) disk3Moves++;
    hanoi(n - 1, auxiliary, to, from);
}

rl.question("", (line) => {
    let n = Number(line);

    if (line.trim() === "" || !Number.isSafeInteger(n) || n < 0) {
        console.log("Invalid input.");
    } else if (n > 15) {
        console.log("Too many moves to print. Use n <= 15.");
    } else {
        hanoi(n, "A", "C", "B");
        console.log("Moves:", moves);
        console.log("Calls:", calls);
        console.log("Disk 3 moves:", disk3Moves);
    }
    rl.close();
});
rl.on("close", () => process.stdin.destroy());
