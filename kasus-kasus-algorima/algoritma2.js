const prompt = require ("prompt-sync") ({sigint : true});

let hari = Number (prompt("Berapa hari : "))

const tahun_ke_hari = 365 * 24 
const bulan_ke_hari = 30 * 24

let tahun = bulan = sisa = 0 
    tahun = parseInt (hari / tahun_ke_hari)
    sisa  = hari % tahun_ke_hari

    bulan = parseInt (sisa / bulan_ke_hari)
    sisa  = sisa / bulan_ke_hari

console.log(`
    ${tahun} Tahun ${bulan} Bulan ${sisa} Hari`)