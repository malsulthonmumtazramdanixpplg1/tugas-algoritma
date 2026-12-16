let i = 1 
let teks = ''
do {
    teks += i
    if (i < 5) {
        teks += ' + '
    }
    i++
}while (i <= 5)
console.log(teks + ' = 15')