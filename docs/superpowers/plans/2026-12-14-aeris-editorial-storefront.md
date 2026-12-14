# Aeris Editorial Storefront Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Merombak tata letak dan ritme visual `ael-landing-page` mengikuti Konsep 1 (*Editorial Storefront*) dengan dominasi palet *Strawberry Matcha* tanpa menyentuh logic katalog, modal, dan format order WhatsApp yang sudah ada.

**Architecture:** Mempertahankan arsitektur zero-build static site (`index.html`, `styles.css`, `app.js`, `vercel.json`). `index.html` mempertahankan seluruh `id` dan `data-*` yang dipakai `app.js`; `styles.css` diperbarui untuk ritme editorial (`Newsreader` + `Plus Jakarta Sans`), permukaan `Blush Pink` / `Blush Soft` / `Deep Moss`, dan layout responsif; `app.js` hanya ditambah dua fungsi read-only di bagian bawah IIFE untuk *rotating hero phrase* dan *Spotlight Paket Terlaris* yang membaca langsung dari `PRODUCTS`.

**Tech Stack:** Static HTML5, CSS3, Vanilla JS (ES6+), Google Fonts (`Newsreader`, `Plus Jakarta Sans`), Vercel static headers/CSP.

**Spec:** `docs/superpowers/specs/2026-12-14-aeris-editorial-storefront-design.md`

## Global Constraints
- Seluruh `PRODUCTS` (12 aplikasi, varian, durasi, harga) dan `buildWaUrl()` tidak boleh diubah atau diduplikasi.
- Patuh CSP `vercel.json`: nol inline `<script>` / `<style>`, nol `innerHTML`, semua DOM baru via `createElement` / `textContent` / `replaceChildren()`.
- Responsif penuh di mobile (`390px`) dan desktop tanpa overflow horizontal atau teks terpotong.

## Review Focus
- Tombol tipe/durasi, badge harga, dan tombol `Order via WA` tidak boleh terpotong atau overflow di viewport 390px.
- Modal `#variant-modal` tetap membuka semua varian, menjebak fokus keyboard, dan mengembalikan fokus saat ditutup.
- Filter kategori (`Semua (12)`, `Streaming & Drama`, `Editing & Desain`) tetap sinkron dengan `#product-grid` dan `#catalog-status`.
- Spotlight tab switcher harus selalu menampilkan harga dan link WA yang cocok dengan `PRODUCTS`.
- Zero console errors / CSP violations saat dijalankan lewat static HTTP server.

---

### Task 1: Update `index.html` ke Struktur Konsep 1 (Editorial Storefront)
**Files:**
- Modify: `index.html`

- [ ] **Step 1:** Tambahkan Google Font `Newsreader` (400, 500, italic) bersama `Plus Jakarta Sans` di `<head>`.
- [ ] **Step 2:** Perbarui `<header class="site-header">` dengan navbar sticky minimalis dan pertahankan `#mobile-menu-btn` & `#mobile-menu`.
- [ ] **Step 3:** Perbarui `<section id="hero">` menjadi centered editorial hero dengan badge Matcha, `<h1>` serif + `<span id="hero-rotating-phrase">`, dua CTA utama, dan info pembayaran.
- [ ] **Step 4:** Tambahkan `<section id="spotlight">` dengan window *Spotlight Paket Terlaris* (`#spotlight-badge`, `#spotlight-title`, `#spotlight-summary`, `#spotlight-default-label`, `#spotlight-price`, `#spotlight-wa-link`, `#spotlight-tabs`).
- [ ] **Step 5:** Pertahankan `<section id="katalog">` (`#tab-all`, `#tab-streaming`, `#tab-editing`, `#catalog-status`, `#product-grid`), tambahkan `<section id="keunggulan">` dengan 4 kartu bento taktil, pertahankan `<section id="cara-order">`, `<section id="faq">`, `<footer>`, dan `#variant-modal` beserta seluruh ID-nya.

### Task 2: Update `styles.css` dengan Palet Strawberry Matcha & Ritme Editorial
**Files:**
- Modify: `styles.css`

- [ ] **Step 1:** Tambahkan token font `--font-serif: 'Newsreader', Georgia, serif` dan `--font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif`.
- [ ] **Step 2:** Atur warna permukaan section sesuai Konsep 1: `body` / `.site-header` / `.hero` pada `Blush Pink` (`#F7C6CF`), `.catalog-section` pada `Blush Soft` (`#FFECEE`), `.bento-section` & `.site-footer` pada `Deep Moss` (`#575527`) dengan aksen `Matcha` (`#DCE9AA`), serta `.order-section` / `.faq-section` pada `Warm Cream` (`#FFF6EE`).
- [ ] **Step 3:** Styling `.spotlight-window` dan `.spotlight-tabs`, serta pastikan `.product-card`, `.product-head`, `.price-row`, dan `.option-list` rapi di `390px` (tidak overflow atau memaksa 2 kolom di mobile).
- [ ] **Step 4:** Pertahankan seluruh styling `.modal-backdrop`, `.modal-panel`, `.mobile-menu`, `:focus-visible`, dan `.skip-link`.

### Task 3: Tambah Logic Read-Only Spotlight & Rotating Hero Phrase di `app.js`
**Files:**
- Modify: `app.js:860-863`

- [ ] **Step 1:** Tanpa mengubah baris 1–860, tambahkan `initHeroRotatingPhrase()` dan `initSpotlight()` di akhir IIFE `app.js` yang membaca `PRODUCTS` dan `buildWaUrl()` secara langsung.
- [ ] **Step 2:** Pastikan `initSpotlight()` merender 6 tab (`canva`, `netflix`, `viu`, `disney`, `capcut`, `hbo`) menggunakan `createEl()`, memperbarui badge/title/summary/harga/link WA, dan aman jika elemen tidak ditemukan.

### Task 4: Verifikasi Live & Visual Check
**Files:**
- Verify: `index.html`, `styles.css`, `app.js`

- [ ] **Step 1:** Jalankan static server lokal (`npx serve .` atau Python `http.server`) dan buka halaman dengan browser subagent di viewport desktop & mobile (`390px`).
- [ ] **Step 2:** Uji klik tab Spotlight, filter kategori katalog, ubah varian/durasi, buka & tutup modal `Semua Varian`, cek link `wa.me`, dan pastikan nol console/CSP error.
