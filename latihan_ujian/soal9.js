const prompt = require ("prompt-sync")({sigin : true});

let p = Number (prompt("Panjang : "))
let l = Number (prompt("Luas : "))
let luas = p * l
let keliling = 2 * (p+l)

console.log(`
    luas = ${luas} cm2
    keliling = ${keliling} cm`)

