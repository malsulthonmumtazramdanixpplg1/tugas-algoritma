const prompt = require ("prompt-sync")({sigint : true});

let namaSiswa = (prompt("Nama : "))
let ukSepatu  = Number (prompt("Ukuran Sepatu : "))
let rataRaport = Number (prompt ("Nilai Raport : "))
let statusLulus;
if (rataRaport >= 75.00) {
    statusLulus = "Lulus";
} else {
    statusLulus = "Tidak Lulus";
}

console.log(statusLulus);
