let i = 50
let teks = ''
do {
    teks += i
    if (i >= 10) {
        teks += ' - '
    }
    i-=10
}while (i >= 10)
console.log(teks + ' = -50')
