# Prototype Indeks Keketatan Perguruan Tinggi Indonesia - Dataset Ilustratif (Bukan Resmi)
### Illustrative Benchmark Dataset (v1 Prototype) - NOT official SNPMB data

> **Dataset Ilustratif (v1 Prototype) - data ilustratif, bukan resmi.** Semua angka daya tampung/peminat di repositori ini adalah contoh sintetis/benchmark untuk demonstrasi antarmuka dan simulator. Angka ini **bukan** data BPPP/SNPMB, **bukan** kompilasi portal resmi, dan tidak boleh dipakai untuk keputusan pendaftaran nyata. Verifikasi angka resmi di https://snpmb.id dan portal penerimaan kampus. SNBP/SNBT hanya untuk PTN (235 prodi ilustratif); 15 PTS (90 prodi) hanya ditampilkan terpisah sebagai contoh jalur mandiri ilustratif karena PTS tidak ikut SNBP/SNBT.

[![CI](https://github.com/lunizura/keketatan-univ-indonesia/actions/workflows/ci.yml/badge.svg)](https://github.com/lunizura/keketatan-univ-indonesia/actions)
[![Dataset](https://img.shields.io/badge/Dataset-325%20Prodi-blue.svg)](data/ptn_keketatan.json)
[![Universities](https://img.shields.io/badge/Universitas-50%20(35%20PTN%20%2B%2015%20PTS)-emerald.svg)](data/metadata.json)
[![Regions](https://img.shields.io/badge/Wilayah-5%20Region%20Nusantara-purple.svg)](data/metadata.json)
[![Contributing](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg)](CODE_OF_CONDUCT.md)
[![License](https://img.shields.io/badge/License-MIT-orange.svg)](LICENSE)
[![Bahasa](https://img.shields.io/badge/Bahasa-Indonesia-gray.svg)](https://lunizura.github.io/keketatan-univ-indonesia/)
[![Live Explorer](https://img.shields.io/badge/Live%20Explorer-GitHub%20Pages-38bdf8)](https://lunizura.github.io/keketatan-univ-indonesia/)

**[Buka Simulasi & Indeks Keketatan (Live Demo) ->](https://lunizura.github.io/keketatan-univ-indonesia/)**

<p align="center">
  <a href="https://lunizura.github.io/keketatan-univ-indonesia/">
    <img src="assets/preview.png" alt="Prototype Indeks Keketatan - Illustrative Benchmark Dataset, bukan resmi / not official SNPMB data, skala kanonis proyek" width="100%">
  </a>
</p>

---

## Bahasa Indonesia

### 1. Latar Belakang & Tujuan
Setiap tahun, ratusan ribu calon mahasiswa baru menghadapi dilema dalam menentukan pilihan program studi pada seleksi nasional penerimaan mahasiswa baru (SNBP dan SNBT) serta seleksi perguruan tinggi swasta terkemuka. Ketimpangan informasi mengenai rasio persaingan nyata (*selectivity ratio*) kerap mengakibatkan pemilihan kombinasi jurusan yang terlalu berisiko (*high-risk portfolio*), ketiadaan jaring pengaman (*safety net*), atau urutan pilihan yang tidak realistis.

Prototype ini mendemonstrasikan cara calon mahasiswa dapat (dengan data resmi dari snpmb.id, bukan angka ilustratif di sini):
- Membandingkan kuota kursi dengan jumlah peminat (di situs ini: angka ilustratif).
- Mengidentifikasi jurusan dengan tingkat persaingan paling ketat dalam dataset ilustratif.
- Membandingkan program studi sejenis lintas kampus: PTN pada SNBP/SNBT, PTS hanya pada bagian mandiri ilustratif terpisah (misal Ilmu Komputer UI/UGM/IPB vs Teknik Informatika ITB/ITS).
- Mensimulasikan kombinasi Pilihan 1 dan Pilihan 2 PTN; PTS hanya sebagai pendaftaran mandiri terpisah di luar pasangan SNBP/SNBT.

---

### 2. Metodologi & Formula Perhitungan

Data diolah menggunakan dua metrik kuantitatif baku:

#### A. Persentase Keketatan (Selectivity Rate)
$$\text{Keketatan} = \left( \frac{\text{Daya Tampung}}{\text{Jumlah Peminat Terakhir}} \right) \times 100\%$$
*Semakin rendah persentasenya, semakin ketat persaingan dalam rasio ilustratif ini. Persentase ini adalah rasio ilustratif (daya tampung dibagi peminat), bukan probabilitas lolos: hasil nyata bergantung pada nilai/skor peserta, kuota, dan ketentuan resmi tahun berjalan.*

Klasifikasi Tingkat Keketatan (skala kanonis proyek ini, bukan skala resmi SNPMB):
- **Sangat Ketat:** $< 2.50\%$ (Sangat ketat dalam dataset ilustratif, lebih dari 40 peminat per kursi, rasio $1 : 40$).
- **Ketat:** $2.50\% - 5.00\%$ (Persaingan tinggi, rasio sekitar $1 : 20$ hingga $1 : 40$).
- **Sedang:** $> 5.00\% - 10.00\%$ (Persaingan moderat, rasio sekitar $1 : 10$ hingga $1 : 20$).
- **Terbuka:** $> 10.00\%$ (Rasio ilustratif relatif lebih longgar, rasio di bawah $1 : 10$; bukan probabilitas lolos).

#### B. Rasio Persaingan (Competition Ratio)
$$\text{Rasio} = 1 : \text{round}\left( \frac{\text{Jumlah Peminat}}{\text{Daya Tampung}} \right)$$
*Contoh:* Rasio $1 : 55$ menandakan bahwa setiap 1 kursi daya tampung diperebutkan oleh 55 orang pendaftar.

---

### 3. Struktur Dokumentasi & Direktori Referensi (Docs Inventory)

Platform ini dilengkapi dengan basis dokumentasi komprehensif yang mencakup glosarium metrik, panduan analitis strategis, profil selektivitas universitas unggulan, serta skrip analitika distribusi:

#### A. Glosarium & Standar Metrik Teknis (`docs/glossary/`)
- [Formula & Metrik Keketatan](docs/glossary/keketatan_metrics.md): Definisi matematika rasio persaingan, rumus normalisasi persentase, dan klasifikasi ambang batas kompetisi.
- [Mekanisme & Kuota Jalur SNBP](docs/glossary/snbp_mechanisms.md): Tata kelola kuota akreditasi sekolah (40%/25%/5%), sistem pemeringkatan elibilitas siswa, dan faktor sertifikat prestasi.
- [Standar Skor UTBK & Desil SNBT](docs/glossary/snbt_utbk_scoring.md): Struktur subtes Tes Potensi Skolastik (TPS), Literasi Bahasa, Penalaran Matematika, dan rentang desil skor.
- [Daya Tampung & Pergeseran Kapasitas](docs/glossary/daya_tampung.md): Analisis pergeseran alokasi kursi minimum SNBP (20%), SNBT (40%), dan Mandiri (maksimal 30-50%).
- [Konversi Akreditasi BAN-PT & LAM](docs/glossary/akreditasi.md): Panduan kesetaraan status Akreditasi Unggul, Baik Sekali, Baik terhadap standar mutu nasional.

#### B. Panduan Analitis Strategis (`docs/guides/`)
- [Optimasi Portofolio Risiko SNBP & SNBT](docs/guides/portfolio_strategy.md): Panduan mitigasi risiko pemilihan 2 program studi, aturan urutan prioritas non-inversi, dan formasi jaring pengaman.
- [Analisis Disparitas Selektivitas Regional](docs/guides/regional_analysis.md): Kajian analitis komparatif tingkat keketatan antara klaster Pulau Jawa vs luar Pulau Jawa.

#### C. Profil Selektivitas 26 Institusi Unggulan (`docs/universities/`)
Profil institusional dengan tabel keketatan **ilustratif** (bukan resmi; nilai tabel dapat berbeda dari dataset dan tidak boleh dikutip sebagai data resmi):
- **Jawa:**
  - [Universitas Indonesia (UI)](docs/universities/ui.md)
  - [Institut Teknologi Bandung (ITB)](docs/universities/itb.md)
  - [Universitas Gadjah Mada (UGM)](docs/universities/ugm.md)
  - [Universitas Airlangga (UNAIR)](docs/universities/unair.md)
  - [Institut Teknologi Sepuluh Nopember (ITS)](docs/universities/its.md)
  - [Universitas Padjadjaran (UNPAD)](docs/universities/unpad.md)
  - [Universitas Diponegoro (UNDIP)](docs/universities/undip.md)
  - [Institut Pertanian Bogor (IPB)](docs/universities/ipb.md)
  - [Universitas Brawijaya (UB)](docs/universities/ub.md)
  - [Universitas Sebelas Maret (UNS)](docs/universities/uns.md)
  - [Universitas Negeri Yogyakarta (UNY)](docs/universities/uny.md)
  - [Universitas Negeri Semarang (UNNES)](docs/universities/unnes.md)
  - [Universitas Pendidikan Indonesia (UPI)](docs/universities/upi.md)
  - [Universitas Negeri Jakarta (UNJ)](docs/universities/unj.md)
  - [Universitas Jenderal Soedirman (UNSOED)](docs/universities/unsoed.md)
  - [Telkom University (TELKOM)](docs/universities/telkom.md)
  - [Bina Nusantara University (BINUS)](docs/universities/binus.md)
- **Sumatera:**
  - [Universitas Sumatera Utara (USU)](docs/universities/usu.md)
  - [Universitas Andalas (UNAND)](docs/universities/unand.md)
  - [Universitas Sriwijaya (UNSRI)](docs/universities/unsri.md)
  - [Universitas Lampung (UNILA)](docs/universities/unila.md)
  - [Universitas Syiah Kuala (USK)](docs/universities/usk.md)
  - [Universitas Riau (UNRI)](docs/universities/unri.md)
- **Sulawesi:**
  - [Universitas Hasanuddin (UNHAS)](docs/universities/unhas.md)
  - [Universitas Sam Ratulangi (UNSRAT)](docs/universities/unsrat.md)
- **Bali-Nusa Tenggara:**
  - [Universitas Udayana (UNUD)](docs/universities/unud.md)

#### D. Perangkat Analisis Data Desil (`scripts/` & `data/`)
- [Skrip Ekspor Desil Keketatan Nasional](scripts/export_selectivity_deciles.py): Perangkat kalkulasi distribusi desil D1-D9 untuk jalur SNBP dan SNBT secara menyeluruh dan per-rumpun.
- [Dataset Distribusi Desil](data/selectivity_deciles.json): Keluaran statistik siap pakai yang merinci ambang batas kuartil dan desil dataset ilustratif.

---

### 4. Cakupan 50 Perguruan Tinggi Indonesia (35 PTN & 15 PTS)

Dataset ilustratif mencakup 50 institusi di 5 wilayah. Akreditasi **tidak diverifikasi** dalam dataset ini (kolom akreditasi ditandai belum diverifikasi; periksa BAN-PT/LAM), jadi tidak ada klaim semua institusi/prodi berakreditasi Unggul:

| No | Singkatan | Nama Lengkap Perguruan Tinggi | Tipe | Wilayah | Kota / Lokasi | Akreditasi | Status Klaster |
| :---: | :--- | :--- | :---: | :---: | :--- | :---: | :---: |
| 1 | UI | Universitas Indonesia | PTN | Jawa | Depok | belum diverifikasi | PTN-BH |
| 2 | ITB | Institut Teknologi Bandung | PTN | Jawa | Bandung | belum diverifikasi | PTN-BH |
| 3 | UGM | Universitas Gadjah Mada | PTN | Jawa | Sleman / Yogyakarta | belum diverifikasi | PTN-BH |
| 4 | IPB | IPB University | PTN | Jawa | Bogor | belum diverifikasi | PTN-BH |
| 5 | UNAIR | Universitas Airlangga | PTN | Jawa | Surabaya | belum diverifikasi | PTN-BH |
| 6 | ITS | Institut Teknologi Sepuluh Nopember | PTN | Jawa | Surabaya | belum diverifikasi | PTN-BH |
| 7 | UNDIP | Universitas Diponegoro | PTN | Jawa | Semarang | belum diverifikasi | PTN-BH |
| 8 | UB | Universitas Brawijaya | PTN | Jawa | Malang | belum diverifikasi | PTN-BH |
| 9 | UNPAD | Universitas Padjadjaran | PTN | Jawa | Sumedang / Bandung | belum diverifikasi | PTN-BH |
| 10 | UNS | Universitas Sebelas Maret | PTN | Jawa | Surakarta | belum diverifikasi | PTN-BH |
| 11 | UPI | Universitas Pendidikan Indonesia | PTN | Jawa | Bandung | belum diverifikasi | PTN-BH |
| 12 | UNSOED | Universitas Jenderal Soedirman | PTN | Jawa | Purwokerto | belum diverifikasi | PTN-BLU |
| 13 | UNY | Universitas Negeri Yogyakarta | PTN | Jawa | Yogyakarta | belum diverifikasi | PTN-BH |
| 14 | UNNES | Universitas Negeri Semarang | PTN | Jawa | Semarang | belum diverifikasi | PTN-BH |
| 15 | UNESA | Universitas Negeri Surabaya | PTN | Jawa | Surabaya | belum diverifikasi | PTN-BH |
| 16 | UM | Universitas Negeri Malang | PTN | Jawa | Malang | belum diverifikasi | PTN-BH |
| 17 | UNJ | Universitas Negeri Jakarta | PTN | Jawa | Jakarta Timur | belum diverifikasi | PTN-BH |
| 18 | UPNVJ | UPN Veteran Jakarta | PTN | Jawa | Jakarta Selatan | belum diverifikasi | PTN-BLU |
| 19 | UPNVYK | UPN Veteran Yogyakarta | PTN | Jawa | Sleman | belum diverifikasi | PTN-BLU |
| 20 | UPNVJT | UPN Veteran Jawa Timur | PTN | Jawa | Surabaya | belum diverifikasi | PTN-BLU |
| 21 | UNTIRTA | Universitas Sultan Ageng Tirtayasa | PTN | Jawa | Serang | belum diverifikasi | PTN-BLU |
| 22 | USU | Universitas Sumatera Utara | PTN | Sumatera | Medan | belum diverifikasi | PTN-BH |
| 23 | UNAND | Universitas Andalas | PTN | Sumatera | Padang | belum diverifikasi | PTN-BH |
| 24 | UNSRI | Universitas Sriwijaya | PTN | Sumatera | Palembang / Indralaya | belum diverifikasi | PTN-BH |
| 25 | UNILA | Universitas Lampung | PTN | Sumatera | Bandar Lampung | belum diverifikasi | PTN-BLU |
| 26 | UNP | Universitas Negeri Padang | PTN | Sumatera | Padang | belum diverifikasi | PTN-BH |
| 27 | USK | Universitas Syiah Kuala | PTN | Sumatera | Banda Aceh | belum diverifikasi | PTN-BH |
| 28 | UNRI | Universitas Riau | PTN | Sumatera | Pekanbaru | belum diverifikasi | PTN-BLU |
| 29 | UNMUL | Universitas Mulawarman | PTN | Kalimantan | Samarinda | belum diverifikasi | PTN-BLU |
| 30 | ULM | Universitas Lambung Mangkurat | PTN | Kalimantan | Banjarmasin | belum diverifikasi | PTN-BLU |
| 31 | UNTAN | Universitas Tanjungpura | PTN | Kalimantan | Pontianak | belum diverifikasi | PTN-BLU |
| 32 | UNHAS | Universitas Hasanuddin | PTN | Sulawesi | Makassar | belum diverifikasi | PTN-BH |
| 33 | UNSRAT | Universitas Sam Ratulangi | PTN | Sulawesi | Manado | belum diverifikasi | PTN-BLU |
| 34 | UNUD | Universitas Udayana | PTN | Bali-Nusa Tenggara | Badung / Denpasar | belum diverifikasi | PTN-BLU |
| 35 | UNRAM | Universitas Mataram | PTN | Bali-Nusa Tenggara | Mataram | belum diverifikasi | PTN-BLU |
| 36 | TELKOM | Telkom University | PTS | Jawa | Bandung | belum diverifikasi | PTS (mandiri ilustratif) |
| 37 | BINUS | Bina Nusantara University | PTS | Jawa | Jakarta Barat | belum diverifikasi | PTS (mandiri ilustratif) |
| 38 | UII | Universitas Islam Indonesia | PTS | Jawa | Sleman | belum diverifikasi | PTS (mandiri ilustratif) |
| 39 | UMY | Universitas Muhammadiyah Yogyakarta | PTS | Jawa | Bantul | belum diverifikasi | PTS (mandiri ilustratif) |
| 40 | UNPAR | Universitas Katolik Parahyangan | PTS | Jawa | Bandung | belum diverifikasi | PTS (mandiri ilustratif) |
| 41 | ATMAJAYA | Unika Atma Jaya | PTS | Jawa | Jakarta Selatan | belum diverifikasi | PTS (mandiri ilustratif) |
| 42 | UPH | Universitas Pelita Harapan | PTS | Jawa | Tangerang | belum diverifikasi | PTS (mandiri ilustratif) |
| 43 | TRISAKTI | Universitas Trisakti | PTS | Jawa | Jakarta Barat | belum diverifikasi | PTS (mandiri ilustratif) |
| 44 | UNTAR | Universitas Tarumanagara | PTS | Jawa | Jakarta Barat | belum diverifikasi | PTS (mandiri ilustratif) |
| 45 | UMN | Universitas Multimedia Nusantara | PTS | Jawa | Tangerang | belum diverifikasi | PTS (mandiri ilustratif) |
| 46 | PETRA | Universitas Kristen Petra | PTS | Jawa | Surabaya | belum diverifikasi | PTS (mandiri ilustratif) |
| 47 | UMS | Universitas Muhammadiyah Surakarta | PTS | Jawa | Surakarta | belum diverifikasi | PTS (mandiri ilustratif) |
| 48 | PRESUNIV | President University | PTS | Jawa | Cikarang | belum diverifikasi | PTS (mandiri ilustratif) |
| 49 | USD | Universitas Sanata Dharma | PTS | Jawa | Sleman / Yogyakarta | belum diverifikasi | PTS (mandiri ilustratif) |
| 50 | MERCU | Universitas Mercu Buana | PTS | Jawa | Jakarta Barat | belum diverifikasi | PTS (mandiri ilustratif) |

---

### 5. Fitur Utama Platform

1. **Peringkat Terketat Nasional (National Leaderboard):**
   - Menampilkan 50 jurusan teratas dalam dataset ilustratif. SNBP/SNBT: PTN saja; PTS hanya pada tab Mandiri PTS (Ilustratif).
   - Filter dinamis berdasarkan:
     - Jalur seleksi (SNBT vs SNBP).
     - Rumpun keilmuan (Sains & Teknologi vs Sosial & Humaniora; bukan jalur seleksi SNBT).
     - Jalur menentukan tipe: SNBP/SNBT = PTN saja, Mandiri = PTS saja.
     - Wilayah geografis (Semua, Jawa, Sumatera, Kalimantan, Sulawesi, Bali-Nusa Tenggara).
   - Lencana status visual PTN/PTS dan tag wilayah untuk setiap baris data.

2. **Komparasi Antar-Kampus (Head-to-Head Comparison):**
   - Membandingkan angka ilustratif program studi sejenis; SNBP/SNBT hanya PTN, PTS hanya mandiri ilustratif.
   - Visualisasi kartu ringkasan komparasi lengkap dengan indikator kampus terketat versus kampus paling rasional/terbuka.

3. **Kalkulator & Simulator Strategi Portofolio (Choice Portfolio Simulator):**
   - Menguji kombinasi Pilihan 1 dan Pilihan 2 PTN; PTS hanya sebagai mandiri terpisah.
   - Deteksi otomatis profil risiko:
     - *Risiko Ekstrem:* Kedua pilihan berkeketatan $< 2.5\%$.
     - *Urutan Terbalik / Sama Ketat:* Cadangan justru lebih ketat daripada Pilihan 1, atau sama ketatnya (persentase sama). Keduanya bukan jaring pengaman; seimbang mensyaratkan cadangan lebih longgar secara ketat (persentase lebih besar, bukan sama).
     - *PTN + PTS mandiri terpisah:* PTS bukan Pilihan 2 SNBP/SNBT; urutan terbalik tetap diperingatkan, dan pilihan ganda tidak pernah disebut ideal.
   - Dilengkapi preset siap pakai, termasuk contoh PTN + PTS mandiri terpisah dan preset Seimbang yang tidak terbalik.

4. **Direktori Jelajah & Modal Detail:**
   - Filter komprehensif berdasarkan rumpun, wilayah geografis, tipe institusi, kampus spesifik, .
   - Modal detail dengan riwayat peminat ilustratif (IPB Kedokteran hanya 2024; tidak ada riwayat 2022-2023), kurikulum inti, prospek karir, serta tautan portal penerimaan institusi.

5. **Antarmuka Bahasa Indonesia:**
   - Antarmuka Bahasa Indonesia penuh untuk siswa Kelas 12 (tanpa campuran EN/ID).

---

### 6. Struktur Berkas & Data Terbuka (Open Data)

Dataset disediakan secara terbuka dan terstandardisasi dalam beberapa format:
- `data/ptn_keketatan.json`: Dataset ilustratif 325 prodi (235 PTN SNBP/SNBT ilustratif + 90 PTS mandiri ilustratif, tanpa field snbp/snbt untuk PTS). Kode adalah `kode_ilustratif` unik, bukan kode prodi resmi.
- `data/ptn_keketatan.js`: Format JavaScript runtime siap pakai untuk antarmuka web statis.
- `data/ptn_keketatan.csv`: Format tabular CSV untuk analisis statistik, Google Sheets, dan pandas.
- `data/selectivity_deciles.json`: Desil ilustratif SNBP/SNBT khusus PTN, plus desil mandiri PTS terpisah.
- `data/metadata.json`: Metadata pembaruan, total entri institusi dan program studi, serta lisensi.
- `scripts/build_ptn_dataset.py`: Skrip regenerasi dataset ilustratif (bukan pengunduh data resmi).
- `scripts/export_selectivity_deciles.py`: Skrip kalkulasi distribusi desil dan ringkasan eksekutif.

---

### 7. Desain Antarmuka & Arsitektur Visual (Editorial Data-Journalism)

Antarmuka web (`index.html`) mengadopsi standar visual jurnalisme data institusional:
- **Sistem Palet Obsidian & Indigo:** Memadukan warna obsidian gelap (`#0a1128`, `#001f54`) pada area masthead dan hero dengan latar kanvas pualam hangat (`#f8fafc`) serta garis batas halus (`#e2e8f0`).
- **Tipografi Dual-Engine:** Menggunakan `Plus Jakarta Sans` untuk judul dan teks naratif, serta `JetBrains Mono` (`font-variant-numeric: tabular-nums`) untuk penyelarasan data kuota, pendaftar, dan rasio.
- **Medali Peringkat & Indikator Kepadatan Persaingan:** Peringkat Top 3 dilengkapi medali emas, perak, dan perunggu. Rasio persaingan (1 : N) dilengkapi meteran batang horizontal interaktif yang merefleksikan tingkat risiko kursi secara visual.
- **Kartu Evaluasi Strategi Cerdas:** Hasil simulasi portofolio disajikan dengan garis batas aksen warna, indikator status risiko, dan rekomendasi mitigasi pemilihan program studi.
- **Ketergantungan eksternal (jujur):** situs memakai Tailwind Play CDN 3.4.17 (compiler JIT di browser, butuh `unsafe-eval`) dan Google Fonts, jadi klaim zero-heavy-dependencies tidak benar. CDN Tailwind tidak mengirim header CORS sehingga SRI tidak dapat dipasang tanpa memblokir skrip; CSP meta membatasi sumber skrip. Perbaikan jangka panjang: build Tailwind statis terkompilasi yang divendor.

---

## English

### 1. Overview & Educational Context
> **Illustrative Benchmark Dataset (v1 Prototype): all figures are synthetic demonstration data, not official SNPMB data.**

Every academic cycle, hundreds of thousands of prospective students across Indonesia navigate admissions for top public universities (PTN) via national tracks (SNBP achievement track and SNBT computer-based entrance examination) as well as premier private institutions (PTS) via their respective entrance mechanisms.

Information asymmetry often leads students to select poorly calibrated choice pairs (such as placing two ultra-selective programs in both slots or omitting safety nets), resulting in unnecessary rejection across both options. This platform bridges that gap by providing transparent, structured analytics on university selectivity ratios, historical applicant trajectories, and portfolio risk calibration across 50 top universities (35 PTN & 15 PTS) spanning 5 major Indonesian island regions.

---

### 2. Mathematical Methodology

Selectivity is modeled using two standard quantitative metrics:

#### A. Selectivity Rate (Percentage)
$$\text{Selectivity Rate} = \left( \frac{\text{Quota (Daya Tampung)}}{\text{Applicants (Peminat)}} \right) \times 100\%$$
*A lower percentage indicates a more selective program in this illustrative ratio. It is an illustrative ratio (quota divided by applicants), not a probability of admission.*

Classification Thresholds (canonical project scale, not an official SNPMB scale):
- **Very Competitive:** $< 2.50\%$ (National peak competition, applicant-to-quota ratio $> 1 : 40$).
- **Competitive:** $2.50\% - 5.00\%$ (High competition, ratio between $1 : 20$ and $1 : 40$).
- **Moderate:** $> 5.00\% - 10.00\%$ (Balanced competition, ratio between $1 : 10$ and $1 : 20$).
- **Open / Accessible:** $> 10.00\%$ (More accessible, ratio $< 1 : 10$).

#### B. Competition Ratio
$$\text{Competition Ratio} = 1 : \text{round}\left( \frac{\text{Applicants}}{\text{Quota}} \right)$$
*Example:* A $1 : 55$ ratio implies that 55 applicants compete for a single available seat.

---

### 3. Nationwide Institutional Scope

The illustrative dataset covers 50 institutions across 5 geographical zones. Accreditation is not verified in this dataset:
- **Java (Jawa):** 21 PTN (UI, ITB, UGM, IPB, UNAIR, ITS, UNDIP, UB, UNPAD, UNS, UPI, UNSOED, UNY, UNNES, UNESA, UM, UNJ, UPNVJ, UPNVYK, UPNVJT, UNTIRTA) and 15 PTS (Telkom University, Binus University, UII, UMY, UNPAR, Atma Jaya, UPH, Trisakti, Untar, UMN, Petra Christian University, UMS, President University, Sanata Dharma, Mercu Buana).
- **Sumatra:** 7 PTN (USU, UNAND, UNSRI, UNILA, UNP, USK, UNRI).
- **Kalimantan:** 3 PTN (UNMUL, ULM, UNTAN).
- **Sulawesi:** 2 PTN (UNHAS, UNSRAT).
- **Bali & Nusa Tenggara:** 2 PTN (UNUD, UNRAM).

---

### 4. Key Platform Capabilities

- **Illustrative Leaderboard:** SNBP/SNBT views are PTN-only; PTS appears only in the separate Independent PTS (Illustrative) view.
- **Multi-Campus Comparison:** PTN-only for SNBP/SNBT; PTS only under independent-admission illustrative data.
- **Choice Portfolio Simulator:** Detects duplicate choices, inverted or equally selective backups (including PTN+PTS; equal is not a safety net, balanced requires the backup to be strictly less selective), and extreme risk; PTS is separate independent admission, never an SNBP/SNBT Choice 2, and its output card is labelled as separate independent PTS admission.
- **Directory:** Illustrative applicant history (IPB Medicine 2024 only) and links to university admission portals.
- **Language:** Indonesian-only interface for Kelas 12 students; no partial EN/ID mix.
- **Open Data Distribution:** Machine-readable datasets exported in JSON and CSV for researchers, educators, and prospective applicants.

---

### 5. Editorial UI Design & Visual Data-Journalism Architecture

The interactive platform (`index.html`) implements institutional data-journalism design standards:
- **Obsidian & Sovereign Indigo Palette:** Combines deep dark obsidian tones (`#0a1128`, `#001f54`) in the masthead and hero with a crisp warm alabaster canvas (`#f8fafc`) and hairline borders (`#e2e8f0`).
- **Dual-Engine Typography:** Utilizes `Plus Jakarta Sans` for editorial typography and `JetBrains Mono` (`font-variant-numeric: tabular-nums`) for tabular number alignment across quotas, applicants, and percentages.
- **Rank Medallions & Inline Competition Density Meters:** Top 3 leaderboard entries feature gold, silver, and bronze medallions. Competition ratios (1 : N) feature dynamic horizontal density progress bars.
- **Intelligent Strategy Assessment Card:** Portfolio simulation outcomes are delivered with colored status accents, risk level gauges, and actionable strategic advice.
- **External dependencies (honest):** Tailwind Play CDN 3.4.17 (in-browser JIT, requires unsafe-eval) plus Google Fonts; not zero-dependency. That CDN sends no CORS headers, so SRI would block the script; a meta CSP restricts script sources. Long-term fix: vendored precompiled Tailwind.

---

### 6. Data Citation & License

- **Data provenance:** Illustrative Benchmark Dataset (v1 Prototype), hand-authored synthetic benchmark figures. NOT compiled from BPPP/SNPMB or university portals. Official figures: https://snpmb.id
- **License:** Code and illustrative dataset under the [MIT License](LICENSE). The dataset contains no official admissions data.

> **Unofficial / tidak resmi:** not affiliated with any university or SNPMB. All figures are illustrative; always verify on the official portal before applying.


## AI disclosure & evaluation honesty

AI assistance was used for code, synthetic illustrative data generation, copy editing, and demo voiceover. No real Kelas 12 user testing has been done yet. Any S1–S5 persona table is **Synthetic Edge-Case Scenarios (Not User Testing)** — simulated walkthroughs, not participants, quotes, or validation. The prototype **demonstrates** a lightweight pair-calibration check to test with real students; it does not prove effectiveness.
