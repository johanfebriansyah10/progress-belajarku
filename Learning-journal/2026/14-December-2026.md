# A New Journey to Become a Full Stack Developer

> Learning to understand, not just to know.

---

## December 14, 2026

### Understanding CSS Box Sizing

`CSS` · `Layout` · `Box Model`

#### 01. What I Learned

Content-box sizing menjulamkan total width dari setiap property seperti padding, margin, border dan width menjadi total width yang sudah ditentukan

#### 02. How It Works

width content akan disesuaikan dengan berapa width yang sudah ditentukan misalkan width ditentukan 700px maka width dari content, margin, padding, border tidak akan lebih dari 700px

#### 03. Practical Example

```CSS
.container {
    /* box-sizing: border-box; ketika box-sizing di ubah menjadi border-box maka width konten akan dijumlah dengan padding, border, margin sehingga mencapai value dari property width, jika property width 100% dan terdapat max-width maka akan mengikuti lebar yang ditentukan di max-width */ 
    width: 100%;
    max-width: 500px;
    padding: 20px;
    border: 1px solid black;
}
```

#### 04. My Understanding

jadi total width content akan berpengaruh ketika menambahkan property box-sizing

#### 05. Key Takeaways

- box sizing penting untuk menentukan maximal lebar dari sebuah content agar tetap konsisten dan mudah dimaintain.

---
![BOX CSS Model](../../Assets/img/Content-Box.jpg)


*End of entry.*