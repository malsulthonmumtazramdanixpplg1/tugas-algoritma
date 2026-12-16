const prompt = require ('prompt-sync')({sigint : true});
let input = Number(prompt('Nilai : '));
let hasil = input % 10 === 0;

//console.log(hasil);
 
if (hasil == true ) {
    console.log('Nilai kelipatan 10')
}
else {
    console.log('Nilai bukan kelipatan 10')
}
