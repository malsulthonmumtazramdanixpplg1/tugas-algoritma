const prompt = require("prompt-sync")({ sigint : true});
let input = Number(prompt('Angka : '))

if (input <= 100)
    console.log('Air belum mendidih')
    console.log('Kompor jangan dulu dimatikan')