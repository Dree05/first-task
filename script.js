const tombolKaryawan = document.getElementById("tombol_karyawan");
const karyawan12 = document.getElementById("karyawan");
const daftarNilai = document.getElementById("daftar-nilai");

const DataKaryawan = [
    { nama: "Andi", umur: 25, posisi: "Developer" },
    { nama: "Budi", umur: 30, posisi: "Designer" },
    { nama: "Caca", umur: 27, posisi: "Intern" },
    { nama: "Citra", umur: 28, posisi: "Manager" },
    { nama: "Dewi", umur: 22, posisi: "Intern" },
]

for (const karyawan of DataKaryawan) {
    console.log("nama saya " + karyawan.nama + " dan posisi saya di perusahaan adalah " + karyawan.posisi)

    if (karyawan.posisi === "Intern") {
        console.log ("selamat datang di perusahaan kami " + karyawan.nama);
    } else {
        }
}

tombolKaryawan.addEventListener("click", function() {
    for (const karyawan of DataKaryawan) {
        karyawan12.innerHTML += `<h4>nama saya ${karyawan.nama} dan posisi saya di perusahaan adalah ${karyawan.posisi}</h4>`;
    }
});


// Data dari server ceritanya
const siswa = [
  { nama: "Andre", nilai: 85 },
  { nama: "Budi", nilai: 60 },
  { nama: "Caca", nilai: 90 },
  { nama: "Dedi", nilai: 50 }
];

// Kosongin dulu HTML-nya (Best Practice)
daftarNilai.innerHTML = "";

// MULAI LOOPING
for (const s of siswa) {
    let status = "";
    let warna = "";

    if (s.nilai >= 75) {
        status = "Lulus";
        warna = "green";
    } else {
        status = "Tidak Lulus";
        warna = "red";
    }
    
    daftarNilai.innerHTML += `
        <li style="color: ${warna}">
            ${s.nama} - Nilai: ${s.nilai} (${status})
        </li>
    `;

    for (let i = 1; i <= 3; i++) {
        console.log(`Percobaan ke-${i} untuk ${s.nama}`);
    }
}