const prompt = require ("prompt-sync") ({sigint : true});

let detik = Number (prompt("Berapa detik : "))

const hari_ke_detik = 60 * 60 * 24
const jam_ke_detik = 60 * 60
const menit_ke_detik = 60

let hari = jam = menit = sisa = 0 
    hari = parseInt (detik / hari_ke_detik)
    sisa = detik % hari_ke_detik

    jam = parseInt(sisa / jam_ke_detik)
    sisa = sisa % jam_ke_detik

    menit = parseInt(sisa / menit_ke_detik)
    sisa = sisa % menit_ke_detik

console.log (`
    ${hari} hari ${jam} jam ${menit} menit ${sisa} detik`)
