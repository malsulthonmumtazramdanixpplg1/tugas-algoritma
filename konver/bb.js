const prompt = require("prompt-sync")();

let tinggi = Number(prompt("Masukkan tinggi badan (cm): "));

let selisih = tinggi - 100;
let potongan = selisih * 0.1;
let beratIdeal = selisih - potongan;

console.log(`Berat badan ideal: ${beratIdeal} kg`);
