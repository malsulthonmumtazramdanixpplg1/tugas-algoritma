const prompt = require("prompt-sync")({ sigint: true });

let bilangan = Number (prompt("Masukkan bilangan: "));

if (bilangan % 7 !== 0) {
    console.log("Anda belum beruntung");
} else {
    console.log("Beruntung")
}