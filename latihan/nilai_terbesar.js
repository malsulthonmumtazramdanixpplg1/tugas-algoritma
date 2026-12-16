const prompt = require("prompt-sync")({ sigint: true });
let input1 = Number(prompt("Nilai 1 : "))
let input2 = Number(prompt("Nilai 2 : "))
let input3 = Number(prompt("Nilai 3 : "))

if (input1 > input2 && input1 > input3) {
    console.log('Nilai 1 lebih besar')
}
else if (input2 > input1 && input2 > input3) {
    console.log('Nilai 2 lebih besar')
}
else {
    console.log('Nilai 3 lebih besar')
}
