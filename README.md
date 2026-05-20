# Final Project - Container Deployment (User Service)

Project ini merupakan implementasi Multi-Container Application menggunakan Docker dan Docker Compose untuk memenuhi tugas praktikum Modul 06.

## 👥 Identitas Mahasiswa
- **Nama:** Maulidya Rizky Nurjannah
- **NIM:** 2415354055
- **Program Studi:** Teknologi Rekayasa Perangkat Lunak (TRPL)
- **Institusi:** Politeknik Negeri Bali

---

## 🛠️ Arsitektur Sistem
Aplikasi ini berjalan di atas arsitektur multi-container yang terdiri dari dua service utama yang saling terhubung menggunakan Docker Network:
1. **Backend Application**: REST API berbasis Node.js (Express) yang menggunakan Dockerfile dengan pendekatan *Multi-stage Build* (Optimized).
2. **Database**: MySQL Server versi 8.0 sebagai media penyimpanan data user yang bersifat *persistent* memanfaatkan Docker Volume.

Seluruh konfigurasi database, port, dan kredensial dikelola secara dinamis menggunakan Environment Variable melalui file `.env`.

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