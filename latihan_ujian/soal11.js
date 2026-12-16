const prompt = require ("prompt-sync") ({sigint : true});

let kelas1 = Number (prompt("X RPL 1 : "))
let kelas2 = Number (prompt("X RPL 2 : "))
let kelas3 = Number (prompt("X TKJ 1 : "))
let kelas4 = Number (prompt("X TKJ 2 : "))

console.log(`
    Jumlah keseluruhan adalah ${kelas1 + kelas2 + kelas3 + kelas4}`)