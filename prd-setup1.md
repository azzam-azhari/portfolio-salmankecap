# Product Requirements Document (PRD) - IT Portfolio Website

## 1. Ikhtisar Proyek
[cite_start]Proyek ini adalah pembuatan aplikasi Portofolio berbasis web untuk mendokumentasikan semua hasil karya IT dari pemilik portofolio[cite: 16]. [cite_start]Website ini dirancang agar dapat dikelola secara dinamis melalui sebuah Dashboard[cite: 16]. [cite_start]Proyek ini difokuskan pada performa tinggi, pengalaman pengguna (UI/UX) yang optimal, dan keamanan data[cite: 1]. 

## 2. Pendekatan UI/UX ("Antigravity" & Linear Style)
[cite_start]Untuk menarik klien, antarmuka akan menggunakan gaya desain "Linear". [cite_start]Pendekatan *Antigravity* akan diimplementasikan menggunakan **Framer Motion** untuk menangani animasi yang halus.
* **Floating Elements:** Kartu proyek dan *skill pills* akan melayang perlahan saat di-hover.
* [cite_start]**Smooth Transitions:** Efek munculnya komponen saat di-scroll dan transisi *sidebar* akan diatur agar terasa ringan dan tanpa beban.
* [cite_start]**Theming:** Transisi mulus antara Mode Terang (Light Mode) dan Gelap (Dark Mode) menggunakan `next-themes` yang terintegrasi dengan variabel CSS shadcn[cite: 13].

## 3. Spesifikasi Teknologi (Tech Stack)

### 3.1. Core & Framework
* [cite_start]**Framework:** Next.js (App Router) untuk *routing*, *Server-Side Rendering* (SSR), dan optimasi performa[cite: 2].
* [cite_start]**Bahasa Pemrograman:** TypeScript untuk memastikan keamanan tipe data (*type-safety*) di seluruh aplikasi[cite: 3].

### 3.2. Antarmuka (UI) & Styling
* [cite_start]**CSS Framework:** Tailwind CSS untuk *styling* antarmuka yang cepat dan konsisten di dalam class HTML[cite: 4].
* [cite_start]**Komponen UI:** shadcn/ui untuk komponen *reusable* (tabel, modal, form) dengan desain profesional[cite: 5].
* [cite_start]**Animasi:** Framer Motion.
* [cite_start]**Ikonografi:** Lucide-react untuk konsistensi navigasi dan tombol[cite: 7].
* [cite_start]**Tipografi:** The Modern Tech Visionary - Headings: Space Grotesk (Memberikan kesan sedikit techy, geometris, namun sangat profesional). Body Text: DM Sans (Sangat mudah dibaca, bersih, dan modern).

### 3.3. Manajemen Data & Interaksi
* [cite_start]**Manajemen Form:** React-hook-form & Zod untuk logika formulir dan validasi skema data agar bersih sebelum masuk ke database[cite: 11].
* [cite_start]**Tabel Data:** TanStack Table (`@tanstack/react-table`) untuk tabel kompleks (pencarian, filter, pagination) pada fitur seperti Buku Tamu di Dashboard[cite: 10].
* [cite_start]**Notifikasi (Toasts):** Sonner untuk menampilkan umpan balik sukses/error kepada pengguna[cite: 12].

### 3.4. Database & Backend (BaaS)
* [cite_start]Sistem bermigrasi dari penggunaan awal Supabase (yang sebelumnya mengatur PostgreSQL dan RLS untuk 20 cabang [cite: 9][cite_start]) menuju **Firebase**.
* [cite_start]**Database & Auth:** Firebase (Firestore & Auth) sebagai database *real-time* dan manajemen autentikasi.

### 3.5. Deployment
* [cite_start]**Hosting:** Vercel untuk *hosting* Next.js dengan dukungan *Continuous Deployment* dari GitHub[cite: 15].

