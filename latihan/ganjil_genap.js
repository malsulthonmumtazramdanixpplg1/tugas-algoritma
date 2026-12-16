const prompt = require ("prompt-sync")({sigint : true});
let input = Number(prompt('Angka : '))
let hasil = input % 2 == 0

if(hasil == true)
    console.log('Genap')
else
    console.log('Ganjil')