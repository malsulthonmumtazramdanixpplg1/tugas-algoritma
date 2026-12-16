const prompt = require("prompt-sync")({ sigint: true });

let totalHarga = Number (prompt("Total Harga : "))
let diskon = 0 

if (totalHarga >= 200000) {
    diskon = totalHarga * 0.075
}

let totalBayar = totalHarga - diskon

console.log(`Diskon : ${diskon}`);
console.log(`Total bayar : ${totalBayar}`);