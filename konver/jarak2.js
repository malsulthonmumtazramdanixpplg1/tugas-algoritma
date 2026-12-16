const prompt = require("prompt-sync")();

const [dd1, mm1, yy1] = prompt("Masukkan tanggal ke-1 (dd:mm:yy): ").trim().split(":").map(Number);
const [dd2, mm2, yy2] = prompt("Masukkan tanggal ke-2 (dd:mm:yy): ").trim().split(":").map(Number);

const totalHari1 = yy1 * 365 + mm1 * 30 + dd1;
const totalHari2 = yy2 * 365 + mm2 * 30 + dd2;

const selisihHari = Math.abs(totalHari2 - totalHari1);

const tahun = Math.floor(selisihHari / 365);
let sisaHari = selisihHari % 365;

const bulan = Math.floor(sisaHari / 30);
const hari = sisaHari % 30;

console.log(`Jarak: ${selisihHari} hari (${tahun} Tahun, ${bulan} Bulan, ${hari} Hari)`);
