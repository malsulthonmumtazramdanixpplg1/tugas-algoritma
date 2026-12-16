const prompt = require('prompt-sync')({ sigint: true });
let input = Number(prompt('Nilai : '));
//let a = 90 > 100

if (input >= 90) {
    console.log('A');
} else if (input >= 70) {
    console.log('B');
} else if(input >= 60) {
     console.log('C');
} else if (input >= 40 ) {
    console.log('D');
} else if (input >= 0) {
    console.log('E');
}


