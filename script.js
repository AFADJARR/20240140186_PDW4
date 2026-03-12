// 1. Menampilkan tanggal saat ini di console
console.log(Date());

// 2. Menampilkan tanggal ke elemen dengan ID "waktu-kalcer"
// (Disamakan dengan ID yang ada di HTML kamu)
let tanggal = new Date();
document.getElementById("waktu-kalcer").innerHTML =
  "Vibe Check: " + tanggal.toLocaleString("id-ID");

// 3. Fungsi Sapa Joko (Sesuai nama onclick di HTML)
function Sapa() {
  alert("Sorry brader,lagi ngantok poll gaiso di ganggu ikii");
}

// 4. Fungsi Hobi Harian (Sesuai nama onclick di HTML)
function Hobi() {
  alert(
    "Hobi gw banyak bray, gw list beberapa dah:\n- Nilep sendal \n- Ngisengin orang juga bisa gw \n tambahan brads Gak kalcer, gak asik AWKWKWKWK.",
  );
}
