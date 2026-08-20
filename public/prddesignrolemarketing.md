# Product Requirements Document (PRD)
**Pembaruan Desain Antarmuka (UI/UX) - Role Marketing**

---

## 1. Informasi Dokumen
- **Nama Dokumen:** prddesignrolemarketing
- **Versi:** 1.0.0
- **Tanggal:** Agustus 2026
- **Status:** Disetujui (Approved)

---

## 2. Latar Belakang & Ringkasan Eksekutif
Pembaruan (revamp) desain antarmuka ini difokuskan secara khusus pada pengguna dengan **Role Marketing**. Tujuan utama dari pembaruan ini adalah untuk memodernisasi tampilan aplikasi (terutama pada modul *Broadcast* dan *Kalkulator Pinjaman*) agar lebih ergonomis, mendukung produktivitas kerja yang tinggi, dan memberikan pengalaman visual yang selaras dengan tren aplikasi modern masa kini (seperti kelancaran fungsi di perangkat mobile, dukungan mode gelap, dan struktur data yang mudah dibaca).

---

## 3. Sistem Desain Global (UI/UX Guidelines)
- **Palet Warna:** Didominasi oleh warna-warna netral modern (`slate`) dengan warna aksen `blue-600` untuk interaksi utama dan `emerald-500` untuk indikator keberhasilan/hasil akhir.
- **Bentuk & Ruang (Spacing):** Menggunakan sudut yang melengkung mulus (`rounded-3xl` untuk kontainer utama, dan `rounded-xl` untuk tombol/input). Memanfaatkan *padding* yang luas (*breathable spacing*) guna memberikan kesan lega dan profesional.
- **Dark Mode Support:** Seluruh komponen dirancang untuk dapat beradaptasi secara otomatis dengan mode gelap (menghindari warna hitam pekat, melainkan menggunakan palet `#0f172a` untuk mengurangi mata lelah).
- **Responsivitas Penuh:** Tata letak mematuhi prinsip *Mobile-First*. Pada layar kecil, elemen akan otomatis disusun menumpuk (*stacking*) secara vertikal dengan lebar 100%, dan melebar menjadi sistem kolom (*grid*) pada layar tablet/desktop.

---

## 4. Spesifikasi Modul: Broadcast WhatsApp

**A. Simulator Live Preview (Smartphone):**
- Menampilkan simulasi bentuk fisik smartphone modern yang membulat secara *real-time*.
- *Chat bubble* (balon pesan) akan secara dinamis menyuntikkan (*inject*) variabel data pelanggan sesuai dengan target preview yang dipilih.
- Menghilangkan teks elemen bawaan vendor (footer) agar tampilan bersih sepenuhnya (*white-label*).

**B. Dropdown Target & Template:**
- Kotak pilihan (*dropdown*) didesain agar memanjang secara penuh (*full-width 100%*) mengisi wadahnya, dihiasi dengan latar `slate-50` dan cincin fokus berwarna biru menyala saat dipilih.
- Teks label (misal: "Pilih Template" atau "Target:") diletakkan persis di atas dropdown dengan format bersusun vertikal agar simetris, rapi, dan mudah diklik di perangkat *touchscreen* (HP).

---

## 5. Spesifikasi Modul: Kalkulator Pinjaman
Tampilan dirombak dari desain seadanya menjadi tata letak 2-Kolom (di layar Desktop) yang kokoh dan intuitif:

- **Panel Input (Kiri):** Terdiri dari form terstruktur untuk "Sisa Angsuran", "Angsuran Aktif", "Pelunasan Nego", "Plafon", dan "Nopol". Dilengkapi *checkbox* bergaya modern-minimalis (kotak centang kustom interaktif) untuk opsi "Denda Harian" dan biaya "Admin".
- **Panel Hasil (Kanan):** Menampilkan ringkasan kalkulasi seketika. Fokus utama diberikan pada blok "Diterima" yang ditonjolkan dengan warna latar hijau (Emerald) berukuran ekstra besar. Di bawahnya, terdapat daftar *Grid* "Tenor Angsuran" yang interaktif, menampilkan jumlah bulan dan rincian rupiah secara berdampingan dengan efek *hover*.
- **Panel Struk Digital / Salin (Bawah):** Merekapitulasi seluruh input dan hasil menjadi satu kesatuan mirip setruk digital berpalet biru-putih. Dilengkapi sebuah tombol **"Salin"** yang, apabila ditekan, akan menyalin teks sekaligus memicu efek animasi *confetti* (taburan kertas perayaan) guna memberikan kepuasan mikro (*delightful micro-interaction*) bagi staf marketing.

---

## 6. Metrik Kesuksesan (Success Metrics)
1. **Task Success Rate:** Pengguna marketing dapat menyimulasikan pinjaman dan menyalin hasilnya untuk dikirim ke nasabah hanya dengan 1 klik (mempercepat proses *follow-up* hingga 40%).
2. **Mobile Usability:** 100% tata letak (termasuk kolom input dan pratinjau chat) merespons ke dalam 1 kolom vertikal rapi di layar HP tanpa adanya elemen yang tumpah (*overflow*).
3. **Visual Comfort:** Penerapan warna *slate* mengurangi kontras tajam khas antarmuka lama, melindungi staf marketing dari kelelahan mata akibat menatap layar secara konstan (lebih dari 6 jam/hari).

---
*© 2026 Divisi Pengembangan Produk & UI/UX*
