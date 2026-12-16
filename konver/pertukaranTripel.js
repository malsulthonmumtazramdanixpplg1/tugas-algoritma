const prompt = require("prompt-sync")();

let x = Number(prompt("x: "));
let y = Number(prompt("y: "));
let z = Number(prompt("z: "));

const temp = x;
x = y;
y = z;
z = temp;

console.log(`Hasil pertukaran (x, y, z): (${x}, ${y}, ${z})`);
