const prompt = require("prompt-sync")();

let meter = Number(prompt("Masukkan panjang benda (meter): "));

let inch = meter / 0.0254;
let kaki = meter / 0.3048;
let yard = meter / 0.9144;

console.log(`Inch : ${inch.toFixed(2)}`);
console.log(`Kaki : ${kaki.toFixed(2)}`);
console.log(`Yard : ${yard.toFixed(2)}`);
