# A New Journey to Become a Full Stack Developer

> Learning to understand, not just to know.

---

## December 14, 2026

### Understanding CSS Box Sizing

`CSS` · `Layout` · `Box Model` . `Max Width`

#### 01. What I Learned

Content-box sizing menjulamkan total width dari setiap property seperti padding, border dan width menjadi total width yang sudah ditentukan. beda halnya jika ada property max-width, misalkan element parent punya width 600px, lalu child punya width 100%, dan max-width 500px maka lebar content dari child adalah 500px walaupun sudah diberikan property padding, border lebar dari chil tetap 500px, jika conten-box menggunakan content-box maka total lebar child akan melebihi 500px tapi tidak akan pernah melebihi lebar dari parent

#### 02. How It Works

width content akan disesuaikan dengan berapa width yang sudah ditentukan misalkan width ditentukan 700px maka width dari content, margin, padding, border tidak akan lebih dari 700px, max-width akan membatasi lebar dari content jika box-sizing menggunakan content box, beda halnya jika box-sizing menggunakan border box maka total lebar content tetap akan mengikuti max-width

#### 03. Practical Example

```CSS
.container {
    /* box-sizing: border-box; ketika box-sizing di ubah menjadi border-box maka width konten akan dijumlah dengan padding, border, margin sehingga mencapai value dari property width, jika property width 100% dan terdapat max-width maka akan mengikuti lebar yang ditentukan di max-width */
    width: 100%;
    max-width: 500px;
    padding: 20px;
    border: 1px solid black;
    /* sedangkan pada total lebar parent walaupun sudah diberikan max-width maka total lebar widthnya akan melebihi lebar dari max-width yang sudah ditentukan, lebarnya adalah 500px + 20px padding kiri dan 20px padding kanan total, 1px border kiri, 1px border kanan maka total widthnya adalah 542px */
}

.child {
    width: 100%;
    max-width: 400px;
    box-sizing: border-box;
    /* maka lebar dari child termasuk padding, border akan tetap 400px */
}
```

#### 04. My Understanding

jadi total width content akan berpengaruh ketika menambahkan property box-sizing
max-width tidak bisa membatasi lebar dari content jika tidak menggunakan border-box

#### 05. Key Takeaways

- box sizing penting untuk menentukan maximal lebar dari sebuah content agar tetap konsisten dan mudah dimaintain.
- dalam membuat layout yang responsif sangat penting untuk mengetahui behavior dari max-width dan content-box
