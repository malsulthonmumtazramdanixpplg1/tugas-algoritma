const prompt = require("prompt-sync")();

let x = Number(prompt("Masukkan jarak (cm): "));

let km = Math.floor(x / 100000);
let sisaCm = x % 100000;

let m = Math.floor(sisaCm / 1000);
let cm = sisaCm % 1000;

console.log(`${km} km`);
console.log(`${m} m`);
console.log(`${cm} cm`);
