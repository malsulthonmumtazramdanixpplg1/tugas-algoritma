const prompt = require("prompt-sync")();
let uang = Number(prompt("Uang: "));

for (const n of [1000, 500, 100, 50, 25]) {
    const jml = Math.floor(uang / n);
    uang %= n;
    if (jml) console.log(`${jml} buah pecahan Rp${n}`);
}
