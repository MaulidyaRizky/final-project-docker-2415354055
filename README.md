# Final Project - Container Deployment (User Service)

[cite_start]Project ini merupakan implementasi Multi-Container Application menggunakan Docker dan Docker Compose untuk memenuhi tugas praktikum Modul 06[cite: 2, 3].

## 👥 Identitas Mahasiswa
- **Nama:** MaulidyaRizkyNurjannah
- **NIM:** 2415354055
- **Program Studi:** Teknologi Rekayasa Perangkat Lunak (TRPL)
- **Institusi:** Politeknik Negeri Bali

---

## 🛠️ Arsitektur Sistem
[cite_start]Aplikasi ini berjalan di atas arsitektur multi-container yang terdiri dari dua service utama yang saling terhubung menggunakan Docker Network[cite: 15, 18]:
1. [cite_start]**Backend Application**: REST API berbasis Node.js (Express) yang menggunakan Dockerfile dengan pendekatan *Multi-stage Build* (Optimized)[cite: 5, 9, 16].
2. [cite_start]**Database**: MySQL Server versi 8.0 sebagai media penyimpanan data user yang bersifat *persistent* memanfaatkan Docker Volume[cite: 5, 16, 25].

[cite_start]Seluruh konfigurasi database, port, dan kredensial dikelola secara dinamis menggunakan Environment Variable melalui file `.env`[cite: 17, 24].

---

## 📄 Struktur Direktori Project
```text
final-project-docker-2415354055/
├── app/
│   ├── Dockerfile          # Multi-stage optimized build
│   ├── .dockerignore       # File ignore untuk Docker build
│   ├── package.json        # Dependensi aplikasi Node.js
│   └── app.js              # Source code REST API & database connection
├── .env                    # Environment variables (Configuration)
├── docker-compose.yml      # Orchestration multi-container
└── README.md               # Dokumentasi project