## 4. Struktur Halaman Frontend (Berdasarkan Mockup)
1.  [cite_start]**Header:** Logo, Navigasi (*Projects, Experiences, Testimonials, Contact*), dan *Dark/Light Mode Toggle*[cite: 13].
2.  **Hero Section:** Teks perkenalan, tombol *Call to Action* (Contact Me), dan kumpulan *pills* teknologi (React, Tailwind, Next.js, dll).
3.  **Projects Showcase:** *Grid layout* menampilkan kartu proyek dengan gambar, judul, deskripsi, *tech pills*, serta tautan *Code* dan *Demo*.
4.  [cite_start]**Work Experiences:** Menggunakan elemen *Accordion* dari shadcn/ui [cite: 5] untuk interaksi buka-tutup detail pekerjaan.
5.  **Client Testimonials & Blog:** *Grid* kartu ulasan klien dan artikel.
6.  **Footer:** CTA "*Let's Work Together*" dan tautan sosial media.

## 5. Instruksi Setup Awal (Frontend)
Jalankan perintah berikut pada terminal untuk menginisialisasi proyek sesuai spesifikasi:

```bash
# 1. Inisialisasi Next.js dengan TypeScript & Tailwind
npx create-next-app@latest portofolio-app --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

# 2. Masuk ke direktori
cd portofolio-app

# 3. Inisialisasi shadcn/ui (Pilih style: Default/New York, Base color: Slate/Zinc)
npx shadcn-ui@latest init

# 4. Install dependencies utama (Framer Motion, Lucide, Form, Theme, dll)
npm install framer-motion lucide-react next-themes
npm install react-hook-form @hookform/resolvers zod sonner
npm install @tanstack/react-table
npm install firebase

# 5. Tambahkan komponen shadcn dasar yang dibutuhkan
npx shadcn-ui@latest add button card accordion form input badge


# Struktur folder yang rapih
portofolio-app/
├── src/
│   ├── app/
│   │   ├── (main)/              # Route Group untuk Website Portofolio (Public)
│   │   │   ├── layout.tsx       # Layout utama (Navbar & Footer publik)
│   │   │   ├── page.tsx         # Hero Section & Landing Page
│   │   │   ├── projects/        # Halaman detail proyek
│   │   │   └── guestbook/       # Halaman Buku Tamu
│   │   ├── (admin)/             # Route Group untuk Dashboard Admin (Private)
│   │   │   ├── layout.tsx       # Layout khusus Admin (Sidebar & Header Admin)
│   │   │   ├── dashboard/       # Statistik & Overview
│   │   │   ├── projects/        # CRUD Manajemen Proyek
│   │   │   ├── pengalaman/      # CRUD Manajemen Pengalaman
│   │   │   ├── blog/            # CRUD Manajemen Blog
│   │   │   ├── testimonial/     # CRUD Manajemen Testimonial
│   │   │   └── login/           # Halaman Login Admin (Firebase Auth)
│   │   ├── api/                 # Route untuk Backend (jika diperlukan)
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                  # Komponen dari shadcn/ui (Button, Card, dll)
│   │   ├── main/                # Komponen khusus Portofolio (Hero, ProjectCard)
│   │   ├── admin/               # Komponen khusus Admin (SidebarNav, DataTables)
│   │   └── shared/              # Komponen yang dipakai di keduanya (ThemeToggle, Logo)
│   ├── hooks/                   # Custom hooks (e.g., useAuth, useFirebase)
│   ├── lib/                     # Konfigurasi library (firebase.ts, utils.ts, zod-schemas.ts)
│   ├── services/                # Logika bisnis/Firestore CRUD (fetchProjects, addProject)
│   ├── types/                   # Definisi interface TypeScript
│   └── context/                 # State management (e.g., AuthContext untuk login admin)
├── public/                      # Aset statis (Logo, Gambar)
├── tailwind.config.ts
├── next.config.mjs