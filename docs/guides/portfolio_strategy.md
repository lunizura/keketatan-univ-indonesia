# Panduan Strategis Optimasi Portofolio Pilihan SNBP & SNBT

> Dataset di situs ini ilustratif (v1 Prototype), bukan resmi. Panduan ini memakai skala kanonis proyek: Sangat Ketat <2,50%, Ketat 2,50%-5,00%, Sedang >5,00%-10,00%, Terbuka >10,00% (rasio = round(peminat/daya tampung)). PTS tidak ikut SNBP/SNBT; PTS hanya pendaftaran mandiri terpisah. Rasio keketatan di sini adalah rasio ilustratif, bukan probabilitas lolos. Aturan jumlah pilihan SNBT (dapat hingga 4 pilihan pada kombinasi tertentu) dan ketentuan lintas provinsi SNBP berubah per tahun - cek snpmb.id.

---

## 1. Kerangka Teori Portofolio Pilihan 3 Tingkat

Dalam seleksi SNBP dan SNBT, setiap peserta berhak memilih hingga 2 program studi (pada jalur sarjana) atau hingga 4 program studi (pada kombinasi sarjana dan vokasi). Struktur pilihan ideal membagi program studi ke dalam tiga tingkatan rasio keketatan ilustratif (rasio ilustratif, bukan probabilitas lolos; hasil nyata bergantung pada nilai/skor peserta, kuota, dan ketentuan resmi tahun berjalan):

### Tingkat 1: Pilihan Impian (Dream / Reach Choice)
- **Karakteristik:** Program studi dengan tingkat keketatan tinggi ($< 2,50\%$) atau ambang batas skor persentil nasional $> 95$.
- **Alokasi:** Ditempatkan sebagai **Pilihan 1**.
- **Tujuan:** Mengakomodasi aspirasi tertinggi peserta tanpa rasa penyesalan jika memiliki rekam jejak rapor atau skor uji coba yang kompetitif.

### Tingkat 2: Pilihan Realistis (Target Choice)
- **Karakteristik:** Program studi dengan tingkat keketatan Ketat/Sedang ($2,50\% - 10,00\%$, relatif lebih longgar dari Pilihan 1) dengan daya tampung yang memadai.
- **Alokasi:** Ditempatkan sebagai **Pilihan 2**.
- **Tujuan:** Menjadi jaring pengaman utama secara relatif: rasio ilustratifnya lebih longgar secara ketat daripada Pilihan 1 (persentase lebih besar, bukan sama). Rasio ini bukan probabilitas lolos, dan dataset di sini bukan data historis resmi.

### Tingkat 3: Pilihan Pengaman (Safety Choice)
- **Karakteristik:** Program studi vokasi terapan (D4) atau universitas regional dengan persentase keketatan Sedang/Terbuka ($> 5,00\%$; dataset ilustratif prototype ini hampir tidak memuat prodi >5%, jadi ambang ini untuk data resmi nyata).
- **Alokasi:** Ditempatkan pada Pilihan 3 atau 4 (jika memanfaatkan opsi multi-jenjang).

---

## 2. Aturan Prioritas Pemilihan (Choice Ordering Rules)

Algoritma sistem seleksi nasional menyeleksi kandidat berdasarkan urutan prioritas:
1. Pilihan 1 dievaluasi terlebih dahulu. Jika peserta memenuhi kriteria passing score / pemeringkatan kuota di Pilihan 1, sistem akan meluluskan peserta pada Pilihan 1.
2. Pilihan 2 baru akan dievaluasi apabila peserta **tidak lolos** pada Pilihan 1.
3. **Peringatan Strategis:** Jangan pernah menempatkan program studi dengan keketatan lebih longgar di Pilihan 1 dan program studi yang jauh lebih ketat di Pilihan 2. Cadangan yang persentase keketatannya sama dengan Pilihan 1 juga bukan jaring pengaman; cadangan harus lebih longgar secara ketat (persentase lebih besar).

---

## 3. Matriks Kombinasi Pemilihan SNBP Berdasarkan Domisili

| Skenario | Pilihan 1 | Pilihan 2 | Status Regulasi |
|---|---|---|---|
| **Dua Prodi Berbeda PTN** | PTN di luar provinsi sekolah | PTN di dalam provinsi sekolah | Sah (Memenuhi syarat minimal 1 PTN lokal) |
| **Dua Prodi Satu PTN** | PTN di dalam provinsi sekolah | PTN di dalam provinsi sekolah | Sah |
| **Satu Prodi Tunggal** | PTN di provinsi mana pun se-Indonesia | Tidak memilih prodi kedua | Sah |
| **Pelanggaran Regulasi** | PTN di luar provinsi sekolah | PTN di luar provinsi sekolah (satu PTN atau beda PTN) | **Gugur Administrasi** |
