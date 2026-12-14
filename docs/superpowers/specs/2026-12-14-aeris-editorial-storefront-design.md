# Aeris Editorial Storefront Redesign — Design Spec

## Intent & Why
Merombak tata letak dan ritme visual landing page **Aeris (`@madamematcha`)** agar mengadopsi nuansa *editorial minimalism + tactile UI* dari **Resurf** (Konsep 1: *Editorial Storefront*), sambil tetap mempertahankan identitas **Strawberry Matcha** (`#F7C6CF`, `#FFECEE`, `#DCE9AA`, `#575527`, `#D56B7A`, `#FFF6EE`) dan seluruh alur katalog + order WhatsApp yang sudah ada.

## Goals, Non-Goals & Anti-Goals
- **Goals:**
  - Mengubah struktur halaman menjadi ritme *Editorial Storefront*: sticky minimal navbar → centered editorial hero → interactive *Spotlight Paket Terlaris* → *Price List Lengkap (12 Aplikasi)* → *Bento Keunggulan* (`#575527` + `#DCE9AA`) → *Alur Order & FAQ* → *Footer*.
  - Menghadirkan kontras warna Strawberry Matcha yang kuat di setiap permukaan section (tidak didominasi putih).
  - Menjamin seluruh data harga, varian, durasi, dan format pesan WhatsApp bersumber **100% dari `PRODUCTS` yang sudah ada di `app.js`** tanpa mengubah atau mengarang data baru.
- **Non-Goals:**
  - Tidak mengubah arsitektur zero-build static site, tidak menambah framework/bundler, dan tidak mengubah isi katalog `PRODUCTS`.
  - Tidak mengubah kebijakan CSP ketat di `vercel.json`.
- **Anti-Goals:**
  - Tidak ada harga, paket, atau klaim produk hasil karangan/halusinasi di hero, spotlight, maupun katalog.
  - Tidak menggunakan `innerHTML` atau inline script/style yang melanggar CSP `script-src 'self'`.

## Constraints
- Static files only: `index.html`, `styles.css`, `app.js`, `vercel.json`.
- Strict CSP (`script-src 'self'`, `style-src 'self'` + Google Fonts yang diizinkan di `vercel.json`).
- Semua render DOM dinamis wajib memakai `document.createElement` / `textContent` / `replaceChildren()`.

## Approaches Considered
1. **Pendekatan A — Evolusi Langsung di Arsitektur Statis Saat Ini (Dipilih):** Mempertahankan `index.html`, `styles.css`, `app.js`, dan `vercel.json`, merombak layout/CSS dan menambah logika Spotlight + rotating phrase di `app.js` yang membaca langsung dari `PRODUCTS`.
2. **Pendekatan B — Migrasi ke Build Tool (Vite + Tailwind):** Ditolak karena menambah kompleksitas build & konfigurasi CSP tanpa nilai tambah untuk 1 halaman statis.

## Design Summary
- **Typography:** Pairing `Newsreader` (editorial serif untuk `h1`/`h2`) dan `Plus Jakarta Sans` (body & UI) via Google Fonts.
- **Section Flow & Palette:**
  1. **Navbar:** Sticky translucent `Blush Pink` (`#F7C6CF`) dengan hairline border, link section, dan CTA pill `Deep Moss` (`#575527`).
  2. **Hero:** Centered di atas `Blush Pink` (`#F7C6CF`), badge `Matcha` (`#DCE9AA`), headline serif + *rotating phrase* (tanpa mengarang harga di luar data `PRODUCTS`, misalnya mulai Rp 2.000 sesuai Canva Member 1 Hari), dan 2 CTA (`Lihat Price List`, `Tanya Admin WA`).
  3. **Spotlight Paket Terlaris:** 1 window frame `Warm Cream` (`#FFF6EE`) dengan 6 tab aplikasi populer (`netflix`, `canva`, `viu`, `disney`, `capcut`, `hbo`) yang **membaca harga termurah & ringkasan langsung dari `PRODUCTS`** serta tombol `Order WA` dengan format link WA otomatis.
  4. **Price List Lengkap (12 Aplikasi):** Latar `Blush Soft` (`#FFECEE`), filter kategori (`Semua (12)`, `Streaming & Drama`, `Editing & Desain`), grid kartu produk `Warm Cream` (`#FFF6EE`) dengan selector varian/durasi & modal `Detail Varian` yang sudah ada.
  5. **Bento Keunggulan:** Latar `Deep Moss` (`#575527`) dengan 4 kartu taktil beraksen `Matcha` (`#DCE9AA`), `Blush` (`#F7C6CF`), dan `Rose` (`#D56B7A`).
  6. **Alur Order & FAQ + Footer:** Dipertahankan dengan gaya kartu `1px` border yang selaras dan footer `Deep Moss`.
