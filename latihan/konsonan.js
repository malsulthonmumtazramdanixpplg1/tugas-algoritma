const prompt = require ('prompt-sync') ()

let input = prompt ()
let karakter = input.toUpperCase()

if (karakter >= "A" && karakter <= "Z") {
    if (karakter === "A" || karakter === "I" || karakter === "U" || karakter === "E" || karakter === "O") {
        console.log("Huruf vocal")
    } else {
        console.log("Bukan vocal")
    }
} else {
    console.log("Bukan huruf")
}