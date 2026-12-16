const prompt = require ("prompt-sync") ({sigint : true});

let r = Number (prompt("Jari-jari : "))
let pi = 3.14
let volume = 4/3 * pi * r^3
let luasPermukaan = 4 * pi * r^2

console.log (`
    volume = ${volume} cm
    luasPermukaan = ${luasPermukaan} cm2`)