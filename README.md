
# ** YAPPER**

**Ai sloP Pre Exam Rambler**  
A lightweight, serverless Flashcard & Quiz app.  
*(Aplikasi Flashcard & Kuis ringan berbasis serverless).*

## **🛠️ DevOps Setup (English)**

1. **Create Database:** In Cloudflare Dashboard, create a D1 database named yapper-db.  
2. **Configure:** Update wrangler.toml with your new Database ID.  
3. **Init DB:** Run the schema locally:  
   npm install  
   npx wrangler d1 execute yapper-db \--file=./schema.sql \--remote

4. **Deploy:** Push code to GitHub.

## **👤 Operator Guide (English)**

**Login URL:** /login  
**Default Credentials:** admin / password123  
*(You will be forced to change this password immediately).*

### **How to Add Content**

1. **Prompt ChatGPT:**"Create 5 multiple choice questions about \[TOPIC\]. Output ONLY a raw JSON array in this format: \[{ "type": "quiz", "content": { "question": "...", "options": \["A","B"\], "correctIndex": 0 } }\]"  
2. **Copy** the JSON output.  
3. **Paste** into the Admin Dashboard (/admin).

## **🛠️ Pengaturan DevOps (Bahasa Indonesia)**

1. **Buat Database:** Di Dashboard Cloudflare, buat database D1 baru bernama yapper-db.  
2. **Konfigurasi:** Update file wrangler.toml dengan ID Database yang baru saja dibuat.  
3. **Inisialisasi DB:** Jalankan perintah schema dari terminal lokal:  
   npm install  
   npx wrangler d1 execute yapper-db \--file=./schema.sql \--remote

4. **Deploy:** Push kode ke GitHub.

## **👤 Panduan Operator (Bahasa Indonesia)**

**URL Login:** /login  
**Default Login:** admin / password123  
*(Anda wajib mengganti password ini saat login pertama).*

### **Cara Menambah Konten (Soal/Flashcard)**

1. **Minta ChatGPT:**"Buatkan 5 soal pilihan ganda tentang \[TOPIK\]. Keluarkan HANYA dalam format array JSON mentah seperti ini: \[{ "type": "quiz", "content": { "question": "...", "options": \["A","B"\], "correctIndex": 0 } }\]"  
2. **Salin (Copy)** output JSON tersebut.  
3. **Tempel (Paste)** ke dalam Admin Dashboard (/admin) dan klik Upload.

### **JSON Examples / Contoh JSON**

**Quiz (Kuis Pilihan Ganda):**  
\[  
  {  
    "type": "quiz",  
    "content": {  
      "question": "What is 2+2?",  
      "options": \["3", "4", "5"\],  
      "correctIndex": 1  
    }  
  }  
\]

**Flashcard (Kartu Hafalan):**  
\[  
  {  
    "type": "flashcard",  
    "content": {  
      "front": "Docker",  
      "back": "Platform for developing, shipping, and running applications."  
    }  
  }  
\]  
