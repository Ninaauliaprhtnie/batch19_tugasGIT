
// Membuat segitiga menggunakan Loop Statement

let tinggi = 5;

for (let i = 1; i <= tinggi; i++) {
    let bintang = "";

    for (let j = 1; j <= i; j++) {
        bintang += "*";
    }

    console.log(bintang);
}
