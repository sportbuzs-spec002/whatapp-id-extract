# 📤 WhatsApp Group Exporter (Fixed + Debug Version)

Yeh ek simple **Node.js** script hai jo `whatsapp-web.js` library ka use karke aapke WhatsApp ke saare groups ki list (Name aur Group ID) fetch karti hai aur use ek **Excel (.xlsx)** file mein save kar deti hai.

## ✨ Features

- **Automatic QR Generation:** Terminal mein hi QR code scan karne ka option.
- **Debug Logging:** Har step par console par status dikhayega.
- **Excel Export:** Saare groups ko `whatsapp_groups.xlsx` file mein save karta hai.
- **Headless Mode Off:** Browser open hoga taaki aap process dekh sakein.

---

## 🛠️ Prerequisites

Aapke system mein niche di gayi cheezein install honi chahiye:

1.  [Node.js](https://nodejs.org/) (LTS version recommended)
2.  Chrome ya Chromium browser.

---

## 🚀 Installation & Setup

1.  **Project Folder Banayein:**

    ```bash
    mkdir wa-group-exporter
    cd wa-group-exporter
    ```

2.  **Dependencies Install Karein:**
    Niche di gayi command run karein:

    ```bash
    npm install whatsapp-web.js qrcode-terminal xlsx
    ```

3.  **File Create Karein:**
    Ek nayi file banayein `index.js` naam se aur apna code usme paste kar dein.

---

## 📋 Usage

Script ko run karne ke liye terminal mein likhein:

```bash
node index.js
```
