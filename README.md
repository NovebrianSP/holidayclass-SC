# Holiday Class Bimbel Hore

Landing page promosi **Holiday Class Bimbel Hore** yang dirancang untuk membantu orang tua mengenal program kelas liburan, jadwal, harga, dan cara pendaftaran.

Website ini menampilkan tiga program:

- **English Fun & Speaking** - kelas percakapan bahasa Inggris untuk SD dan SMP.
- **Junior Content Creator** - dasar mobile videography, editing, public speaking, dan literasi digital.
- **Robotic & Coding Basic** - pengenalan komponen elektronik, sensor, dan perakitan robot dasar.

## Fitur

- Tampilan responsif untuk desktop dan perangkat mobile.
- Informasi program, jadwal, lokasi, dan paket biaya.
- Navigasi ke setiap bagian halaman.
- FAQ dalam bentuk accordion.
- Formulir pendaftaran melalui Google Form.
- Tombol WhatsApp untuk konsultasi langsung dengan admin.
- Seluruh konten utama disimpan dalam satu berkas data agar mudah diperbarui.

## Teknologi

- [Vue 3](https://vuejs.org/)
- [Vite](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Reka UI](https://reka-ui.com/)
- [Lucide Vue Next](https://lucide.dev/)

## Menjalankan di Lokal

### Prasyarat

- Node.js 18 atau yang lebih baru
- npm

### Instalasi

```bash
git clone https://github.com/NovebrianSP/holidayclass-SC.git
cd holidayclass-SC
npm install
```

### Development

```bash
npm run dev
```

Buka alamat yang ditampilkan oleh Vite di terminal, biasanya `http://localhost:5173`.

### Build Production

```bash
npm run build
```

Hasil build tersedia di folder `dist/`.

### Preview Build

```bash
npm run preview
```

## Konfigurasi Konten

Konten utama, termasuk teks, program, jadwal, harga, FAQ, nomor WhatsApp, alamat, dan tautan formulir, dikelola melalui:

```text
src/data/data.ts
```

Atur informasi berikut pada objek yang tersedia:

- `contact` - nomor WhatsApp, pesan WhatsApp, URL Google Form, alamat, dan kontak lain.
- `navLinks` - tautan navigasi halaman.
- `hero` - judul, deskripsi, dan tombol utama.
- `classes` - daftar program kelas.
- `schedule` - periode, waktu, lokasi, dan paket harga.
- `registration` - teks pendaftaran.
- `faqs` - daftar pertanyaan dan jawaban.

Untuk mengaktifkan Google Form, isi `formUrl` dan `formEmbedUrl` pada objek `contact`:

- `formUrl`: tautan Google Form biasa.
- `formEmbedUrl`: tautan Google Form embed dengan parameter `?embedded=true`.

Nilai `null` pada data tertentu akan ditangani dengan teks atau tampilan cadangan oleh komponen.

## Struktur Folder

```text
src/
├── components/     # Komponen section dan komponen UI
├── data/           # Konten dan konfigurasi halaman
├── lib/            # Utility, ikon, dan WhatsApp helper
├── App.vue         # Susunan section halaman
├── main.ts         # Entry point aplikasi
└── style.css       # Konfigurasi dan style global
```

## Lisensi

Hak cipta dan penggunaan proyek ini berada pada Bimbel Hore.
