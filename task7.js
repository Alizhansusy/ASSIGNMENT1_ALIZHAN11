const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.on("close", () => process.stdin.destroy());

let calls = 0;
let results = [];

function permutations(s, word, i) {
    calls++;
    if (s.length === 0) {
        results.push(word);
        return;
    }
    if (i === s.length) return;

    if (s.indexOf(s[i]) === i) {
        let rest = s.slice(0, i) + s.slice(i + 1);
        permutations(rest, word + s[i], 0);
    }
    permutations(s, word, i + 1);
}

rl.question("", (line) => {
    let input = line.trim();

    if (input.length > 9) {
        console.log("Too many permutations. Use at most 9 characters.");
    } else {
        permutations(input, "", 0);
        console.log(results.join(" "));
        console.log("Permutations:", results.length);
        console.log("Calls:", calls);
    }
    rl.close();
});
rl.on("close", () => process.stdin.destroy());
