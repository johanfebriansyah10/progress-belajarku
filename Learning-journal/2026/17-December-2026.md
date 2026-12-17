# A New Journey to Become a Full Stack Developer

> Learning to understand, not just to know.

---

## December 17, 2026

### Trying flexbox and grid in real case

`CSS` · `Layout` · `Flexbox` . `Grid` . `Practice`

#### 01. What I Learned

Flexbox adalah layout satu dimensi yang mengatur jarak antar item dan memiliki kemampuan untuk menyesuaikan letak item, yang dimaksud dengan satu dimensi adalah flexbox mengatur content baik dalam columnn dan row, saat mendifinisikan flexbox maka yang harus di ingat adalah ada dua sumbu yang langsung muncul yaitu main axis dan cross axis nah dua sumbu ini bisa di atur melalui property css yaitu flex-direction, jila flex-directionya column maka main axis akan menjadi vertical dari tengah ke atas dan ke bawah, cross axis akan jadi horizontal dari tengah ke kiri dan kanan, dan di programming kiri dan kanan tidak lumrah biasanya menggunakan start dan end sebaliknya jika flex-direction row, maka main axis jadi horizontal dan cross axis jadi vertical

#### 03. Practical Example

![Code css for pracice flexbox and grid](../../Mini-Projects/Flex_Grid/styles.css)

#### 04. My Shortcomings

1. Tidak responsif sama sekali.

Tidak ada satu pun media query, dan tidak ada pola intrinsik pengganti.
.cards memakai repeat(3, 1fr), padahal pola yang kuajarkan adalah repeat(auto-fit, minmax(240px, 1fr)). Di HP, tiga kartu terhimpit.
.hero dikunci 1fr 1fr, jadi di HP teks dan ilustrasi tetap berdampingan, masing-masing sempit.
Header tidak punya flex-wrap, jadi logo, tiga menu, dan tombol berdesakan di satu baris.
Di layar di bawah 900px, panel kanan hero menempel ke tepi layar, karena .hero tidak punya padding horizontal.
Soal "kartu responsif" yang kamu kerjakan gagal.

2. Tombol di kartu tidak dipaku ke dasar.

.card bukan flex kolom dan tidak ada margin-top: auto.
Kamu tidak sadar karena keenam kartumu isinya identik. Ubah satu deskripsi jadi tiga baris, dan tombolnya langsung tidak sejajar. Kamu tidak pernah menguji kasus yang bisa menunjukkan kegagalan itu.

3. Selector bocor dan tidak terkontrol.

header { display:flex; max-width:900px; ... } mengenai semua elemen <header>, termasuk <header class="title-content"> di hero. Itu sebabnya kamu terpaksa menimpa dengan .title-content { margin:0; padding:0 }.
Class .title dipakai dua kali (h1 hero dan div section jalur).
Class .header, .main, dan .footer bentrok secara konsep dengan tag <header>, <main>, dan <footer>. Gunakan class seperti .site-header dan .wire-header.
Selector seperti .card span dan main section rapuh. Satu <span> tambahan dan stylenya ikut berubah.

4. HTML semantik salah di beberapa tempat.

Ada 7 elemen <h1> di satu halaman (1 hero dan 6 judul kartu). Judul kartu seharusnya <h3>. Ini kesalahan yang cukup umum ditandai saat review.
lang="en" untuk konten berbahasa Indonesia. Seharusnya lang="id".
href="" membuat halaman memuat ulang saat diklik. Pakai # atau URL asli.
"Lihat jalur belajar" dan "Mulai Gratis" adalah navigasi, jadi seharusnya <a>, bukan <button>.
Daftar kartu sebaiknya <ul><li>, bukan <div> berulang.
ul tidak di-reset padding/margin-nya, jadi padding-left 40px bawaan browser mendorong menu navbar.

5. Ukuran h1 diatur lewat trik, bukan langsung.

.title-content { font-size: 20px } ada di pembungkus. Judul jadi 40px karena h1 bawaan = 2em dari 20px.
Ukurannya tetap, tidak responsif. Pakai clamp() langsung pada h1.

6. Tidak ada CSS variables dan banyak angka ajaib.

#1d3e40 diulang tiga kali, dan format warna dicampur (rgb() dan hex).
max-width: 900px ditulis ulang di tiga tempat.
grid-template-rows: 70px 1fr 55px dan main { margin-top: 50px } adalah angka tanpa alasan.
Semua font memakai px, jadi tidak menghormati pengaturan ukuran huruf pengguna. Gunakan rem.
Aturanku "warna dan jarak lewat CSS variables" tidak kamu penuhi.

7. Aksesibilitas dan sentuh.

Tinggi tombol sekitar 35-38px, di bawah 44px yang kusarankan. Link menu tanpa padding lebih pendek lagi.
Badge .card span berwarna putih di atas rgb(137,136,136), kontrasnya sekitar 3,5:1, di bawah standar 4,5:1.
Tidak ada style :focus-visible dan tidak ada cursor: pointer.
Tombol tidak mewarisi font (font: inherit belum ada).

8. Konsistensi spasi.

Padding header 18px, padding section 20px: tepi kiri logo dan judul meleset 2px.
Spasi dibuat dari campuran padding, margin, dan margin-inline: 6px pada tombol, padahal seharusnya gap.
Komentar sisa /_ background-color: red _/ tertinggal.
Aturan untuk ul terpisah di dua tempat.

#### 05. Key Takeaways

- flexbox memberikan kita kemudahan untuk mengatur tata letak element agar bisa responsif dan mudah di maintain sehingga tampilan jadi lebih mudah di bentuk sesuai dengan keinginan

### My Level right now

- Sintaks flex dan grid di desktop: sekitar 7/10
- Responsif: sekitar 1/10
- Maintainability (struktur CSS, variabel, naming): sekitar 2/10
- HTML semantik: sekitar 4/10
