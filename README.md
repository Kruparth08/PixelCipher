# 🔐 PixelCipher

> Hide secret messages inside PNG images using **AES Encryption** and **LSB Steganography** — all processed securely in your browser.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-7-purple?logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📖 Overview

**PixelCipher** is a modern web application that allows users to securely hide encrypted messages inside PNG images using **Least Significant Bit (LSB) Steganography**.

Before embedding, every message is encrypted using a password, ensuring that only someone with the correct password can reveal the hidden information.

Everything runs **entirely inside your browser**. No images, passwords, or messages are uploaded to any server, providing complete privacy.

---

## ✨ Features

- 🔒 AES Password-Based Encryption
- 🖼️ PNG Image Steganography (LSB)
- 🔑 Password Protected Message Reveal
- 💻 100% Client-Side Processing
- 📥 Download Hidden Image
- 📋 Copy Revealed Message
- 📱 Fully Responsive Design
- 🎨 Modern Hacker-Inspired UI
- ⚡ Built with React + Vite

---

## 🛠️ Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- React Router DOM
- Lucide React

### Encryption & Image Processing

- CryptoJS (AES Encryption)
- HTML5 Canvas API
- PNG Image Processing
- Least Significant Bit (LSB) Steganography

---

## 🚀 Live Demo

👉 **Live Website**

https://pixel-ciphers.vercel.app/

---

## ⚙️ Installation

Clone the repository

```bash
https://github.com/Kruparth08/PixelCipher.git
```

Go into the project folder

```bash
cd PixelCipher
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

Build for production

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

## 📂 Project Structure

```
PixelCipher
│
├── public
│
├── src
│   ├── assets
│   ├── components
│   │    ├── hide
│   │    ├── home
│   │    └── layout
│   │
│   ├── layouts
│   ├── pages
│   ├── routes
│   ├── steganography
│   ├── utils
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
└── vite.config.js
```

---

## 🔄 How It Works

### Hide Message

1. Upload a PNG image.
2. Enter your secret message.
3. Create a password.
4. Message is encrypted using AES.
5. Encrypted data is embedded inside the image using LSB Steganography.
6. Download the new secure image.

---

### Reveal Message

1. Upload the hidden PNG image.
2. Enter the correct password.
3. Hidden encrypted data is extracted.
4. Message is decrypted.
5. Original secret message is displayed.

---

## 🔐 Security

- AES Encryption
- Password-Protected Messages
- Client-Side Processing
- No Data Stored
- No Server Communication

---

## ⚠️ Limitations

PixelCipher uses **LSB Steganography**, which requires the image to remain unchanged.

**To preserve hidden messages:**

- ✅ Share images as **PNG files**.
- ✅ Send via **Document/File** on messaging apps.
- ✅ Use Email, Google Drive, Dropbox, or similar file-sharing services.

**Avoid sending as a normal photo** on apps like WhatsApp, Instagram, or Messenger, as image compression may destroy the embedded data.

---

## 🎯 Future Improvements

- Drag & Drop Image Upload
- Multiple Image Support
- JPEG-Compatible Steganography
- Error Correction Encoding
- Dark / Light Theme
- Password Generator
- Encryption Strength Meter
- Better Export Options

---

## 🤝 Contributing

Contributions, suggestions, and improvements are always welcome.

1. Fork the repository.
2. Create your feature branch.

```bash
git checkout -b feature-name
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push to the branch.

```bash
git push origin feature-name
```

5. Open a Pull Request.

---

## 👨‍💻 Author

**Kruparthsinh Kher**

GitHub:
https://github.com/Kruparth08

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub!

It helps others discover the project and motivates future improvements.

---

## 📄 License

This project is licensed under the **MIT License**.