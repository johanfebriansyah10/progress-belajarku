# A New Journey to Become a Full Stack Developer

> Learning to understand, not just to know.

---

## December 14, 2026

### Understanding CSS Box Sizing

`CSS` · `Layout` · `Flexbox` . `Basic Concept`

#### 01. What I Learned

Flexbox adalah layout satu dimensi yang mengatur jarak antar item dan memiliki kemampuan untuk menyesuaikan letak item, yang dimaksud dengan satu dimensi adalah flexbox mengatur content baik dalam columnn dan row, saat mendifinisikan flexbox maka yang harus di ingat adalah ada dua sumbu yang langsung muncul yaitu main axis dan cross axis nah dua sumbu ini bisa di atur melalui property css yaitu flex-direction, jila flex-directionya column maka main axis akan menjadi vertical dari tengah ke atas dan ke bawah, cross axis akan jadi horizontal dari tengah ke kiri dan kanan, dan di programming kiri dan kanan tidak lumrah biasanya menggunakan start dan end sebaliknya jika flex-direction row, maka main axis jadi horizontal dan cross axis jadi vertical

#### 02. How It Works

ketika element parent diberikan display flex childnya akan langsung tersusun rapi

#### 03. Practical Example

```CSS
.container {
	width: 100%;
	max-width: 1200px;
	margin: 0 auto;
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding-inline: 12px;
}
```

#### 04. My Understanding

ketika menggunakan flexbox selalu ingat dua sumbu utamanya yaitu main axis dan cross axis, lalu untuk menentukan arah dari childnya menggunakan flex-direction dan dua sumbu itu akan berubah posisi tergantung dari arah yang di inginkan, lalu justify-content untuk mengatur main axis dan align-items untuk mengatur cross axis, lalu ada flex-wrap untuk memberikan style muliline gunakan flex-flow untuk mengatur flex-directin dan flex-wrap sekaligus, flex-shrink untuk mengatur perubahan lebar pada element chil, ada flex-grow, ada flex-basis, align-self untuk mengatur chilnya bukan parentnya jadi align-self diberikan kepada chilnya bukan parentnya

#### 05. Key Takeaways

- flexbox memberikan kita kemudahan untuk mengatur tata letak element agar bisa responsif dan mudah di maintain sehingga tampilan jadi lebih mudah di bentuk sesuai dengan keinginan

![Main Axis](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts/basics5.svg)
![Cross Axis](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts/basics4.svg)
