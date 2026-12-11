# Become A Data Analyst
**Let's make this happen, just make little bit progress every day don't be negative just being positive person, just believe in your self**

## MySQL
**12 December 2026 Mataaram, Johan Febriansyah**

### Basic of Database
#### ==== What is the database ? ===
Database adalah tempat menyimpan dan mengatur data, database meyimpan data dalam bentuk tabel, tiap tabel punya !
- Kolom : seperti kategori data, misalnya nama, harga, tanggal
- Baris : seperti satu record data, misalnya satu produk atau satu pelanggan
- Sel : Contoh nilai spesifik di pertemuan kolom dan garis

di setiap tabel ada yang namanya __Primary Key__, __Primary Key__ adalah kolom untik yang nilainya unik untuk setiap baris, bisanya digunakan pada kolom ID. __Primary Key__ memastikan tidak ada dua baris data yang sama

Ada 4 Macam tipe data dasar dalam SQL
- **TEXT / VARCHAR** : Text (nama, kota, email)
- **INTEGER** : bilangan bulat (id, stok, harga dalam rupiah)
- **DECIMAL** : bilangan desimal (harga dengan sen)
- **DATA / TIMESTAMP** : tanggal dan waktu

### Operator filter pada databae
- **BETWEEN** : nilai dan rentang waktu tertentu (inklusif) inklusif artinya nilai itu termasuk dalam perhitungan BETWEEN
**Contoh** :
```SQL
SELECT nama, harga FROM produk WHERE harga BETWEEN 100000 AND 1000000
```

- **IN** : nilai ada dalam suatu daftar tertentu
```SQL
SELECT nama FROM produk WHERE kota IN ("Lombok", "Jakarta", "Batam", "Jabodetabek")
```
__lebih ringkas daripada kota = "Lombok" OR kota = "Jakarta" OR kota =  "Batam" OR kota = "Jabodetabek"__

- **LIKE** : pencocokan pola teks
**Contoh** :
```SQL
SELECT nama, harga FROM produk WHERE nama LIKE '%Buku%'
```
command SQL di atas akan mencari nama dan harga produk yang memiliki nama Buku entah itu di belakang atau di depan nama produk yang penting produk mengandung kata Buku
