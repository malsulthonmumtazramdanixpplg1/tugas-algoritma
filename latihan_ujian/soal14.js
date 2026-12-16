const prompt = require ("prompt-sync") ({sigint : true});

let nilai = Number (prompt("Nilai : "))

if (nilai >= 100) {
    console.log("Nilai kmu sempurna!");
}