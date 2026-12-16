let i = 1 
let teks = ''
while (i <= 5) {
    teks += i 
    if (i < 5) {
        teks += ' + '
    }
    i++
}
console.log(teks + ' = 15')