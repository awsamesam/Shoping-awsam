# 🛍️ Hexashop - Online Store

A modern and responsive online shopping website built with **Next.js**, **TypeScript**, and **CSS**.

The project provides a simple shopping experience where users can browse products, view product details, and switch between Light and Dark modes.

---

## 🚀 Technologies Used

- ⚛️ Next.js
- 📘 TypeScript
- 🎨 CSS
- 🖼️ Next.js Image
- 🔗 Next.js Link
- 🌐 DummyJSON API
- 💾 LocalStorage
- 🌙 Dark / Light Mode
- 📱 Responsive Design

---

## ✨ Features

- 🏠 Modern Home Page
- 🛍️ Products Page
- 📱 Smartphones Products
- 🔎 Product Details Page
- 🌙 Dark Mode
- ☀️ Light Mode
- 💾 Save Theme Preference using LocalStorage
- 🔗 Dynamic Product Routes
- 📡 Fetch products from DummyJSON API
- 📱 Responsive design
- 🧭 Navigation Header
- 👣 Footer with social media icons

---

## 📸 Project Screenshots

### 🏠 Home - Light Mode


![Home Light](./src/public/Home.png)

---

### 🌙 Home - Dark Mode


![Home Dark](./src/public/HomeDark.png)

---

### 🛍️ Products Page


![Products](./src/public/Products.png)

---

### 📱 Product Details


![Product Details](./src/public/Product.png)

---

## 📂 Project Structure

```text
src/
│
├── app/
│   ├── (page)/
│   │   ├── (dynamic)/
│   │   │   └── products/
│   │   │       ├── [ProductID]/
│   │   │       └── page.tsx
│   │   │
│   │   └── (statc)/
│   │       └── home/
│   │
│   ├── about/
│   ├── contact/
│   ├── portfolio/
│   └── page.tsx
│
├── (component)/
│   ├── HeaderANDFooter/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Button.tsx
│   │
│   └── context/
│       ├── ThemeContext.tsx
│       └── ThemeBody.tsx
│
└── assets/
    ├── Home.png
    ├── HomeDark.png
    ├── Products.png
    └── Product.png