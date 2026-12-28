# ksyncode Maritime

Demo interaktif pelayaran Indonesia. Jalankan dengan `python -m http.server 8080` dan buka http://localhost:8080. Tidak ada proses build atau dependensi npm.

## Alur uji

- Jadwal kapal → pilih rute dan tanggal → pilih satu dari tiga keberangkatan → simpan permintaan → cetak PDF dari browser.
- Lacak kargo → KSY-2408 untuk perjalanan contoh. Kode permintaan lokal membuka ringkasan di browser yang sama.
- Cek tarif → pilih FCL, LCL atau reefer. Tarif simulasi bergantung pada rute, ukuran dan jumlah. Layanan khusus perlu tinjauan operator.
- Layanan → panduan muatan. Kalkulator volume mengalikan dimensi kemasan dalam sentimeter dengan jumlah, lalu membagi dengan satu juta. Tarif demo LCL membulatkan ke meter kubik penuh.
- Jalur pelayaran → pilih pelabuhan dan tujuan. Armada → ganti kapal dan cek ketersediaan dalam bentuk permintaan demo.

## Batasan

Semua operasi fiktif. Tidak ada integrasi AIS, operator, pengiriman formulir, pembayaran atau reservasi nyata. Jangan memasukkan data sensitif. Riwayat hanya di localStorage dan bisa dihapus dari menu Pengiriman saya. Untuk operasi komersial diperlukan server privat, otorisasi, jadwal aktual, validasi kapasitas, biaya terminal dan konfirmasi operator.

## Desain dan referensi

Fotografi ilustratif hasil generasi AI dalam format WebP. Warna laut gelap dan jingga peti kemas. Space Grotesk dilisensikan menurut OFL.txt. Aset statis disimpan di GitHub dan dilayani bersama situs tanpa Vercel Blob.

- [TEMAS](https://www.temas.id/id/solution/shipping-solution) untuk pelayaran peti kemas domestik
- [IMC Pelita](https://www.imcpelitalog.com/id/pelayanan/) untuk tongkang dan alih muat
- [Maersk](https://www.maersk.com/support/get-started) untuk alur pencarian, harga dan pelacakan
- [Egistic di Envato](https://elements.envato.com/egistic-sea-freight-logistic-company-elementor-tem-Q6V54DY) untuk referensi visual logistik
- [Anti-slop](https://github.com/miqdadbadjuber/anti-slop) untuk tata letak, teks dan interaksi
