window.KEKETATAN_METADATA = {
  "title": "Illustrative Benchmark Dataset (v1 Prototype) - Keketatan Perguruan Tinggi Indonesia",
  "dataset_label_id": "Dataset Ilustratif (v1 Prototype) - data ilustratif, bukan resmi",
  "dataset_label_en": "Illustrative Benchmark Dataset (v1 Prototype) - illustrative data, not official",
  "description": "PROTOTYPE ONLY: synthetic/illustrative benchmark figures for demonstrating the interface and simulator. NOT official SNPMB/BPPP data, NOT compiled from official releases, and must not be used for real application decisions. Verify all figures on the official SNPMB portal (snpmb.id) and university admissions pages.",
  "provenance": "Hand-authored illustrative benchmark values (round-number, monotonic trends). No official dataset was ingested. PTS rows are illustrative independent-admission (mandiri) examples only; private universities do not take part in SNBP/SNBT, so PTS rows have no snbp/snbt fields.",
  "last_updated_date": "23 December 2026 (added illustrative Sedang/Terbuka safety-net examples)",
  "total_prodi": 325,
  "total_universitas": 50,
  "total_ptn": 35,
  "total_pts": 15,
  "ptn_prodi": 235,
  "pts_prodi": 90,
  "ptn_list": [
    "UI",
    "ITB",
    "UGM",
    "IPB",
    "UNAIR",
    "ITS",
    "UNDIP",
    "UB",
    "UNPAD",
    "UNS",
    "UPI",
    "UNSOED",
    "UNY",
    "UNNES",
    "UNESA",
    "UM",
    "UNJ",
    "UPNVJ",
    "UPNVYK",
    "UPNVJT",
    "UNTIRTA",
    "USU",
    "UNAND",
    "UNSRI",
    "UNILA",
    "UNP",
    "USK",
    "UNRI",
    "UNMUL",
    "ULM",
    "UNTAN",
    "UNHAS",
    "UNSRAT",
    "UNUD",
    "UNRAM"
  ],
  "pts_list": [
    "TELKOM",
    "BINUS",
    "UII",
    "UMY",
    "UNPAR",
    "ATMAJAYA",
    "UPH",
    "TRISAKTI",
    "UNTAR",
    "UMN",
    "PETRA",
    "UMS",
    "PRESUNIV",
    "USD",
    "MERCU"
  ],
  "source": "Illustrative benchmark dataset authored for this prototype; no official source. Official figures: https://snpmb.id",
  "kode_status": "kode_ilustratif values are invented unique placeholders, not official SNPMB program codes.",
  "accreditation_status": "Accreditation is not verified in this dataset (belum diverifikasi); check BAN-PT/LAM.",
  "thresholds_canonical": {
    "Sangat Ketat": "<2.50%",
    "Ketat": "2.50-5.00%",
    "Sedang": ">5.00-10.00%",
    "Terbuka": ">10.00%",
    "ratio": "1 : round(peminat/daya_tampung)"
  },
  "license": "Code MIT. Illustrative dataset: MIT as original prototype material; it contains no official admissions data."
};
window.PTN_CATALOG = {
  "UI": {
    "id": "UI",
    "nama": "Universitas Indonesia",
    "nama_en": "University of Indonesia",
    "singkatan": "UI",
    "kota": "Depok",
    "provinsi": "Jawa Barat / DKI Jakarta",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1849,
    "website": "https://www.ui.ac.id",
    "spmb_url": "https://penerimaan.ui.ac.id",
    "warna": "#FACC15"
  },
  "ITB": {
    "id": "ITB",
    "nama": "Institut Teknologi Bandung",
    "nama_en": "Bandung Institute of Technology",
    "singkatan": "ITB",
    "kota": "Bandung",
    "provinsi": "Jawa Barat",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1920,
    "website": "https://www.itb.ac.id",
    "spmb_url": "https://admission.itb.ac.id",
    "warna": "#0284C7"
  },
  "UGM": {
    "id": "UGM",
    "nama": "Universitas Gadjah Mada",
    "nama_en": "Gadjah Mada University",
    "singkatan": "UGM",
    "kota": "Sleman / Yogyakarta",
    "provinsi": "D.I. Yogyakarta",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1949,
    "website": "https://ugm.ac.id",
    "spmb_url": "https://um.ugm.ac.id",
    "warna": "#EAB308"
  },
  "IPB": {
    "id": "IPB",
    "nama": "IPB University",
    "nama_en": "IPB University",
    "singkatan": "IPB",
    "kota": "Bogor",
    "provinsi": "Jawa Barat",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1963,
    "website": "https://ipb.ac.id",
    "spmb_url": "https://admisi.ipb.ac.id",
    "warna": "#1D4ED8"
  },
  "UNAIR": {
    "id": "UNAIR",
    "nama": "Universitas Airlangga",
    "nama_en": "Airlangga University",
    "singkatan": "UNAIR",
    "kota": "Surabaya",
    "provinsi": "Jawa Timur",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1954,
    "website": "https://unair.ac.id",
    "spmb_url": "https://ppmb.unair.ac.id",
    "warna": "#F59E0B"
  },
  "ITS": {
    "id": "ITS",
    "nama": "Institut Teknologi Sepuluh Nopember",
    "nama_en": "Sepuluh Nopember Institute of Technology",
    "singkatan": "ITS",
    "kota": "Surabaya",
    "provinsi": "Jawa Timur",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1957,
    "website": "https://www.its.ac.id",
    "spmb_url": "https://admission.its.ac.id",
    "warna": "#0284C7"
  },
  "UNDIP": {
    "id": "UNDIP",
    "nama": "Universitas Diponegoro",
    "nama_en": "Diponegoro University",
    "singkatan": "UNDIP",
    "kota": "Semarang",
    "provinsi": "Jawa Tengah",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1957,
    "website": "https://undip.ac.id",
    "spmb_url": "https://pmb.undip.ac.id",
    "warna": "#1E40AF"
  },
  "UB": {
    "id": "UB",
    "nama": "Universitas Brawijaya",
    "nama_en": "Brawijaya University",
    "singkatan": "UB",
    "kota": "Malang",
    "provinsi": "Jawa Timur",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1963,
    "website": "https://ub.ac.id",
    "spmb_url": "https://selma.ub.ac.id",
    "warna": "#2563EB"
  },
  "UNPAD": {
    "id": "UNPAD",
    "nama": "Universitas Padjadjaran",
    "nama_en": "Padjadjaran University",
    "singkatan": "UNPAD",
    "kota": "Sumedang / Bandung",
    "provinsi": "Jawa Barat",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1957,
    "website": "https://unpad.ac.id",
    "spmb_url": "https://smup.unpad.ac.id",
    "warna": "#F97316"
  },
  "UNS": {
    "id": "UNS",
    "nama": "Universitas Sebelas Maret",
    "nama_en": "Sebelas Maret University",
    "singkatan": "UNS",
    "kota": "Surakarta",
    "provinsi": "Jawa Tengah",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1976,
    "website": "https://uns.ac.id",
    "spmb_url": "https://spmb.uns.ac.id",
    "warna": "#0284C7"
  },
  "UPI": {
    "id": "UPI",
    "nama": "Universitas Pendidikan Indonesia",
    "nama_en": "Indonesia University of Education",
    "singkatan": "UPI",
    "kota": "Bandung",
    "provinsi": "Jawa Barat",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1954,
    "website": "https://upi.edu",
    "spmb_url": "https://pmb.upi.edu",
    "warna": "#DC2626"
  },
  "UNSOED": {
    "id": "UNSOED",
    "nama": "Universitas Jenderal Soedirman",
    "nama_en": "Jenderal Soedirman University",
    "singkatan": "UNSOED",
    "kota": "Purwokerto",
    "provinsi": "Jawa Tengah",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BLU",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1963,
    "website": "https://unsoed.ac.id",
    "spmb_url": "https://spmb.unsoed.ac.id",
    "warna": "#EAB308"
  },
  "UNY": {
    "id": "UNY",
    "nama": "Universitas Negeri Yogyakarta",
    "nama_en": "Yogyakarta State University",
    "singkatan": "UNY",
    "kota": "Yogyakarta",
    "provinsi": "D.I. Yogyakarta",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1964,
    "website": "https://uny.ac.id",
    "spmb_url": "https://pmb.uny.ac.id",
    "warna": "#0284C7"
  },
  "UNNES": {
    "id": "UNNES",
    "nama": "Universitas Negeri Semarang",
    "nama_en": "Semarang State University",
    "singkatan": "UNNES",
    "kota": "Semarang",
    "provinsi": "Jawa Tengah",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1965,
    "website": "https://unnes.ac.id",
    "spmb_url": "https://spmb.unnes.ac.id",
    "warna": "#EAB308"
  },
  "UNESA": {
    "id": "UNESA",
    "nama": "Universitas Negeri Surabaya",
    "nama_en": "Surabaya State University",
    "singkatan": "UNESA",
    "kota": "Surabaya",
    "provinsi": "Jawa Timur",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1964,
    "website": "https://unesa.ac.id",
    "spmb_url": "https://admisi.unesa.ac.id",
    "warna": "#2563EB"
  },
  "UM": {
    "id": "UM",
    "nama": "Universitas Negeri Malang",
    "nama_en": "State University of Malang",
    "singkatan": "UM",
    "kota": "Malang",
    "provinsi": "Jawa Timur",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1954,
    "website": "https://um.ac.id",
    "spmb_url": "https://seleksi.um.ac.id",
    "warna": "#1D4ED8"
  },
  "UNJ": {
    "id": "UNJ",
    "nama": "Universitas Negeri Jakarta",
    "nama_en": "State University of Jakarta",
    "singkatan": "UNJ",
    "kota": "Jakarta Timur",
    "provinsi": "DKI Jakarta",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1964,
    "website": "https://unj.ac.id",
    "spmb_url": "https://penmaba.unj.ac.id",
    "warna": "#16A34A"
  },
  "UPNVJ": {
    "id": "UPNVJ",
    "nama": "UPN Veteran Jakarta",
    "nama_en": "UPN Veteran Jakarta",
    "singkatan": "UPNVJ",
    "kota": "Jakarta Selatan",
    "provinsi": "DKI Jakarta",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BLU",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1967,
    "website": "https://upnvj.ac.id",
    "spmb_url": "https://penmaru.upnvj.ac.id",
    "warna": "#16A34A"
  },
  "UPNVYK": {
    "id": "UPNVYK",
    "nama": "UPN Veteran Yogyakarta",
    "nama_en": "UPN Veteran Yogyakarta",
    "singkatan": "UPNVYK",
    "kota": "Sleman",
    "provinsi": "D.I. Yogyakarta",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BLU",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1958,
    "website": "https://upnyk.ac.id",
    "spmb_url": "https://pmb.upnyk.ac.id",
    "warna": "#15803D"
  },
  "UPNVJT": {
    "id": "UPNVJT",
    "nama": "UPN Veteran Jawa Timur",
    "nama_en": "UPN Veteran East Java",
    "singkatan": "UPNVJT",
    "kota": "Surabaya",
    "provinsi": "Jawa Timur",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BLU",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1959,
    "website": "https://upnjatim.ac.id",
    "spmb_url": "https://simaba.upnjatim.ac.id",
    "warna": "#166534"
  },
  "UNTIRTA": {
    "id": "UNTIRTA",
    "nama": "Universitas Sultan Ageng Tirtayasa",
    "nama_en": "Sultan Ageng Tirtayasa University",
    "singkatan": "UNTIRTA",
    "kota": "Serang",
    "provinsi": "Banten",
    "wilayah": "Jawa",
    "tipe": "PTN",
    "klaster": "PTN-BLU",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1981,
    "website": "https://untirta.ac.id",
    "spmb_url": "https://spmb.untirta.ac.id",
    "warna": "#B45309"
  },
  "USU": {
    "id": "USU",
    "nama": "Universitas Sumatera Utara",
    "nama_en": "University of North Sumatra",
    "singkatan": "USU",
    "kota": "Medan",
    "provinsi": "Sumatera Utara",
    "wilayah": "Sumatera",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1952,
    "website": "https://usu.ac.id",
    "spmb_url": "https://penerimaan.usu.ac.id",
    "warna": "#16A34A"
  },
  "UNAND": {
    "id": "UNAND",
    "nama": "Universitas Andalas",
    "nama_en": "Andalas University",
    "singkatan": "UNAND",
    "kota": "Padang",
    "provinsi": "Sumatera Barat",
    "wilayah": "Sumatera",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1955,
    "website": "https://unand.ac.id",
    "spmb_url": "https://pmb.unand.ac.id",
    "warna": "#15803D"
  },
  "UNSRI": {
    "id": "UNSRI",
    "nama": "Universitas Sriwijaya",
    "nama_en": "Sriwijaya University",
    "singkatan": "UNSRI",
    "kota": "Palembang / Indralaya",
    "provinsi": "Sumatera Selatan",
    "wilayah": "Sumatera",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1960,
    "website": "https://unsri.ac.id",
    "spmb_url": "https://usm.unsri.ac.id",
    "warna": "#D97706"
  },
  "UNILA": {
    "id": "UNILA",
    "nama": "Universitas Lampung",
    "nama_en": "Lampung University",
    "singkatan": "UNILA",
    "kota": "Bandar Lampung",
    "provinsi": "Lampung",
    "wilayah": "Sumatera",
    "tipe": "PTN",
    "klaster": "PTN-BLU",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1965,
    "website": "https://unila.ac.id",
    "spmb_url": "https://simanila.unila.ac.id",
    "warna": "#2563EB"
  },
  "UNP": {
    "id": "UNP",
    "nama": "Universitas Negeri Padang",
    "nama_en": "Padang State University",
    "singkatan": "UNP",
    "kota": "Padang",
    "provinsi": "Sumatera Barat",
    "wilayah": "Sumatera",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1954,
    "website": "https://unp.ac.id",
    "spmb_url": "https://spmb.unp.ac.id",
    "warna": "#E11D48"
  },
  "USK": {
    "id": "USK",
    "nama": "Universitas Syiah Kuala",
    "nama_en": "Syiah Kuala University",
    "singkatan": "USK",
    "kota": "Banda Aceh",
    "provinsi": "Aceh",
    "wilayah": "Sumatera",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1961,
    "website": "https://usk.ac.id",
    "spmb_url": "https://penerimaan.usk.ac.id",
    "warna": "#F59E0B"
  },
  "UNRI": {
    "id": "UNRI",
    "nama": "Universitas Riau",
    "nama_en": "Riau University",
    "singkatan": "UNRI",
    "kota": "Pekanbaru",
    "provinsi": "Riau",
    "wilayah": "Sumatera",
    "tipe": "PTN",
    "klaster": "PTN-BLU",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1962,
    "website": "https://unri.ac.id",
    "spmb_url": "https://um.unri.ac.id",
    "warna": "#0D9488"
  },
  "UNMUL": {
    "id": "UNMUL",
    "nama": "Universitas Mulawarman",
    "nama_en": "Mulawarman University",
    "singkatan": "UNMUL",
    "kota": "Samarinda",
    "provinsi": "Kalimantan Timur",
    "wilayah": "Kalimantan",
    "tipe": "PTN",
    "klaster": "PTN-BLU",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1962,
    "website": "https://unmul.ac.id",
    "spmb_url": "https://spmb.unmul.ac.id",
    "warna": "#0284C7"
  },
  "ULM": {
    "id": "ULM",
    "nama": "Universitas Lambung Mangkurat",
    "nama_en": "Lambung Mangkurat University",
    "singkatan": "ULM",
    "kota": "Banjarmasin",
    "provinsi": "Kalimantan Selatan",
    "wilayah": "Kalimantan",
    "tipe": "PTN",
    "klaster": "PTN-BLU",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1958,
    "website": "https://ulm.ac.id",
    "spmb_url": "https://admisi.ulm.ac.id",
    "warna": "#EAB308"
  },
  "UNTAN": {
    "id": "UNTAN",
    "nama": "Universitas Tanjungpura",
    "nama_en": "Tanjungpura University",
    "singkatan": "UNTAN",
    "kota": "Pontianak",
    "provinsi": "Kalimantan Barat",
    "wilayah": "Kalimantan",
    "tipe": "PTN",
    "klaster": "PTN-BLU",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1959,
    "website": "https://untan.ac.id",
    "spmb_url": "https://scmb.untan.ac.id",
    "warna": "#16A34A"
  },
  "UNHAS": {
    "id": "UNHAS",
    "nama": "Universitas Hasanuddin",
    "nama_en": "Hasanuddin University",
    "singkatan": "UNHAS",
    "kota": "Makassar",
    "provinsi": "Sulawesi Selatan",
    "wilayah": "Sulawesi",
    "tipe": "PTN",
    "klaster": "PTN-BH",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1956,
    "website": "https://unhas.ac.id",
    "spmb_url": "https://regpmb.unhas.ac.id",
    "warna": "#DC2626"
  },
  "UNSRAT": {
    "id": "UNSRAT",
    "nama": "Universitas Sam Ratulangi",
    "nama_en": "Sam Ratulangi University",
    "singkatan": "UNSRAT",
    "kota": "Manado",
    "provinsi": "Sulawesi Utara",
    "wilayah": "Sulawesi",
    "tipe": "PTN",
    "klaster": "PTN-BLU",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1965,
    "website": "https://unsrat.ac.id",
    "spmb_url": "https://pmb.unsrat.ac.id",
    "warna": "#2563EB"
  },
  "UNUD": {
    "id": "UNUD",
    "nama": "Universitas Udayana",
    "nama_en": "Udayana University",
    "singkatan": "UNUD",
    "kota": "Badung / Denpasar",
    "provinsi": "Bali",
    "wilayah": "Bali-Nusa Tenggara",
    "tipe": "PTN",
    "klaster": "PTN-BLU",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1962,
    "website": "https://unud.ac.id",
    "spmb_url": "https://utbk.unud.ac.id",
    "warna": "#9333EA"
  },
  "UNRAM": {
    "id": "UNRAM",
    "nama": "Universitas Mataram",
    "nama_en": "University of Mataram",
    "singkatan": "UNRAM",
    "kota": "Mataram",
    "provinsi": "Nusa Tenggara Barat",
    "wilayah": "Bali-Nusa Tenggara",
    "tipe": "PTN",
    "klaster": "PTN-BLU",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1962,
    "website": "https://unram.ac.id",
    "spmb_url": "https://pmb.unram.ac.id",
    "warna": "#0284C7"
  },
  "TELKOM": {
    "id": "TELKOM",
    "nama": "Telkom University",
    "nama_en": "Telkom University",
    "singkatan": "TELKOM",
    "kota": "Bandung",
    "provinsi": "Jawa Barat",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1990,
    "website": "https://telkomuniversity.ac.id",
    "spmb_url": "https://smb.telkomuniversity.ac.id",
    "warna": "#DC2626"
  },
  "BINUS": {
    "id": "BINUS",
    "nama": "Bina Nusantara University",
    "nama_en": "Bina Nusantara University",
    "singkatan": "BINUS",
    "kota": "Jakarta Barat",
    "provinsi": "DKI Jakarta",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1981,
    "website": "https://binus.ac.id",
    "spmb_url": "https://binus.ac.id/admissions",
    "warna": "#EA580C"
  },
  "UII": {
    "id": "UII",
    "nama": "Universitas Islam Indonesia",
    "nama_en": "Universitas Islam Indonesia",
    "singkatan": "UII",
    "kota": "Sleman",
    "provinsi": "D.I. Yogyakarta",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1945,
    "website": "https://uii.ac.id",
    "spmb_url": "https://pmb.uii.ac.id",
    "warna": "#1D4ED8"
  },
  "UMY": {
    "id": "UMY",
    "nama": "Universitas Muhammadiyah Yogyakarta",
    "nama_en": "Muhammadiyah University of Yogyakarta",
    "singkatan": "UMY",
    "kota": "Bantul",
    "provinsi": "D.I. Yogyakarta",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1981,
    "website": "https://umy.ac.id",
    "spmb_url": "https://admisi.umy.ac.id",
    "warna": "#CA8A04"
  },
  "UNPAR": {
    "id": "UNPAR",
    "nama": "Universitas Katolik Parahyangan",
    "nama_en": "Parahyangan Catholic University",
    "singkatan": "UNPAR",
    "kota": "Bandung",
    "provinsi": "Jawa Barat",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1955,
    "website": "https://unpar.ac.id",
    "spmb_url": "https://pmb.unpar.ac.id",
    "warna": "#0369A1"
  },
  "ATMAJAYA": {
    "id": "ATMAJAYA",
    "nama": "Unika Atma Jaya",
    "nama_en": "Atma Jaya Catholic University of Indonesia",
    "singkatan": "ATMAJAYA",
    "kota": "Jakarta Selatan",
    "provinsi": "DKI Jakarta",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1960,
    "website": "https://atmajaya.ac.id",
    "spmb_url": "https://pmb.atmajaya.ac.id",
    "warna": "#1E3A8A"
  },
  "UPH": {
    "id": "UPH",
    "nama": "Universitas Pelita Harapan",
    "nama_en": "Pelita Harapan University",
    "singkatan": "UPH",
    "kota": "Tangerang",
    "provinsi": "Banten",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1994,
    "website": "https://uph.edu",
    "spmb_url": "https://admission.uph.edu",
    "warna": "#1D4ED8"
  },
  "TRISAKTI": {
    "id": "TRISAKTI",
    "nama": "Universitas Trisakti",
    "nama_en": "Trisakti University",
    "singkatan": "TRISAKTI",
    "kota": "Jakarta Barat",
    "provinsi": "DKI Jakarta",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1965,
    "website": "https://trisakti.ac.id",
    "spmb_url": "https://spmb.trisakti.ac.id",
    "warna": "#0284C7"
  },
  "UNTAR": {
    "id": "UNTAR",
    "nama": "Universitas Tarumanagara",
    "nama_en": "Tarumanagara University",
    "singkatan": "UNTAR",
    "kota": "Jakarta Barat",
    "provinsi": "DKI Jakarta",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1959,
    "website": "https://untar.ac.id",
    "spmb_url": "https://admisi.untar.ac.id",
    "warna": "#B91C1C"
  },
  "UMN": {
    "id": "UMN",
    "nama": "Universitas Multimedia Nusantara",
    "nama_en": "Multimedia Nusantara University",
    "singkatan": "UMN",
    "kota": "Tangerang",
    "provinsi": "Banten",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 2006,
    "website": "https://umn.ac.id",
    "spmb_url": "https://pmb.umn.ac.id",
    "warna": "#0284C7"
  },
  "PETRA": {
    "id": "PETRA",
    "nama": "Universitas Kristen Petra",
    "nama_en": "Petra Christian University",
    "singkatan": "PETRA",
    "kota": "Surabaya",
    "provinsi": "Jawa Timur",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1961,
    "website": "https://petra.ac.id",
    "spmb_url": "https://admission.petra.ac.id",
    "warna": "#1E40AF"
  },
  "UMS": {
    "id": "UMS",
    "nama": "Universitas Muhammadiyah Surakarta",
    "nama_en": "Muhammadiyah University of Surakarta",
    "singkatan": "UMS",
    "kota": "Surakarta",
    "provinsi": "Jawa Tengah",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1981,
    "website": "https://ums.ac.id",
    "spmb_url": "https://pmb.ums.ac.id",
    "warna": "#2563EB"
  },
  "PRESUNIV": {
    "id": "PRESUNIV",
    "nama": "President University",
    "nama_en": "President University",
    "singkatan": "PRESUNIV",
    "kota": "Cikarang",
    "provinsi": "Jawa Barat",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 2001,
    "website": "https://president.ac.id",
    "spmb_url": "https://admission.president.ac.id",
    "warna": "#991B1B"
  },
  "USD": {
    "id": "USD",
    "nama": "Universitas Sanata Dharma",
    "nama_en": "Sanata Dharma University",
    "singkatan": "USD",
    "kota": "Sleman / Yogyakarta",
    "provinsi": "D.I. Yogyakarta",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1955,
    "website": "https://usd.ac.id",
    "spmb_url": "https://pmb.usd.ac.id",
    "warna": "#047857"
  },
  "MERCU": {
    "id": "MERCU",
    "nama": "Universitas Mercu Buana",
    "nama_en": "Mercu Buana University",
    "singkatan": "MERCU",
    "kota": "Jakarta Barat",
    "provinsi": "DKI Jakarta",
    "wilayah": "Jawa",
    "tipe": "PTS",
    "klaster": "PTS (ilustratif)",
    "akreditasi": "belum diverifikasi",
    "tahun_berdiri": 1985,
    "website": "https://mercubuana.ac.id",
    "spmb_url": "https://pendaftaran.mercubuana.ac.id",
    "warna": "#0369A1"
  }
};
window.PTN_KEKETATAN_DATA = [
  {
    "id": "ugm-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UGM-001",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UGM",
    "ptn_nama": "Universitas Gadjah Mada",
    "ptn_nama_en": "Gadjah Mada University",
    "ptn_singkatan": "UGM",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ugm.ac.id",
    "ptn_spmb_url": "https://um.ugm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 24,
      "peminat": 2480,
      "riwayat_peminat": {
        "2024": 2480,
        "2023": 2350,
        "2022": 2220
      },
      "keketatan_persen": 0.97,
      "rasio_persaingan": "1 : 103",
      "rasio_angka": 103,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "snbt": {
      "daya_tampung": 40,
      "peminat": 3980,
      "riwayat_peminat": {
        "2024": 3980,
        "2023": 3780,
        "2022": 3610
      },
      "keketatan_persen": 1.01,
      "rasio_persaingan": "1 : 100",
      "rasio_angka": 100,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "ipb-kedokteran",
    "kode_ilustratif": "ILU-IPB-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "IPB",
    "ptn_nama": "IPB University",
    "ptn_nama_en": "IPB University",
    "ptn_singkatan": "IPB",
    "ptn_kota": "Bogor",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ipb.ac.id",
    "ptn_spmb_url": "https://admisi.ipb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 20,
      "peminat": 1480,
      "riwayat_peminat": {
        "2024": 1480
      },
      "keketatan_persen": 1.35,
      "rasio_persaingan": "1 : 74",
      "rasio_angka": 74,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": null
    },
    "snbt": {
      "daya_tampung": 35,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890
      },
      "keketatan_persen": 1.21,
      "rasio_persaingan": "1 : 83",
      "rasio_angka": 83,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": null
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    },
    "catatan": "Program studi baru: tidak ada riwayat peminat 2022-2023 yang ditampilkan; angka 2024 pun ilustratif, bukan data resmi."
  },
  {
    "id": "ui-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UI-001",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UI",
    "ptn_nama": "Universitas Indonesia",
    "ptn_nama_en": "University of Indonesia",
    "ptn_singkatan": "UI",
    "ptn_kota": "Depok",
    "ptn_provinsi": "Jawa Barat / DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#FACC15",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.ui.ac.id",
    "ptn_spmb_url": "https://penerimaan.ui.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 28,
      "peminat": 2120,
      "riwayat_peminat": {
        "2024": 2120,
        "2023": 1990,
        "2022": 1870
      },
      "keketatan_persen": 1.32,
      "rasio_persaingan": "1 : 76",
      "rasio_angka": 76,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 45,
      "peminat": 3580,
      "riwayat_peminat": {
        "2024": 3580,
        "2023": 3410,
        "2022": 3240
      },
      "keketatan_persen": 1.26,
      "rasio_persaingan": "1 : 80",
      "rasio_angka": 80,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "ui-hubungan-internasional",
    "kode_ilustratif": "ILU-UI-002",
    "nama_prodi": "Hubungan Internasional",
    "nama_prodi_en": "International Relations",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UI",
    "ptn_nama": "Universitas Indonesia",
    "ptn_nama_en": "University of Indonesia",
    "ptn_singkatan": "UI",
    "ptn_kota": "Depok",
    "ptn_provinsi": "Jawa Barat / DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#FACC15",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.ui.ac.id",
    "ptn_spmb_url": "https://penerimaan.ui.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 18,
      "peminat": 1340,
      "riwayat_peminat": {
        "2024": 1340,
        "2023": 1270,
        "2022": 1190
      },
      "keketatan_persen": 1.34,
      "rasio_persaingan": "1 : 74",
      "rasio_angka": 74,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "snbt": {
      "daya_tampung": 30,
      "peminat": 2290,
      "riwayat_peminat": {
        "2024": 2290,
        "2023": 2180,
        "2022": 2070
      },
      "keketatan_persen": 1.31,
      "rasio_persaingan": "1 : 76",
      "rasio_angka": 76,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian diplomasi global, negosiasi multilateral, keamanan regional, ekonomi politik internasional, dan resolusi konflik.",
        "en": "Study of global diplomacy, multilateral negotiations, regional security, international political economy, and conflict resolution."
      },
      "fokus": {
        "id": [
          "Diplomasi & Negosiasi",
          "Ekonomi Politik Global",
          "Keamanan Internasional",
          "Hukum & Organisasi Multilateral"
        ],
        "en": [
          "Diplomacy & Negotiation",
          "Global Political Economy",
          "International Security",
          "International Organizations & Law"
        ]
      },
      "karir": {
        "id": [
          "Diplomat Kementerian Luar Negeri",
          "Petugas Lembaga Internasional (UN/ASEAN)",
          "Risk & Intelligence Analyst",
          "Jurnalis Luar Negeri"
        ],
        "en": [
          "Foreign Service Diplomat",
          "UN/ASEAN International Officer",
          "Risk & Geopolitical Analyst",
          "Foreign Correspondent"
        ]
      }
    }
  },
  {
    "id": "ugm-ilmu-komputer",
    "kode_ilustratif": "ILU-UGM-002",
    "nama_prodi": "Ilmu Komputer",
    "nama_prodi_en": "Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UGM",
    "ptn_nama": "Universitas Gadjah Mada",
    "ptn_nama_en": "Gadjah Mada University",
    "ptn_singkatan": "UGM",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ugm.ac.id",
    "ptn_spmb_url": "https://um.ugm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 1890,
      "riwayat_peminat": {
        "2024": 1890,
        "2023": 1780,
        "2022": 1670
      },
      "keketatan_persen": 1.59,
      "rasio_persaingan": "1 : 63",
      "rasio_angka": 63,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 3790,
      "riwayat_peminat": {
        "2024": 3790,
        "2023": 3590,
        "2022": 3410
      },
      "keketatan_persen": 1.32,
      "rasio_persaingan": "1 : 76",
      "rasio_angka": 76,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "ugm-hubungan-internasional",
    "kode_ilustratif": "ILU-UGM-003",
    "nama_prodi": "Hubungan Internasional",
    "nama_prodi_en": "International Relations",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UGM",
    "ptn_nama": "Universitas Gadjah Mada",
    "ptn_nama_en": "Gadjah Mada University",
    "ptn_singkatan": "UGM",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ugm.ac.id",
    "ptn_spmb_url": "https://um.ugm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 24,
      "peminat": 1680,
      "riwayat_peminat": {
        "2024": 1680,
        "2023": 1590,
        "2022": 1510
      },
      "keketatan_persen": 1.43,
      "rasio_persaingan": "1 : 70",
      "rasio_angka": 70,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 40,
      "peminat": 2790,
      "riwayat_peminat": {
        "2024": 2790,
        "2023": 2650,
        "2022": 2530
      },
      "keketatan_persen": 1.43,
      "rasio_persaingan": "1 : 70",
      "rasio_angka": 70,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian diplomasi global, negosiasi multilateral, keamanan regional, ekonomi politik internasional, dan resolusi konflik.",
        "en": "Study of global diplomacy, multilateral negotiations, regional security, international political economy, and conflict resolution."
      },
      "fokus": {
        "id": [
          "Diplomasi & Negosiasi",
          "Ekonomi Politik Global",
          "Keamanan Internasional",
          "Hukum & Organisasi Multilateral"
        ],
        "en": [
          "Diplomacy & Negotiation",
          "Global Political Economy",
          "International Security",
          "International Organizations & Law"
        ]
      },
      "karir": {
        "id": [
          "Diplomat Kementerian Luar Negeri",
          "Petugas Lembaga Internasional (UN/ASEAN)",
          "Risk & Intelligence Analyst",
          "Jurnalis Luar Negeri"
        ],
        "en": [
          "Foreign Service Diplomat",
          "UN/ASEAN International Officer",
          "Risk & Geopolitical Analyst",
          "Foreign Correspondent"
        ]
      }
    }
  },
  {
    "id": "ui-ilmu-komputer",
    "kode_ilustratif": "ILU-UI-003",
    "nama_prodi": "Ilmu Komputer",
    "nama_prodi_en": "Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UI",
    "ptn_nama": "Universitas Indonesia",
    "ptn_nama_en": "University of Indonesia",
    "ptn_singkatan": "UI",
    "ptn_kota": "Depok",
    "ptn_provinsi": "Jawa Barat / DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#FACC15",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.ui.ac.id",
    "ptn_spmb_url": "https://penerimaan.ui.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 27,
      "peminat": 1460,
      "riwayat_peminat": {
        "2024": 1460,
        "2023": 1380,
        "2022": 1290
      },
      "keketatan_persen": 1.85,
      "rasio_persaingan": "1 : 54",
      "rasio_angka": 54,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "snbt": {
      "daya_tampung": 45,
      "peminat": 3120,
      "riwayat_peminat": {
        "2024": 3120,
        "2023": 2980,
        "2022": 2810
      },
      "keketatan_persen": 1.44,
      "rasio_persaingan": "1 : 69",
      "rasio_angka": 69,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 4.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unpad-teknik-informatika",
    "kode_ilustratif": "ILU-UNPAD-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNPAD",
    "ptn_nama": "Universitas Padjadjaran",
    "ptn_nama_en": "Padjadjaran University",
    "ptn_singkatan": "UNPAD",
    "ptn_kota": "Sumedang / Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F97316",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpad.ac.id",
    "ptn_spmb_url": "https://smup.unpad.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 2280,
      "riwayat_peminat": {
        "2024": 2280,
        "2023": 2160,
        "2022": 2040
      },
      "keketatan_persen": 1.54,
      "rasio_persaingan": "1 : 65",
      "rasio_angka": 65,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 3980,
      "riwayat_peminat": {
        "2024": 3980,
        "2023": 3780,
        "2022": 3590
      },
      "keketatan_persen": 1.51,
      "rasio_persaingan": "1 : 66",
      "rasio_angka": 66,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unj-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UNJ-001",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNJ",
    "ptn_nama": "Universitas Negeri Jakarta",
    "ptn_nama_en": "State University of Jakarta",
    "ptn_singkatan": "UNJ",
    "ptn_kota": "Jakarta Timur",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unj.ac.id",
    "ptn_spmb_url": "https://penmaba.unj.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 32,
      "peminat": 2280,
      "riwayat_peminat": {
        "2024": 2280,
        "2023": 2140,
        "2022": 2020
      },
      "keketatan_persen": 1.4,
      "rasio_persaingan": "1 : 71",
      "rasio_angka": 71,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 55,
      "peminat": 3650,
      "riwayat_peminat": {
        "2024": 3650,
        "2023": 3440,
        "2022": 3270
      },
      "keketatan_persen": 1.51,
      "rasio_persaingan": "1 : 66",
      "rasio_angka": 66,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "uny-teknik-informatika",
    "kode_ilustratif": "ILU-UNY-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNY",
    "ptn_nama": "Universitas Negeri Yogyakarta",
    "ptn_nama_en": "Yogyakarta State University",
    "ptn_singkatan": "UNY",
    "ptn_kota": "Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uny.ac.id",
    "ptn_spmb_url": "https://pmb.uny.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 24,
      "peminat": 1280,
      "riwayat_peminat": {
        "2024": 1280,
        "2023": 1200,
        "2022": 1120
      },
      "keketatan_persen": 1.88,
      "rasio_persaingan": "1 : 53",
      "rasio_angka": 53,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.7
    },
    "snbt": {
      "daya_tampung": 40,
      "peminat": 2580,
      "riwayat_peminat": {
        "2024": 2580,
        "2023": 2430,
        "2022": 2300
      },
      "keketatan_persen": 1.55,
      "rasio_persaingan": "1 : 64",
      "rasio_angka": 64,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "upnvj-kedokteran",
    "kode_ilustratif": "ILU-UPNVJ-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UPNVJ",
    "ptn_nama": "UPN Veteran Jakarta",
    "ptn_nama_en": "UPN Veteran Jakarta",
    "ptn_singkatan": "UPNVJ",
    "ptn_kota": "Jakarta Selatan",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnvj.ac.id",
    "ptn_spmb_url": "https://penmaru.upnvj.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 1480,
      "riwayat_peminat": {
        "2024": 1480,
        "2023": 1390,
        "2022": 1310
      },
      "keketatan_persen": 2.03,
      "rasio_persaingan": "1 : 49",
      "rasio_angka": 49,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 3150,
      "riwayat_peminat": {
        "2024": 3150,
        "2023": 2960,
        "2022": 2810
      },
      "keketatan_persen": 1.59,
      "rasio_persaingan": "1 : 63",
      "rasio_angka": 63,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "unj-ilmu-komputer",
    "kode_ilustratif": "ILU-UNJ-002",
    "nama_prodi": "Ilmu Komputer",
    "nama_prodi_en": "Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNJ",
    "ptn_nama": "Universitas Negeri Jakarta",
    "ptn_nama_en": "State University of Jakarta",
    "ptn_singkatan": "UNJ",
    "ptn_kota": "Jakarta Timur",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unj.ac.id",
    "ptn_spmb_url": "https://penmaba.unj.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 28,
      "peminat": 1380,
      "riwayat_peminat": {
        "2024": 1380,
        "2023": 1290,
        "2022": 1210
      },
      "keketatan_persen": 2.03,
      "rasio_persaingan": "1 : 49",
      "rasio_angka": 49,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 7.0
    },
    "snbt": {
      "daya_tampung": 45,
      "peminat": 2780,
      "riwayat_peminat": {
        "2024": 2780,
        "2023": 2620,
        "2022": 2480
      },
      "keketatan_persen": 1.62,
      "rasio_persaingan": "1 : 62",
      "rasio_angka": 62,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unpad-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UNPAD-002",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNPAD",
    "ptn_nama": "Universitas Padjadjaran",
    "ptn_nama_en": "Padjadjaran University",
    "ptn_singkatan": "UNPAD",
    "ptn_kota": "Sumedang / Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F97316",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpad.ac.id",
    "ptn_spmb_url": "https://smup.unpad.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 48,
      "peminat": 3280,
      "riwayat_peminat": {
        "2024": 3280,
        "2023": 3110,
        "2022": 2950
      },
      "keketatan_persen": 1.46,
      "rasio_persaingan": "1 : 68",
      "rasio_angka": 68,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "snbt": {
      "daya_tampung": 80,
      "peminat": 4890,
      "riwayat_peminat": {
        "2024": 4890,
        "2023": 4650,
        "2022": 4420
      },
      "keketatan_persen": 1.64,
      "rasio_persaingan": "1 : 61",
      "rasio_angka": 61,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "uny-psikologi",
    "kode_ilustratif": "ILU-UNY-002",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNY",
    "ptn_nama": "Universitas Negeri Yogyakarta",
    "ptn_nama_en": "Yogyakarta State University",
    "ptn_singkatan": "UNY",
    "ptn_kota": "Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uny.ac.id",
    "ptn_spmb_url": "https://pmb.uny.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 36,
      "peminat": 2180,
      "riwayat_peminat": {
        "2024": 2180,
        "2023": 2050,
        "2022": 1940
      },
      "keketatan_persen": 1.65,
      "rasio_persaingan": "1 : 61",
      "rasio_angka": 61,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 3650,
      "riwayat_peminat": {
        "2024": 3650,
        "2023": 3450,
        "2022": 3280
      },
      "keketatan_persen": 1.64,
      "rasio_persaingan": "1 : 61",
      "rasio_angka": 61,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "unpad-psikologi",
    "kode_ilustratif": "ILU-UNPAD-003",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNPAD",
    "ptn_nama": "Universitas Padjadjaran",
    "ptn_nama_en": "Padjadjaran University",
    "ptn_singkatan": "UNPAD",
    "ptn_kota": "Sumedang / Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F97316",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpad.ac.id",
    "ptn_spmb_url": "https://smup.unpad.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 3580,
      "riwayat_peminat": {
        "2024": 3580,
        "2023": 3390,
        "2022": 3220
      },
      "keketatan_persen": 1.54,
      "rasio_persaingan": "1 : 65",
      "rasio_angka": 65,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 5380,
      "riwayat_peminat": {
        "2024": 5380,
        "2023": 5120,
        "2022": 4890
      },
      "keketatan_persen": 1.67,
      "rasio_persaingan": "1 : 60",
      "rasio_angka": 60,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "upi-teknik-informatika",
    "kode_ilustratif": "ILU-UPI-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UPI",
    "ptn_nama": "Universitas Pendidikan Indonesia",
    "ptn_nama_en": "Indonesia University of Education",
    "ptn_singkatan": "UPI",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upi.edu",
    "ptn_spmb_url": "https://pmb.upi.edu",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 1480,
      "riwayat_peminat": {
        "2024": 1480,
        "2023": 1390,
        "2022": 1310
      },
      "keketatan_persen": 2.03,
      "rasio_persaingan": "1 : 49",
      "rasio_angka": 49,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 2980,
      "riwayat_peminat": {
        "2024": 2980,
        "2023": 2830,
        "2022": 2690
      },
      "keketatan_persen": 1.68,
      "rasio_persaingan": "1 : 60",
      "rasio_angka": 60,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "itb-manajemen",
    "kode_ilustratif": "ILU-ITB-001",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "ITB",
    "ptn_nama": "Institut Teknologi Bandung",
    "ptn_nama_en": "Bandung Institute of Technology",
    "ptn_singkatan": "ITB",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.itb.ac.id",
    "ptn_spmb_url": "https://admission.itb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 48,
      "peminat": 2780,
      "riwayat_peminat": {
        "2024": 2780,
        "2023": 2620,
        "2022": 2480
      },
      "keketatan_persen": 1.73,
      "rasio_persaingan": "1 : 58",
      "rasio_angka": 58,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 80,
      "peminat": 4690,
      "riwayat_peminat": {
        "2024": 4690,
        "2023": 4450,
        "2022": 4230
      },
      "keketatan_persen": 1.71,
      "rasio_persaingan": "1 : 59",
      "rasio_angka": 59,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "ipb-ilmu-komunikasi",
    "kode_ilustratif": "ILU-IPB-002",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "IPB",
    "ptn_nama": "IPB University",
    "ptn_nama_en": "IPB University",
    "ptn_singkatan": "IPB",
    "ptn_kota": "Bogor",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ipb.ac.id",
    "ptn_spmb_url": "https://admisi.ipb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 1820,
      "riwayat_peminat": {
        "2024": 1820,
        "2023": 1720,
        "2022": 1630
      },
      "keketatan_persen": 1.65,
      "rasio_persaingan": "1 : 61",
      "rasio_angka": 61,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890,
        "2023": 2750,
        "2022": 2620
      },
      "keketatan_persen": 1.73,
      "rasio_persaingan": "1 : 58",
      "rasio_angka": 58,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "unhas-teknik-informatika",
    "kode_ilustratif": "ILU-UNHAS-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNHAS",
    "ptn_nama": "Universitas Hasanuddin",
    "ptn_nama_en": "Hasanuddin University",
    "ptn_singkatan": "UNHAS",
    "ptn_kota": "Makassar",
    "ptn_provinsi": "Sulawesi Selatan",
    "ptn_wilayah": "Sulawesi",
    "ptn_tipe": "PTN",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unhas.ac.id",
    "ptn_spmb_url": "https://regpmb.unhas.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 1520,
      "riwayat_peminat": {
        "2024": 1520,
        "2023": 1440,
        "2022": 1360
      },
      "keketatan_persen": 1.97,
      "rasio_persaingan": "1 : 51",
      "rasio_angka": 51,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890,
        "2023": 2740,
        "2022": 2610
      },
      "keketatan_persen": 1.73,
      "rasio_persaingan": "1 : 58",
      "rasio_angka": 58,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "uny-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UNY-003",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNY",
    "ptn_nama": "Universitas Negeri Yogyakarta",
    "ptn_nama_en": "Yogyakarta State University",
    "ptn_singkatan": "UNY",
    "ptn_kota": "Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uny.ac.id",
    "ptn_spmb_url": "https://pmb.uny.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 32,
      "peminat": 1920,
      "riwayat_peminat": {
        "2024": 1920,
        "2023": 1810,
        "2022": 1710
      },
      "keketatan_persen": 1.67,
      "rasio_persaingan": "1 : 60",
      "rasio_angka": 60,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 55,
      "peminat": 3180,
      "riwayat_peminat": {
        "2024": 3180,
        "2023": 3010,
        "2022": 2860
      },
      "keketatan_persen": 1.73,
      "rasio_persaingan": "1 : 58",
      "rasio_angka": 58,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "uns-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UNS-001",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNS",
    "ptn_nama": "Universitas Sebelas Maret",
    "ptn_nama_en": "Sebelas Maret University",
    "ptn_singkatan": "UNS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uns.ac.id",
    "ptn_spmb_url": "https://spmb.uns.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 2180,
      "riwayat_peminat": {
        "2024": 2180,
        "2023": 2060,
        "2022": 1960
      },
      "keketatan_persen": 1.61,
      "rasio_persaingan": "1 : 62",
      "rasio_angka": 62,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 3450,
      "riwayat_peminat": {
        "2024": 3450,
        "2023": 3280,
        "2022": 3120
      },
      "keketatan_persen": 1.74,
      "rasio_persaingan": "1 : 58",
      "rasio_angka": 58,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "itb-teknik-informatika",
    "kode_ilustratif": "ILU-ITB-002",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITB",
    "ptn_nama": "Institut Teknologi Bandung",
    "ptn_nama_en": "Bandung Institute of Technology",
    "ptn_singkatan": "ITB",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.itb.ac.id",
    "ptn_spmb_url": "https://admission.itb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 50,
      "peminat": 2680,
      "riwayat_peminat": {
        "2024": 2680,
        "2023": 2520,
        "2022": 2390
      },
      "keketatan_persen": 1.87,
      "rasio_persaingan": "1 : 54",
      "rasio_angka": 54,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "snbt": {
      "daya_tampung": 85,
      "peminat": 4850,
      "riwayat_peminat": {
        "2024": 4850,
        "2023": 4610,
        "2022": 4390
      },
      "keketatan_persen": 1.75,
      "rasio_persaingan": "1 : 57",
      "rasio_angka": 57,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "upi-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UPI-002",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPI",
    "ptn_nama": "Universitas Pendidikan Indonesia",
    "ptn_nama_en": "Indonesia University of Education",
    "ptn_singkatan": "UPI",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upi.edu",
    "ptn_spmb_url": "https://pmb.upi.edu",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 40,
      "peminat": 2580,
      "riwayat_peminat": {
        "2024": 2580,
        "2023": 2440,
        "2022": 2320
      },
      "keketatan_persen": 1.55,
      "rasio_persaingan": "1 : 64",
      "rasio_angka": 64,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 68,
      "peminat": 3890,
      "riwayat_peminat": {
        "2024": 3890,
        "2023": 3690,
        "2022": 3510
      },
      "keketatan_persen": 1.75,
      "rasio_persaingan": "1 : 57",
      "rasio_angka": 57,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "uns-teknik-informatika",
    "kode_ilustratif": "ILU-UNS-002",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNS",
    "ptn_nama": "Universitas Sebelas Maret",
    "ptn_nama_en": "Sebelas Maret University",
    "ptn_singkatan": "UNS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uns.ac.id",
    "ptn_spmb_url": "https://spmb.uns.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 32,
      "peminat": 1580,
      "riwayat_peminat": {
        "2024": 1580,
        "2023": 1490,
        "2022": 1410
      },
      "keketatan_persen": 2.03,
      "rasio_persaingan": "1 : 49",
      "rasio_angka": 49,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 55,
      "peminat": 3120,
      "riwayat_peminat": {
        "2024": 3120,
        "2023": 2960,
        "2022": 2810
      },
      "keketatan_persen": 1.76,
      "rasio_persaingan": "1 : 57",
      "rasio_angka": 57,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "um-teknik-informatika",
    "kode_ilustratif": "ILU-UM-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UM",
    "ptn_nama": "Universitas Negeri Malang",
    "ptn_nama_en": "State University of Malang",
    "ptn_singkatan": "UM",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://um.ac.id",
    "ptn_spmb_url": "https://seleksi.um.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 1410,
      "riwayat_peminat": {
        "2024": 1410,
        "2023": 1320,
        "2022": 1250
      },
      "keketatan_persen": 2.13,
      "rasio_persaingan": "1 : 47",
      "rasio_angka": 47,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.8
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 2820,
      "riwayat_peminat": {
        "2024": 2820,
        "2023": 2650,
        "2022": 2510
      },
      "keketatan_persen": 1.77,
      "rasio_persaingan": "1 : 56",
      "rasio_angka": 56,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unair-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UNAIR-001",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNAIR",
    "ptn_nama": "Universitas Airlangga",
    "ptn_nama_en": "Airlangga University",
    "ptn_singkatan": "UNAIR",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unair.ac.id",
    "ptn_spmb_url": "https://ppmb.unair.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1870,
        "2022": 1770
      },
      "keketatan_persen": 1.77,
      "rasio_persaingan": "1 : 57",
      "rasio_angka": 57,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "snbt": {
      "daya_tampung": 55,
      "peminat": 3080,
      "riwayat_peminat": {
        "2024": 3080,
        "2023": 2930,
        "2022": 2800
      },
      "keketatan_persen": 1.79,
      "rasio_persaingan": "1 : 56",
      "rasio_angka": 56,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "itb-sistem-informasi",
    "kode_ilustratif": "ILU-ITB-003",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITB",
    "ptn_nama": "Institut Teknologi Bandung",
    "ptn_nama_en": "Bandung Institute of Technology",
    "ptn_singkatan": "ITB",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.itb.ac.id",
    "ptn_spmb_url": "https://admission.itb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 1420,
      "riwayat_peminat": {
        "2024": 1420,
        "2023": 1340,
        "2022": 1260
      },
      "keketatan_persen": 2.11,
      "rasio_persaingan": "1 : 47",
      "rasio_angka": 47,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 2780,
      "riwayat_peminat": {
        "2024": 2780,
        "2023": 2630,
        "2022": 2490
      },
      "keketatan_persen": 1.8,
      "rasio_persaingan": "1 : 56",
      "rasio_angka": 56,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "undip-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UNDIP-001",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNDIP",
    "ptn_nama": "Universitas Diponegoro",
    "ptn_nama_en": "Diponegoro University",
    "ptn_singkatan": "UNDIP",
    "ptn_kota": "Semarang",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1E40AF",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://undip.ac.id",
    "ptn_spmb_url": "https://pmb.undip.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 2450,
      "riwayat_peminat": {
        "2024": 2450,
        "2023": 2320,
        "2022": 2210
      },
      "keketatan_persen": 1.84,
      "rasio_persaingan": "1 : 54",
      "rasio_angka": 54,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "snbt": {
      "daya_tampung": 70,
      "peminat": 3890,
      "riwayat_peminat": {
        "2024": 3890,
        "2023": 3700,
        "2022": 3530
      },
      "keketatan_persen": 1.8,
      "rasio_persaingan": "1 : 56",
      "rasio_angka": 56,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "ugm-manajemen",
    "kode_ilustratif": "ILU-UGM-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UGM",
    "ptn_nama": "Universitas Gadjah Mada",
    "ptn_nama_en": "Gadjah Mada University",
    "ptn_singkatan": "UGM",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ugm.ac.id",
    "ptn_spmb_url": "https://um.ugm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 2670,
      "riwayat_peminat": {
        "2024": 2670,
        "2023": 2520,
        "2022": 2390
      },
      "keketatan_persen": 1.69,
      "rasio_persaingan": "1 : 59",
      "rasio_angka": 59,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 4150,
      "riwayat_peminat": {
        "2024": 4150,
        "2023": 3960,
        "2022": 3790
      },
      "keketatan_persen": 1.81,
      "rasio_persaingan": "1 : 55",
      "rasio_angka": 55,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 4.8
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unj-psikologi",
    "kode_ilustratif": "ILU-UNJ-003",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNJ",
    "ptn_nama": "Universitas Negeri Jakarta",
    "ptn_nama_en": "State University of Jakarta",
    "ptn_singkatan": "UNJ",
    "ptn_kota": "Jakarta Timur",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unj.ac.id",
    "ptn_spmb_url": "https://penmaba.unj.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 2580,
      "riwayat_peminat": {
        "2024": 2580,
        "2023": 2430,
        "2022": 2300
      },
      "keketatan_persen": 1.74,
      "rasio_persaingan": "1 : 57",
      "rasio_angka": 57,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 4150,
      "riwayat_peminat": {
        "2024": 4150,
        "2023": 3920,
        "2022": 3720
      },
      "keketatan_persen": 1.81,
      "rasio_persaingan": "1 : 55",
      "rasio_angka": 55,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "unnes-psikologi",
    "kode_ilustratif": "ILU-UNNES-001",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNNES",
    "ptn_nama": "Universitas Negeri Semarang",
    "ptn_nama_en": "Semarang State University",
    "ptn_singkatan": "UNNES",
    "ptn_kota": "Semarang",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unnes.ac.id",
    "ptn_spmb_url": "https://spmb.unnes.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 40,
      "peminat": 2240,
      "riwayat_peminat": {
        "2024": 2240,
        "2023": 2110,
        "2022": 1990
      },
      "keketatan_persen": 1.79,
      "rasio_persaingan": "1 : 56",
      "rasio_angka": 56,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 65,
      "peminat": 3580,
      "riwayat_peminat": {
        "2024": 3580,
        "2023": 3380,
        "2022": 3210
      },
      "keketatan_persen": 1.82,
      "rasio_persaingan": "1 : 55",
      "rasio_angka": 55,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "itb-desain-komunikasi-visual",
    "kode_ilustratif": "ILU-ITB-004",
    "nama_prodi": "Desain Komunikasi Visual",
    "nama_prodi_en": "Visual Communication Design (DKV)",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "ITB",
    "ptn_nama": "Institut Teknologi Bandung",
    "ptn_nama_en": "Bandung Institute of Technology",
    "ptn_singkatan": "ITB",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.itb.ac.id",
    "ptn_spmb_url": "https://admission.itb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 36,
      "peminat": 1890,
      "riwayat_peminat": {
        "2024": 1890,
        "2023": 1780,
        "2022": 1690
      },
      "keketatan_persen": 1.9,
      "rasio_persaingan": "1 : 52",
      "rasio_angka": 52,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 3280,
      "riwayat_peminat": {
        "2024": 3280,
        "2023": 3110,
        "2022": 2960
      },
      "keketatan_persen": 1.83,
      "rasio_persaingan": "1 : 55",
      "rasio_angka": 55,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kreasi komunikasi grafis visual, identitas jenama (branding), tipografi, ilustrasi, desain interaksi UI/UX, dan multimedia gerak.",
        "en": "Creation of visual communication, brand identity, typography, illustration, UI/UX interaction design, and motion graphics."
      },
      "fokus": {
        "id": [
          "Branding & Identitas Visual",
          "Desain UI/UX & Interaksi",
          "Tipografi & Ilustrasi Digital",
          "Animasi & Motion Graphics"
        ],
        "en": [
          "Branding & Visual Identity",
          "UI/UX & Interaction Design",
          "Typography & Digital Illustration",
          "Animation & Motion Graphics"
        ]
      },
      "karir": {
        "id": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Ilustrator Profesional"
        ],
        "en": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Professional Illustrator"
        ]
      }
    }
  },
  {
    "id": "uns-farmasi",
    "kode_ilustratif": "ILU-UNS-003",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNS",
    "ptn_nama": "Universitas Sebelas Maret",
    "ptn_nama_en": "Sebelas Maret University",
    "ptn_singkatan": "UNS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uns.ac.id",
    "ptn_spmb_url": "https://spmb.uns.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 24,
      "peminat": 1180,
      "riwayat_peminat": {
        "2024": 1180,
        "2023": 1110,
        "2022": 1050
      },
      "keketatan_persen": 2.03,
      "rasio_persaingan": "1 : 49",
      "rasio_angka": 49,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "snbt": {
      "daya_tampung": 40,
      "peminat": 2180,
      "riwayat_peminat": {
        "2024": 2180,
        "2023": 2070,
        "2022": 1970
      },
      "keketatan_persen": 1.83,
      "rasio_persaingan": "1 : 54",
      "rasio_angka": 54,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "upnvyk-teknik-pertambangan",
    "kode_ilustratif": "ILU-UPNVYK-001",
    "nama_prodi": "Teknik Pertambangan",
    "nama_prodi_en": "Teknik Pertambangan",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UPNVYK",
    "ptn_nama": "UPN Veteran Yogyakarta",
    "ptn_nama_en": "UPN Veteran Yogyakarta",
    "ptn_singkatan": "UPNVYK",
    "ptn_kota": "Sleman",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#15803D",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnyk.ac.id",
    "ptn_spmb_url": "https://pmb.upnyk.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1580,
      "riwayat_peminat": {
        "2024": 1580,
        "2023": 1490,
        "2022": 1410
      },
      "keketatan_persen": 2.22,
      "rasio_persaingan": "1 : 45",
      "rasio_angka": 45,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 3280,
      "riwayat_peminat": {
        "2024": 3280,
        "2023": 3090,
        "2022": 2930
      },
      "keketatan_persen": 1.83,
      "rasio_persaingan": "1 : 55",
      "rasio_angka": 55,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Teknik Pertambangan di UPN Veteran Yogyakarta yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Teknik Pertambangan program at UPN Veteran Yogyakarta covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "ui-sistem-informasi",
    "kode_ilustratif": "ILU-UI-004",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UI",
    "ptn_nama": "Universitas Indonesia",
    "ptn_nama_en": "University of Indonesia",
    "ptn_singkatan": "UI",
    "ptn_kota": "Depok",
    "ptn_provinsi": "Jawa Barat / DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#FACC15",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.ui.ac.id",
    "ptn_spmb_url": "https://penerimaan.ui.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 27,
      "peminat": 1120,
      "riwayat_peminat": {
        "2024": 1120,
        "2023": 1050,
        "2022": 980
      },
      "keketatan_persen": 2.41,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.7
    },
    "snbt": {
      "daya_tampung": 45,
      "peminat": 2450,
      "riwayat_peminat": {
        "2024": 2450,
        "2023": 2310,
        "2022": 2190
      },
      "keketatan_persen": 1.84,
      "rasio_persaingan": "1 : 54",
      "rasio_angka": 54,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "undip-farmasi",
    "kode_ilustratif": "ILU-UNDIP-002",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNDIP",
    "ptn_nama": "Universitas Diponegoro",
    "ptn_nama_en": "Diponegoro University",
    "ptn_singkatan": "UNDIP",
    "ptn_kota": "Semarang",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1E40AF",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://undip.ac.id",
    "ptn_spmb_url": "https://pmb.undip.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 25,
      "peminat": 1280,
      "riwayat_peminat": {
        "2024": 1280,
        "2023": 1210,
        "2022": 1140
      },
      "keketatan_persen": 1.95,
      "rasio_persaingan": "1 : 51",
      "rasio_angka": 51,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "snbt": {
      "daya_tampung": 42,
      "peminat": 2280,
      "riwayat_peminat": {
        "2024": 2280,
        "2023": 2160,
        "2022": 2050
      },
      "keketatan_persen": 1.84,
      "rasio_persaingan": "1 : 54",
      "rasio_angka": 54,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "upi-psikologi",
    "kode_ilustratif": "ILU-UPI-003",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPI",
    "ptn_nama": "Universitas Pendidikan Indonesia",
    "ptn_nama_en": "Indonesia University of Education",
    "ptn_singkatan": "UPI",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upi.edu",
    "ptn_spmb_url": "https://pmb.upi.edu",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 50,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890,
        "2023": 2740,
        "2022": 2610
      },
      "keketatan_persen": 1.73,
      "rasio_persaingan": "1 : 58",
      "rasio_angka": 58,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "snbt": {
      "daya_tampung": 85,
      "peminat": 4580,
      "riwayat_peminat": {
        "2024": 4580,
        "2023": 4350,
        "2022": 4150
      },
      "keketatan_persen": 1.86,
      "rasio_persaingan": "1 : 54",
      "rasio_angka": 54,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "unj-sistem-informasi",
    "kode_ilustratif": "ILU-UNJ-004",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNJ",
    "ptn_nama": "Universitas Negeri Jakarta",
    "ptn_nama_en": "State University of Jakarta",
    "ptn_singkatan": "UNJ",
    "ptn_kota": "Jakarta Timur",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unj.ac.id",
    "ptn_spmb_url": "https://penmaba.unj.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 24,
      "peminat": 1050,
      "riwayat_peminat": {
        "2024": 1050,
        "2023": 980,
        "2022": 920
      },
      "keketatan_persen": 2.29,
      "rasio_persaingan": "1 : 44",
      "rasio_angka": 44,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 7.1
    },
    "snbt": {
      "daya_tampung": 40,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2020,
        "2022": 1910
      },
      "keketatan_persen": 1.86,
      "rasio_persaingan": "1 : 54",
      "rasio_angka": 54,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "untirta-kedokteran",
    "kode_ilustratif": "ILU-UNTIRTA-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNTIRTA",
    "ptn_nama": "Universitas Sultan Ageng Tirtayasa",
    "ptn_nama_en": "Sultan Ageng Tirtayasa University",
    "ptn_singkatan": "UNTIRTA",
    "ptn_kota": "Serang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#B45309",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untirta.ac.id",
    "ptn_spmb_url": "https://spmb.untirta.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 25,
      "peminat": 980,
      "riwayat_peminat": {
        "2024": 980,
        "2023": 920,
        "2022": 870
      },
      "keketatan_persen": 2.55,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 40,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2020,
        "2022": 1910
      },
      "keketatan_persen": 1.86,
      "rasio_persaingan": "1 : 54",
      "rasio_angka": 54,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "undip-teknik-informatika",
    "kode_ilustratif": "ILU-UNDIP-003",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNDIP",
    "ptn_nama": "Universitas Diponegoro",
    "ptn_nama_en": "Diponegoro University",
    "ptn_singkatan": "UNDIP",
    "ptn_kota": "Semarang",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1E40AF",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://undip.ac.id",
    "ptn_spmb_url": "https://pmb.undip.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 40,
      "peminat": 1780,
      "riwayat_peminat": {
        "2024": 1780,
        "2023": 1680,
        "2022": 1590
      },
      "keketatan_persen": 2.25,
      "rasio_persaingan": "1 : 44",
      "rasio_angka": 44,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 65,
      "peminat": 3450,
      "riwayat_peminat": {
        "2024": 3450,
        "2023": 3280,
        "2022": 3120
      },
      "keketatan_persen": 1.88,
      "rasio_persaingan": "1 : 53",
      "rasio_angka": 53,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unpad-hubungan-internasional",
    "kode_ilustratif": "ILU-UNPAD-004",
    "nama_prodi": "Hubungan Internasional",
    "nama_prodi_en": "International Relations",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNPAD",
    "ptn_nama": "Universitas Padjadjaran",
    "ptn_nama_en": "Padjadjaran University",
    "ptn_singkatan": "UNPAD",
    "ptn_kota": "Sumedang / Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F97316",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpad.ac.id",
    "ptn_spmb_url": "https://smup.unpad.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1870,
        "2022": 1780
      },
      "keketatan_persen": 1.77,
      "rasio_persaingan": "1 : 57",
      "rasio_angka": 57,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 3180,
      "riwayat_peminat": {
        "2024": 3180,
        "2023": 3020,
        "2022": 2880
      },
      "keketatan_persen": 1.89,
      "rasio_persaingan": "1 : 53",
      "rasio_angka": 53,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian diplomasi global, negosiasi multilateral, keamanan regional, ekonomi politik internasional, dan resolusi konflik.",
        "en": "Study of global diplomacy, multilateral negotiations, regional security, international political economy, and conflict resolution."
      },
      "fokus": {
        "id": [
          "Diplomasi & Negosiasi",
          "Ekonomi Politik Global",
          "Keamanan Internasional",
          "Hukum & Organisasi Multilateral"
        ],
        "en": [
          "Diplomacy & Negotiation",
          "Global Political Economy",
          "International Security",
          "International Organizations & Law"
        ]
      },
      "karir": {
        "id": [
          "Diplomat Kementerian Luar Negeri",
          "Petugas Lembaga Internasional (UN/ASEAN)",
          "Risk & Intelligence Analyst",
          "Jurnalis Luar Negeri"
        ],
        "en": [
          "Foreign Service Diplomat",
          "UN/ASEAN International Officer",
          "Risk & Geopolitical Analyst",
          "Foreign Correspondent"
        ]
      }
    }
  },
  {
    "id": "unp-psikologi",
    "kode_ilustratif": "ILU-UNP-001",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNP",
    "ptn_nama": "Universitas Negeri Padang",
    "ptn_nama_en": "Padang State University",
    "ptn_singkatan": "UNP",
    "ptn_kota": "Padang",
    "ptn_provinsi": "Sumatera Barat",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#E11D48",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unp.ac.id",
    "ptn_spmb_url": "https://spmb.unp.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1890,
      "riwayat_peminat": {
        "2024": 1890,
        "2023": 1780,
        "2022": 1680
      },
      "keketatan_persen": 1.85,
      "rasio_persaingan": "1 : 54",
      "rasio_angka": 54,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 3120,
      "riwayat_peminat": {
        "2024": 3120,
        "2023": 2940,
        "2022": 2790
      },
      "keketatan_persen": 1.92,
      "rasio_persaingan": "1 : 52",
      "rasio_angka": 52,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "ui-psikologi",
    "kode_ilustratif": "ILU-UI-005",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UI",
    "ptn_nama": "Universitas Indonesia",
    "ptn_nama_en": "University of Indonesia",
    "ptn_singkatan": "UI",
    "ptn_kota": "Depok",
    "ptn_provinsi": "Jawa Barat / DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#FACC15",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.ui.ac.id",
    "ptn_spmb_url": "https://penerimaan.ui.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 54,
      "peminat": 2870,
      "riwayat_peminat": {
        "2024": 2870,
        "2023": 2720,
        "2022": 2580
      },
      "keketatan_persen": 1.88,
      "rasio_persaingan": "1 : 53",
      "rasio_angka": 53,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 4650,
      "riwayat_peminat": {
        "2024": 4650,
        "2023": 4420,
        "2022": 4210
      },
      "keketatan_persen": 1.94,
      "rasio_persaingan": "1 : 52",
      "rasio_angka": 52,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "unj-manajemen",
    "kode_ilustratif": "ILU-UNJ-005",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNJ",
    "ptn_nama": "Universitas Negeri Jakarta",
    "ptn_nama_en": "State University of Jakarta",
    "ptn_singkatan": "UNJ",
    "ptn_kota": "Jakarta Timur",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unj.ac.id",
    "ptn_spmb_url": "https://penmaba.unj.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 50,
      "peminat": 2720,
      "riwayat_peminat": {
        "2024": 2720,
        "2023": 2560,
        "2022": 2420
      },
      "keketatan_persen": 1.84,
      "rasio_persaingan": "1 : 54",
      "rasio_angka": 54,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 85,
      "peminat": 4380,
      "riwayat_peminat": {
        "2024": 4380,
        "2023": 4130,
        "2022": 3920
      },
      "keketatan_persen": 1.94,
      "rasio_persaingan": "1 : 52",
      "rasio_angka": 52,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "ui-kedokteran",
    "kode_ilustratif": "ILU-UI-006",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UI",
    "ptn_nama": "Universitas Indonesia",
    "ptn_nama_en": "University of Indonesia",
    "ptn_singkatan": "UI",
    "ptn_kota": "Depok",
    "ptn_provinsi": "Jawa Barat / DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#FACC15",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.ui.ac.id",
    "ptn_spmb_url": "https://penerimaan.ui.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 1820,
      "riwayat_peminat": {
        "2024": 1820,
        "2023": 1690,
        "2022": 1580
      },
      "keketatan_persen": 2.47,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 7.7
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 3840,
      "riwayat_peminat": {
        "2024": 3840,
        "2023": 3680,
        "2022": 3450
      },
      "keketatan_persen": 1.95,
      "rasio_persaingan": "1 : 51",
      "rasio_angka": 51,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 4.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "upnvj-teknik-informatika",
    "kode_ilustratif": "ILU-UPNVJ-002",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UPNVJ",
    "ptn_nama": "UPN Veteran Jakarta",
    "ptn_nama_en": "UPN Veteran Jakarta",
    "ptn_singkatan": "UPNVJ",
    "ptn_kota": "Jakarta Selatan",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnvj.ac.id",
    "ptn_spmb_url": "https://penmaru.upnvj.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 32,
      "peminat": 1350,
      "riwayat_peminat": {
        "2024": 1350,
        "2023": 1270,
        "2022": 1190
      },
      "keketatan_persen": 2.37,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "snbt": {
      "daya_tampung": 55,
      "peminat": 2820,
      "riwayat_peminat": {
        "2024": 2820,
        "2023": 2650,
        "2022": 2510
      },
      "keketatan_persen": 1.95,
      "rasio_persaingan": "1 : 51",
      "rasio_angka": 51,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unand-teknik-informatika",
    "kode_ilustratif": "ILU-UNAND-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNAND",
    "ptn_nama": "Universitas Andalas",
    "ptn_nama_en": "Andalas University",
    "ptn_singkatan": "UNAND",
    "ptn_kota": "Padang",
    "ptn_provinsi": "Sumatera Barat",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#15803D",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unand.ac.id",
    "ptn_spmb_url": "https://pmb.unand.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 28,
      "peminat": 1290,
      "riwayat_peminat": {
        "2024": 1290,
        "2023": 1220,
        "2022": 1150
      },
      "keketatan_persen": 2.17,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 48,
      "peminat": 2450,
      "riwayat_peminat": {
        "2024": 2450,
        "2023": 2320,
        "2022": 2210
      },
      "keketatan_persen": 1.96,
      "rasio_persaingan": "1 : 51",
      "rasio_angka": 51,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unair-sistem-informasi",
    "kode_ilustratif": "ILU-UNAIR-002",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNAIR",
    "ptn_nama": "Universitas Airlangga",
    "ptn_nama_en": "Airlangga University",
    "ptn_singkatan": "UNAIR",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unair.ac.id",
    "ptn_spmb_url": "https://ppmb.unair.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 28,
      "peminat": 1150,
      "riwayat_peminat": {
        "2024": 1150,
        "2023": 1090,
        "2022": 1030
      },
      "keketatan_persen": 2.43,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "snbt": {
      "daya_tampung": 45,
      "peminat": 2280,
      "riwayat_peminat": {
        "2024": 2280,
        "2023": 2160,
        "2022": 2050
      },
      "keketatan_persen": 1.97,
      "rasio_persaingan": "1 : 51",
      "rasio_angka": 51,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "uns-psikologi",
    "kode_ilustratif": "ILU-UNS-004",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNS",
    "ptn_nama": "Universitas Sebelas Maret",
    "ptn_nama_en": "Sebelas Maret University",
    "ptn_singkatan": "UNS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uns.ac.id",
    "ptn_spmb_url": "https://spmb.uns.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 2980,
      "riwayat_peminat": {
        "2024": 2980,
        "2023": 2820,
        "2022": 2680
      },
      "keketatan_persen": 1.85,
      "rasio_persaingan": "1 : 54",
      "rasio_angka": 54,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 4580,
      "riwayat_peminat": {
        "2024": 4580,
        "2023": 4350,
        "2022": 4140
      },
      "keketatan_persen": 1.97,
      "rasio_persaingan": "1 : 51",
      "rasio_angka": 51,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "upnvyk-teknik-informatika",
    "kode_ilustratif": "ILU-UPNVYK-002",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UPNVYK",
    "ptn_nama": "UPN Veteran Yogyakarta",
    "ptn_nama_en": "UPN Veteran Yogyakarta",
    "ptn_singkatan": "UPNVYK",
    "ptn_kota": "Sleman",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#15803D",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnyk.ac.id",
    "ptn_spmb_url": "https://pmb.upnyk.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 1240,
      "riwayat_peminat": {
        "2024": 1240,
        "2023": 1160,
        "2022": 1090
      },
      "keketatan_persen": 2.42,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.9
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 2540,
      "riwayat_peminat": {
        "2024": 2540,
        "2023": 2390,
        "2022": 2260
      },
      "keketatan_persen": 1.97,
      "rasio_persaingan": "1 : 51",
      "rasio_angka": 51,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unnes-teknik-informatika",
    "kode_ilustratif": "ILU-UNNES-002",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNNES",
    "ptn_nama": "Universitas Negeri Semarang",
    "ptn_nama_en": "Semarang State University",
    "ptn_singkatan": "UNNES",
    "ptn_kota": "Semarang",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unnes.ac.id",
    "ptn_spmb_url": "https://spmb.unnes.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 32,
      "peminat": 1350,
      "riwayat_peminat": {
        "2024": 1350,
        "2023": 1260,
        "2022": 1180
      },
      "keketatan_persen": 2.37,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 7.1
    },
    "snbt": {
      "daya_tampung": 55,
      "peminat": 2750,
      "riwayat_peminat": {
        "2024": 2750,
        "2023": 2590,
        "2022": 2450
      },
      "keketatan_persen": 2.0,
      "rasio_persaingan": "1 : 50",
      "rasio_angka": 50,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "usu-teknik-informatika",
    "kode_ilustratif": "ILU-USU-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "USU",
    "ptn_nama": "Universitas Sumatera Utara",
    "ptn_nama_en": "University of North Sumatra",
    "ptn_singkatan": "USU",
    "ptn_kota": "Medan",
    "ptn_provinsi": "Sumatera Utara",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usu.ac.id",
    "ptn_spmb_url": "https://penerimaan.usu.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1580,
      "riwayat_peminat": {
        "2024": 1580,
        "2023": 1490,
        "2022": 1410
      },
      "keketatan_persen": 2.22,
      "rasio_persaingan": "1 : 45",
      "rasio_angka": 45,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 2980,
      "riwayat_peminat": {
        "2024": 2980,
        "2023": 2830,
        "2022": 2690
      },
      "keketatan_persen": 2.01,
      "rasio_persaingan": "1 : 50",
      "rasio_angka": 50,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "uny-manajemen",
    "kode_ilustratif": "ILU-UNY-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNY",
    "ptn_nama": "Universitas Negeri Yogyakarta",
    "ptn_nama_en": "Yogyakarta State University",
    "ptn_singkatan": "UNY",
    "ptn_kota": "Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uny.ac.id",
    "ptn_spmb_url": "https://pmb.uny.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 48,
      "peminat": 2480,
      "riwayat_peminat": {
        "2024": 2480,
        "2023": 2340,
        "2022": 2210
      },
      "keketatan_persen": 1.94,
      "rasio_persaingan": "1 : 52",
      "rasio_angka": 52,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 80,
      "peminat": 3980,
      "riwayat_peminat": {
        "2024": 3980,
        "2023": 3760,
        "2022": 3560
      },
      "keketatan_persen": 2.01,
      "rasio_persaingan": "1 : 50",
      "rasio_angka": 50,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "upnvj-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UPNVJ-003",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPNVJ",
    "ptn_nama": "UPN Veteran Jakarta",
    "ptn_nama_en": "UPN Veteran Jakarta",
    "ptn_singkatan": "UPNVJ",
    "ptn_kota": "Jakarta Selatan",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnvj.ac.id",
    "ptn_spmb_url": "https://penmaru.upnvj.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 48,
      "peminat": 2450,
      "riwayat_peminat": {
        "2024": 2450,
        "2023": 2310,
        "2022": 2180
      },
      "keketatan_persen": 1.96,
      "rasio_persaingan": "1 : 51",
      "rasio_angka": 51,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 80,
      "peminat": 3980,
      "riwayat_peminat": {
        "2024": 3980,
        "2023": 3760,
        "2022": 3570
      },
      "keketatan_persen": 2.01,
      "rasio_persaingan": "1 : 50",
      "rasio_angka": 50,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "upnvyk-teknik-perminyakan",
    "kode_ilustratif": "ILU-UPNVYK-003",
    "nama_prodi": "Teknik Perminyakan",
    "nama_prodi_en": "Teknik Perminyakan",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UPNVYK",
    "ptn_nama": "UPN Veteran Yogyakarta",
    "ptn_nama_en": "UPN Veteran Yogyakarta",
    "ptn_singkatan": "UPNVYK",
    "ptn_kota": "Sleman",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#15803D",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnyk.ac.id",
    "ptn_spmb_url": "https://pmb.upnyk.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1420,
      "riwayat_peminat": {
        "2024": 1420,
        "2023": 1340,
        "2022": 1260
      },
      "keketatan_persen": 2.46,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 2980,
      "riwayat_peminat": {
        "2024": 2980,
        "2023": 2810,
        "2022": 2660
      },
      "keketatan_persen": 2.01,
      "rasio_persaingan": "1 : 50",
      "rasio_angka": 50,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Teknik Perminyakan di UPN Veteran Yogyakarta yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Teknik Perminyakan program at UPN Veteran Yogyakarta covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "upnvj-farmasi",
    "kode_ilustratif": "ILU-UPNVJ-004",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UPNVJ",
    "ptn_nama": "UPN Veteran Jakarta",
    "ptn_nama_en": "UPN Veteran Jakarta",
    "ptn_singkatan": "UPNVJ",
    "ptn_kota": "Jakarta Selatan",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnvj.ac.id",
    "ptn_spmb_url": "https://penmaru.upnvj.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 24,
      "peminat": 980,
      "riwayat_peminat": {
        "2024": 980,
        "2023": 920,
        "2022": 860
      },
      "keketatan_persen": 2.45,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 40,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1860,
        "2022": 1760
      },
      "keketatan_persen": 2.02,
      "rasio_persaingan": "1 : 50",
      "rasio_angka": 50,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "unesa-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UNESA-001",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNESA",
    "ptn_nama": "Universitas Negeri Surabaya",
    "ptn_nama_en": "Surabaya State University",
    "ptn_singkatan": "UNESA",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unesa.ac.id",
    "ptn_spmb_url": "https://admisi.unesa.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 38,
      "peminat": 1820,
      "riwayat_peminat": {
        "2024": 1820,
        "2023": 1710,
        "2022": 1620
      },
      "keketatan_persen": 2.09,
      "rasio_persaingan": "1 : 48",
      "rasio_angka": 48,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 2950,
      "riwayat_peminat": {
        "2024": 2950,
        "2023": 2780,
        "2022": 2640
      },
      "keketatan_persen": 2.03,
      "rasio_persaingan": "1 : 49",
      "rasio_angka": 49,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "unsoed-kedokteran",
    "kode_ilustratif": "ILU-UNSOED-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNSOED",
    "ptn_nama": "Universitas Jenderal Soedirman",
    "ptn_nama_en": "Jenderal Soedirman University",
    "ptn_singkatan": "UNSOED",
    "ptn_kota": "Purwokerto",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsoed.ac.id",
    "ptn_spmb_url": "https://spmb.unsoed.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 40,
      "peminat": 1520,
      "riwayat_peminat": {
        "2024": 1520,
        "2023": 1430,
        "2022": 1350
      },
      "keketatan_persen": 2.63,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "snbt": {
      "daya_tampung": 65,
      "peminat": 3180,
      "riwayat_peminat": {
        "2024": 3180,
        "2023": 2980,
        "2022": 2840
      },
      "keketatan_persen": 2.04,
      "rasio_persaingan": "1 : 49",
      "rasio_angka": 49,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "its-desain-komunikasi-visual",
    "kode_ilustratif": "ILU-ITS-001",
    "nama_prodi": "Desain Komunikasi Visual",
    "nama_prodi_en": "Visual Communication Design (DKV)",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "ITS",
    "ptn_nama": "Institut Teknologi Sepuluh Nopember",
    "ptn_nama_en": "Sepuluh Nopember Institute of Technology",
    "ptn_singkatan": "ITS",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.its.ac.id",
    "ptn_spmb_url": "https://admission.its.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 28,
      "peminat": 1120,
      "riwayat_peminat": {
        "2024": 1120,
        "2023": 1050,
        "2022": 990
      },
      "keketatan_persen": 2.5,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.7
    },
    "snbt": {
      "daya_tampung": 45,
      "peminat": 2190,
      "riwayat_peminat": {
        "2024": 2190,
        "2023": 2080,
        "2022": 1980
      },
      "keketatan_persen": 2.05,
      "rasio_persaingan": "1 : 49",
      "rasio_angka": 49,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kreasi komunikasi grafis visual, identitas jenama (branding), tipografi, ilustrasi, desain interaksi UI/UX, dan multimedia gerak.",
        "en": "Creation of visual communication, brand identity, typography, illustration, UI/UX interaction design, and motion graphics."
      },
      "fokus": {
        "id": [
          "Branding & Identitas Visual",
          "Desain UI/UX & Interaksi",
          "Tipografi & Ilustrasi Digital",
          "Animasi & Motion Graphics"
        ],
        "en": [
          "Branding & Visual Identity",
          "UI/UX & Interaction Design",
          "Typography & Digital Illustration",
          "Animation & Motion Graphics"
        ]
      },
      "karir": {
        "id": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Ilustrator Profesional"
        ],
        "en": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Professional Illustrator"
        ]
      }
    }
  },
  {
    "id": "ugm-kedokteran",
    "kode_ilustratif": "ILU-UGM-005",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UGM",
    "ptn_nama": "Universitas Gadjah Mada",
    "ptn_nama_en": "Gadjah Mada University",
    "ptn_singkatan": "UGM",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ugm.ac.id",
    "ptn_spmb_url": "https://um.ugm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 53,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2010,
        "2022": 1910
      },
      "keketatan_persen": 2.47,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 7.0
    },
    "snbt": {
      "daya_tampung": 88,
      "peminat": 4280,
      "riwayat_peminat": {
        "2024": 4280,
        "2023": 4080,
        "2022": 3890
      },
      "keketatan_persen": 2.06,
      "rasio_persaingan": "1 : 49",
      "rasio_angka": 49,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 4.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "unair-kedokteran",
    "kode_ilustratif": "ILU-UNAIR-003",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNAIR",
    "ptn_nama": "Universitas Airlangga",
    "ptn_nama_en": "Airlangga University",
    "ptn_singkatan": "UNAIR",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unair.ac.id",
    "ptn_spmb_url": "https://ppmb.unair.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 50,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1870,
        "2022": 1780
      },
      "keketatan_persen": 2.53,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "snbt": {
      "daya_tampung": 80,
      "peminat": 3890,
      "riwayat_peminat": {
        "2024": 3890,
        "2023": 3690,
        "2022": 3520
      },
      "keketatan_persen": 2.06,
      "rasio_persaingan": "1 : 49",
      "rasio_angka": 49,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "um-psikologi",
    "kode_ilustratif": "ILU-UM-002",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UM",
    "ptn_nama": "Universitas Negeri Malang",
    "ptn_nama_en": "State University of Malang",
    "ptn_singkatan": "UM",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://um.ac.id",
    "ptn_spmb_url": "https://seleksi.um.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 40,
      "peminat": 2080,
      "riwayat_peminat": {
        "2024": 2080,
        "2023": 1960,
        "2022": 1850
      },
      "keketatan_persen": 1.92,
      "rasio_persaingan": "1 : 52",
      "rasio_angka": 52,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 70,
      "peminat": 3390,
      "riwayat_peminat": {
        "2024": 3390,
        "2023": 3200,
        "2022": 3040
      },
      "keketatan_persen": 2.06,
      "rasio_persaingan": "1 : 48",
      "rasio_angka": 48,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "unpad-manajemen",
    "kode_ilustratif": "ILU-UNPAD-005",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNPAD",
    "ptn_nama": "Universitas Padjadjaran",
    "ptn_nama_en": "Padjadjaran University",
    "ptn_singkatan": "UNPAD",
    "ptn_kota": "Sumedang / Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F97316",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpad.ac.id",
    "ptn_spmb_url": "https://smup.unpad.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 60,
      "peminat": 3180,
      "riwayat_peminat": {
        "2024": 3180,
        "2023": 3010,
        "2022": 2860
      },
      "keketatan_persen": 1.89,
      "rasio_persaingan": "1 : 53",
      "rasio_angka": 53,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "snbt": {
      "daya_tampung": 100,
      "peminat": 4780,
      "riwayat_peminat": {
        "2024": 4780,
        "2023": 4540,
        "2022": 4320
      },
      "keketatan_persen": 2.09,
      "rasio_persaingan": "1 : 48",
      "rasio_angka": 48,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "upi-manajemen",
    "kode_ilustratif": "ILU-UPI-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPI",
    "ptn_nama": "Universitas Pendidikan Indonesia",
    "ptn_nama_en": "Indonesia University of Education",
    "ptn_singkatan": "UPI",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upi.edu",
    "ptn_spmb_url": "https://pmb.upi.edu",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 60,
      "peminat": 3120,
      "riwayat_peminat": {
        "2024": 3120,
        "2023": 2960,
        "2022": 2810
      },
      "keketatan_persen": 1.92,
      "rasio_persaingan": "1 : 52",
      "rasio_angka": 52,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "snbt": {
      "daya_tampung": 100,
      "peminat": 4780,
      "riwayat_peminat": {
        "2024": 4780,
        "2023": 4540,
        "2022": 4320
      },
      "keketatan_persen": 2.09,
      "rasio_persaingan": "1 : 48",
      "rasio_angka": 48,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "upnvj-hubungan-internasional",
    "kode_ilustratif": "ILU-UPNVJ-005",
    "nama_prodi": "Hubungan Internasional",
    "nama_prodi_en": "International Relations",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPNVJ",
    "ptn_nama": "UPN Veteran Jakarta",
    "ptn_nama_en": "UPN Veteran Jakarta",
    "ptn_singkatan": "UPNVJ",
    "ptn_kota": "Jakarta Selatan",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnvj.ac.id",
    "ptn_spmb_url": "https://penmaru.upnvj.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 28,
      "peminat": 1280,
      "riwayat_peminat": {
        "2024": 1280,
        "2023": 1200,
        "2022": 1130
      },
      "keketatan_persen": 2.19,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.7
    },
    "snbt": {
      "daya_tampung": 45,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2030,
        "2022": 1920
      },
      "keketatan_persen": 2.09,
      "rasio_persaingan": "1 : 48",
      "rasio_angka": 48,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian diplomasi global, negosiasi multilateral, keamanan regional, ekonomi politik internasional, dan resolusi konflik.",
        "en": "Study of global diplomacy, multilateral negotiations, regional security, international political economy, and conflict resolution."
      },
      "fokus": {
        "id": [
          "Diplomasi & Negosiasi",
          "Ekonomi Politik Global",
          "Keamanan Internasional",
          "Hukum & Organisasi Multilateral"
        ],
        "en": [
          "Diplomacy & Negotiation",
          "Global Political Economy",
          "International Security",
          "International Organizations & Law"
        ]
      },
      "karir": {
        "id": [
          "Diplomat Kementerian Luar Negeri",
          "Petugas Lembaga Internasional (UN/ASEAN)",
          "Risk & Intelligence Analyst",
          "Jurnalis Luar Negeri"
        ],
        "en": [
          "Foreign Service Diplomat",
          "UN/ASEAN International Officer",
          "Risk & Geopolitical Analyst",
          "Foreign Correspondent"
        ]
      }
    }
  },
  {
    "id": "untan-kedokteran",
    "kode_ilustratif": "ILU-UNTAN-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNTAN",
    "ptn_nama": "Universitas Tanjungpura",
    "ptn_nama_en": "Tanjungpura University",
    "ptn_singkatan": "UNTAN",
    "ptn_kota": "Pontianak",
    "ptn_provinsi": "Kalimantan Barat",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untan.ac.id",
    "ptn_spmb_url": "https://scmb.untan.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 1180,
      "riwayat_peminat": {
        "2024": 1180,
        "2023": 1110,
        "2022": 1050
      },
      "keketatan_persen": 2.54,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 2390,
      "riwayat_peminat": {
        "2024": 2390,
        "2023": 2250,
        "2022": 2130
      },
      "keketatan_persen": 2.09,
      "rasio_persaingan": "1 : 48",
      "rasio_angka": 48,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "uns-manajemen",
    "kode_ilustratif": "ILU-UNS-005",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNS",
    "ptn_nama": "Universitas Sebelas Maret",
    "ptn_nama_en": "Sebelas Maret University",
    "ptn_singkatan": "UNS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uns.ac.id",
    "ptn_spmb_url": "https://spmb.uns.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 2780,
      "riwayat_peminat": {
        "2024": 2780,
        "2023": 2640,
        "2022": 2510
      },
      "keketatan_persen": 1.98,
      "rasio_persaingan": "1 : 51",
      "rasio_angka": 51,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 4290,
      "riwayat_peminat": {
        "2024": 4290,
        "2023": 4070,
        "2022": 3880
      },
      "keketatan_persen": 2.1,
      "rasio_persaingan": "1 : 48",
      "rasio_angka": 48,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unri-teknik-informatika",
    "kode_ilustratif": "ILU-UNRI-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNRI",
    "ptn_nama": "Universitas Riau",
    "ptn_nama_en": "Riau University",
    "ptn_singkatan": "UNRI",
    "ptn_kota": "Pekanbaru",
    "ptn_provinsi": "Riau",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0D9488",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unri.ac.id",
    "ptn_spmb_url": "https://um.unri.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 28,
      "peminat": 1120,
      "riwayat_peminat": {
        "2024": 1120,
        "2023": 1050,
        "2022": 990
      },
      "keketatan_persen": 2.5,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.7
    },
    "snbt": {
      "daya_tampung": 48,
      "peminat": 2280,
      "riwayat_peminat": {
        "2024": 2280,
        "2023": 2140,
        "2022": 2030
      },
      "keketatan_persen": 2.11,
      "rasio_persaingan": "1 : 48",
      "rasio_angka": 48,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "itb-arsitektur",
    "kode_ilustratif": "ILU-ITB-005",
    "nama_prodi": "Arsitektur",
    "nama_prodi_en": "Architecture",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITB",
    "ptn_nama": "Institut Teknologi Bandung",
    "ptn_nama_en": "Bandung Institute of Technology",
    "ptn_singkatan": "ITB",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.itb.ac.id",
    "ptn_spmb_url": "https://admission.itb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 32,
      "peminat": 1390,
      "riwayat_peminat": {
        "2024": 1390,
        "2023": 1310,
        "2022": 1240
      },
      "keketatan_persen": 2.3,
      "rasio_persaingan": "1 : 43",
      "rasio_angka": 43,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 55,
      "peminat": 2590,
      "riwayat_peminat": {
        "2024": 2590,
        "2023": 2460,
        "2022": 2340
      },
      "keketatan_persen": 2.12,
      "rasio_persaingan": "1 : 47",
      "rasio_angka": 47,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perancangan ruang, estetika bangunan, keberlanjutan lingkungan hidup, teknologi material, dan integrasi lanskap perkotaan.",
        "en": "Spatial design, building aesthetics, environmental sustainability, materials technology, and urban landscape integration."
      },
      "fokus": {
        "id": [
          "Studio Perancangan Arsitektur",
          "Teknologi Bangunan & Struktur",
          "Arsitektur Berkelanjutan (Green Building)",
          "Perencanaan Kawasan Perkotaan"
        ],
        "en": [
          "Architectural Design Studio",
          "Building & Structural Tech",
          "Sustainable / Green Building",
          "Urban Planning & Design"
        ]
      },
      "karir": {
        "id": [
          "Arsitek Perancang",
          "Urban Designer",
          "BIM Specialist",
          "Konsultan Bangunan Hijau",
          "Interior Architect"
        ],
        "en": [
          "Design Architect",
          "Urban Designer",
          "BIM Specialist",
          "Green Building Consultant",
          "Interior Architect"
        ]
      }
    }
  },
  {
    "id": "unnes-farmasi",
    "kode_ilustratif": "ILU-UNNES-003",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNNES",
    "ptn_nama": "Universitas Negeri Semarang",
    "ptn_nama_en": "Semarang State University",
    "ptn_singkatan": "UNNES",
    "ptn_kota": "Semarang",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unnes.ac.id",
    "ptn_spmb_url": "https://spmb.unnes.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 28,
      "peminat": 1080,
      "riwayat_peminat": {
        "2024": 1080,
        "2023": 1010,
        "2022": 950
      },
      "keketatan_persen": 2.59,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.9
    },
    "snbt": {
      "daya_tampung": 45,
      "peminat": 2120,
      "riwayat_peminat": {
        "2024": 2120,
        "2023": 1990,
        "2022": 1880
      },
      "keketatan_persen": 2.12,
      "rasio_persaingan": "1 : 47",
      "rasio_angka": 47,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "unmul-kedokteran",
    "kode_ilustratif": "ILU-UNMUL-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNMUL",
    "ptn_nama": "Universitas Mulawarman",
    "ptn_nama_en": "Mulawarman University",
    "ptn_singkatan": "UNMUL",
    "ptn_kota": "Samarinda",
    "ptn_provinsi": "Kalimantan Timur",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unmul.ac.id",
    "ptn_spmb_url": "https://spmb.unmul.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 32,
      "peminat": 1280,
      "riwayat_peminat": {
        "2024": 1280,
        "2023": 1200,
        "2022": 1130
      },
      "keketatan_persen": 2.5,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.7
    },
    "snbt": {
      "daya_tampung": 55,
      "peminat": 2580,
      "riwayat_peminat": {
        "2024": 2580,
        "2023": 2430,
        "2022": 2300
      },
      "keketatan_persen": 2.13,
      "rasio_persaingan": "1 : 47",
      "rasio_angka": 47,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "ipb-manajemen",
    "kode_ilustratif": "ILU-IPB-003",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "IPB",
    "ptn_nama": "IPB University",
    "ptn_nama_en": "IPB University",
    "ptn_singkatan": "IPB",
    "ptn_kota": "Bogor",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ipb.ac.id",
    "ptn_spmb_url": "https://admisi.ipb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 50,
      "peminat": 2450,
      "riwayat_peminat": {
        "2024": 2450,
        "2023": 2320,
        "2022": 2190
      },
      "keketatan_persen": 2.04,
      "rasio_persaingan": "1 : 49",
      "rasio_angka": 49,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "snbt": {
      "daya_tampung": 85,
      "peminat": 3980,
      "riwayat_peminat": {
        "2024": 3980,
        "2023": 3790,
        "2022": 3620
      },
      "keketatan_persen": 2.14,
      "rasio_persaingan": "1 : 47",
      "rasio_angka": 47,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "ugm-psikologi",
    "kode_ilustratif": "ILU-UGM-006",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UGM",
    "ptn_nama": "Universitas Gadjah Mada",
    "ptn_nama_en": "Gadjah Mada University",
    "ptn_singkatan": "UGM",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ugm.ac.id",
    "ptn_spmb_url": "https://um.ugm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 68,
      "peminat": 3420,
      "riwayat_peminat": {
        "2024": 3420,
        "2023": 3250,
        "2022": 3080
      },
      "keketatan_persen": 1.99,
      "rasio_persaingan": "1 : 50",
      "rasio_angka": 50,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.2
    },
    "snbt": {
      "daya_tampung": 110,
      "peminat": 5120,
      "riwayat_peminat": {
        "2024": 5120,
        "2023": 4890,
        "2022": 4670
      },
      "keketatan_persen": 2.15,
      "rasio_persaingan": "1 : 47",
      "rasio_angka": 47,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 4.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "upnvyk-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UPNVYK-004",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPNVYK",
    "ptn_nama": "UPN Veteran Yogyakarta",
    "ptn_nama_en": "UPN Veteran Yogyakarta",
    "ptn_singkatan": "UPNVYK",
    "ptn_kota": "Sleman",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#15803D",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnyk.ac.id",
    "ptn_spmb_url": "https://pmb.upnyk.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 42,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1870,
        "2022": 1760
      },
      "keketatan_persen": 2.12,
      "rasio_persaingan": "1 : 47",
      "rasio_angka": 47,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "snbt": {
      "daya_tampung": 70,
      "peminat": 3250,
      "riwayat_peminat": {
        "2024": 3250,
        "2023": 3070,
        "2022": 2910
      },
      "keketatan_persen": 2.15,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "usu-kedokteran",
    "kode_ilustratif": "ILU-USU-002",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "USU",
    "ptn_nama": "Universitas Sumatera Utara",
    "ptn_nama_en": "University of North Sumatra",
    "ptn_singkatan": "USU",
    "ptn_kota": "Medan",
    "ptn_provinsi": "Sumatera Utara",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usu.ac.id",
    "ptn_spmb_url": "https://penerimaan.usu.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 48,
      "peminat": 1890,
      "riwayat_peminat": {
        "2024": 1890,
        "2023": 1780,
        "2022": 1690
      },
      "keketatan_persen": 2.54,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 80,
      "peminat": 3680,
      "riwayat_peminat": {
        "2024": 3680,
        "2023": 3490,
        "2022": 3320
      },
      "keketatan_persen": 2.17,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "usu-psikologi",
    "kode_ilustratif": "ILU-USU-003",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "USU",
    "ptn_nama": "Universitas Sumatera Utara",
    "ptn_nama_en": "University of North Sumatra",
    "ptn_singkatan": "USU",
    "ptn_kota": "Medan",
    "ptn_provinsi": "Sumatera Utara",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usu.ac.id",
    "ptn_spmb_url": "https://penerimaan.usu.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 2180,
      "riwayat_peminat": {
        "2024": 2180,
        "2023": 2060,
        "2022": 1950
      },
      "keketatan_persen": 2.06,
      "rasio_persaingan": "1 : 48",
      "rasio_angka": 48,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 3450,
      "riwayat_peminat": {
        "2024": 3450,
        "2023": 3270,
        "2022": 3120
      },
      "keketatan_persen": 2.17,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "unesa-psikologi",
    "kode_ilustratif": "ILU-UNESA-002",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNESA",
    "ptn_nama": "Universitas Negeri Surabaya",
    "ptn_nama_en": "Surabaya State University",
    "ptn_singkatan": "UNESA",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unesa.ac.id",
    "ptn_spmb_url": "https://admisi.unesa.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2020,
        "2022": 1910
      },
      "keketatan_persen": 2.09,
      "rasio_persaingan": "1 : 48",
      "rasio_angka": 48,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 3450,
      "riwayat_peminat": {
        "2024": 3450,
        "2023": 3260,
        "2022": 3100
      },
      "keketatan_persen": 2.17,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "unsri-teknik-informatika",
    "kode_ilustratif": "ILU-UNSRI-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNSRI",
    "ptn_nama": "Universitas Sriwijaya",
    "ptn_nama_en": "Sriwijaya University",
    "ptn_singkatan": "UNSRI",
    "ptn_kota": "Palembang / Indralaya",
    "ptn_provinsi": "Sumatera Selatan",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#D97706",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsri.ac.id",
    "ptn_spmb_url": "https://usm.unsri.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 32,
      "peminat": 1280,
      "riwayat_peminat": {
        "2024": 1280,
        "2023": 1200,
        "2022": 1130
      },
      "keketatan_persen": 2.5,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.7
    },
    "snbt": {
      "daya_tampung": 55,
      "peminat": 2540,
      "riwayat_peminat": {
        "2024": 2540,
        "2023": 2390,
        "2022": 2260
      },
      "keketatan_persen": 2.17,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unila-teknik-informatika",
    "kode_ilustratif": "ILU-UNILA-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNILA",
    "ptn_nama": "Universitas Lampung",
    "ptn_nama_en": "Lampung University",
    "ptn_singkatan": "UNILA",
    "ptn_kota": "Bandar Lampung",
    "ptn_provinsi": "Lampung",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unila.ac.id",
    "ptn_spmb_url": "https://simanila.unila.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 28,
      "peminat": 1080,
      "riwayat_peminat": {
        "2024": 1080,
        "2023": 1020,
        "2022": 960
      },
      "keketatan_persen": 2.59,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "snbt": {
      "daya_tampung": 48,
      "peminat": 2210,
      "riwayat_peminat": {
        "2024": 2210,
        "2023": 2080,
        "2022": 1970
      },
      "keketatan_persen": 2.17,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "its-teknik-informatika",
    "kode_ilustratif": "ILU-ITS-002",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITS",
    "ptn_nama": "Institut Teknologi Sepuluh Nopember",
    "ptn_nama_en": "Sepuluh Nopember Institute of Technology",
    "ptn_singkatan": "ITS",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.its.ac.id",
    "ptn_spmb_url": "https://admission.its.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 54,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2030,
        "2022": 1920
      },
      "keketatan_persen": 2.51,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 4120,
      "riwayat_peminat": {
        "2024": 4120,
        "2023": 3910,
        "2022": 3720
      },
      "keketatan_persen": 2.18,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "upnvj-manajemen",
    "kode_ilustratif": "ILU-UPNVJ-006",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPNVJ",
    "ptn_nama": "UPN Veteran Jakarta",
    "ptn_nama_en": "UPN Veteran Jakarta",
    "ptn_singkatan": "UPNVJ",
    "ptn_kota": "Jakarta Selatan",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnvj.ac.id",
    "ptn_spmb_url": "https://penmaru.upnvj.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 54,
      "peminat": 2580,
      "riwayat_peminat": {
        "2024": 2580,
        "2023": 2430,
        "2022": 2300
      },
      "keketatan_persen": 2.09,
      "rasio_persaingan": "1 : 48",
      "rasio_angka": 48,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 4120,
      "riwayat_peminat": {
        "2024": 4120,
        "2023": 3890,
        "2022": 3690
      },
      "keketatan_persen": 2.18,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unud-teknik-informatika",
    "kode_ilustratif": "ILU-UNUD-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNUD",
    "ptn_nama": "Universitas Udayana",
    "ptn_nama_en": "Udayana University",
    "ptn_singkatan": "UNUD",
    "ptn_kota": "Badung / Denpasar",
    "ptn_provinsi": "Bali",
    "ptn_wilayah": "Bali-Nusa Tenggara",
    "ptn_tipe": "PTN",
    "ptn_warna": "#9333EA",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unud.ac.id",
    "ptn_spmb_url": "https://utbk.unud.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 1180,
      "riwayat_peminat": {
        "2024": 1180,
        "2023": 1110,
        "2022": 1050
      },
      "keketatan_persen": 2.54,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 2280,
      "riwayat_peminat": {
        "2024": 2280,
        "2023": 2160,
        "2022": 2050
      },
      "keketatan_persen": 2.19,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unsoed-teknik-informatika",
    "kode_ilustratif": "ILU-UNSOED-002",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNSOED",
    "ptn_nama": "Universitas Jenderal Soedirman",
    "ptn_nama_en": "Jenderal Soedirman University",
    "ptn_singkatan": "UNSOED",
    "ptn_kota": "Purwokerto",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsoed.ac.id",
    "ptn_spmb_url": "https://spmb.unsoed.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 1150,
      "riwayat_peminat": {
        "2024": 1150,
        "2023": 1080,
        "2022": 1010
      },
      "keketatan_persen": 2.61,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 2280,
      "riwayat_peminat": {
        "2024": 2280,
        "2023": 2150,
        "2022": 2020
      },
      "keketatan_persen": 2.19,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unsri-kedokteran",
    "kode_ilustratif": "ILU-UNSRI-002",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNSRI",
    "ptn_nama": "Universitas Sriwijaya",
    "ptn_nama_en": "Sriwijaya University",
    "ptn_singkatan": "UNSRI",
    "ptn_kota": "Palembang / Indralaya",
    "ptn_provinsi": "Sumatera Selatan",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#D97706",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsri.ac.id",
    "ptn_spmb_url": "https://usm.unsri.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 1680,
      "riwayat_peminat": {
        "2024": 1680,
        "2023": 1580,
        "2022": 1490
      },
      "keketatan_persen": 2.68,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 3420,
      "riwayat_peminat": {
        "2024": 3420,
        "2023": 3230,
        "2022": 3060
      },
      "keketatan_persen": 2.19,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "ipb-ilmu-komputer",
    "kode_ilustratif": "ILU-IPB-004",
    "nama_prodi": "Ilmu Komputer",
    "nama_prodi_en": "Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "IPB",
    "ptn_nama": "IPB University",
    "ptn_nama_en": "IPB University",
    "ptn_singkatan": "IPB",
    "ptn_kota": "Bogor",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ipb.ac.id",
    "ptn_spmb_url": "https://admisi.ipb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 42,
      "peminat": 1650,
      "riwayat_peminat": {
        "2024": 1650,
        "2023": 1560,
        "2022": 1470
      },
      "keketatan_persen": 2.55,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "snbt": {
      "daya_tampung": 70,
      "peminat": 3180,
      "riwayat_peminat": {
        "2024": 3180,
        "2023": 3020,
        "2022": 2880
      },
      "keketatan_persen": 2.2,
      "rasio_persaingan": "1 : 45",
      "rasio_angka": 45,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unila-kedokteran",
    "kode_ilustratif": "ILU-UNILA-002",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNILA",
    "ptn_nama": "Universitas Lampung",
    "ptn_nama_en": "Lampung University",
    "ptn_singkatan": "UNILA",
    "ptn_kota": "Bandar Lampung",
    "ptn_provinsi": "Lampung",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unila.ac.id",
    "ptn_spmb_url": "https://simanila.unila.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 42,
      "peminat": 1540,
      "riwayat_peminat": {
        "2024": 1540,
        "2023": 1450,
        "2022": 1370
      },
      "keketatan_persen": 2.73,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 70,
      "peminat": 3180,
      "riwayat_peminat": {
        "2024": 3180,
        "2023": 3000,
        "2022": 2850
      },
      "keketatan_persen": 2.2,
      "rasio_persaingan": "1 : 45",
      "rasio_angka": 45,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "upnvjt-teknik-informatika",
    "kode_ilustratif": "ILU-UPNVJT-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UPNVJT",
    "ptn_nama": "UPN Veteran Jawa Timur",
    "ptn_nama_en": "UPN Veteran East Java",
    "ptn_singkatan": "UPNVJT",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#166534",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnjatim.ac.id",
    "ptn_spmb_url": "https://simaba.upnjatim.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1320,
      "riwayat_peminat": {
        "2024": 1320,
        "2023": 1240,
        "2022": 1170
      },
      "keketatan_persen": 2.65,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 2720,
      "riwayat_peminat": {
        "2024": 2720,
        "2023": 2560,
        "2022": 2420
      },
      "keketatan_persen": 2.21,
      "rasio_persaingan": "1 : 45",
      "rasio_angka": 45,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "upi-sistem-informasi",
    "kode_ilustratif": "ILU-UPI-005",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UPI",
    "ptn_nama": "Universitas Pendidikan Indonesia",
    "ptn_nama_en": "Indonesia University of Education",
    "ptn_singkatan": "UPI",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upi.edu",
    "ptn_spmb_url": "https://pmb.upi.edu",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 25,
      "peminat": 980,
      "riwayat_peminat": {
        "2024": 980,
        "2023": 920,
        "2022": 870
      },
      "keketatan_persen": 2.55,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 42,
      "peminat": 1890,
      "riwayat_peminat": {
        "2024": 1890,
        "2023": 1790,
        "2022": 1710
      },
      "keketatan_persen": 2.22,
      "rasio_persaingan": "1 : 45",
      "rasio_angka": 45,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "unp-teknik-informatika",
    "kode_ilustratif": "ILU-UNP-002",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNP",
    "ptn_nama": "Universitas Negeri Padang",
    "ptn_nama_en": "Padang State University",
    "ptn_singkatan": "UNP",
    "ptn_kota": "Padang",
    "ptn_provinsi": "Sumatera Barat",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#E11D48",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unp.ac.id",
    "ptn_spmb_url": "https://spmb.unp.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 32,
      "peminat": 1280,
      "riwayat_peminat": {
        "2024": 1280,
        "2023": 1200,
        "2022": 1130
      },
      "keketatan_persen": 2.5,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.7
    },
    "snbt": {
      "daya_tampung": 55,
      "peminat": 2480,
      "riwayat_peminat": {
        "2024": 2480,
        "2023": 2340,
        "2022": 2210
      },
      "keketatan_persen": 2.22,
      "rasio_persaingan": "1 : 45",
      "rasio_angka": 45,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "um-desain-komunikasi-visual",
    "kode_ilustratif": "ILU-UM-003",
    "nama_prodi": "Desain Komunikasi Visual",
    "nama_prodi_en": "Visual Communication Design (DKV)",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UM",
    "ptn_nama": "Universitas Negeri Malang",
    "ptn_nama_en": "State University of Malang",
    "ptn_singkatan": "UM",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://um.ac.id",
    "ptn_spmb_url": "https://seleksi.um.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 1340,
      "riwayat_peminat": {
        "2024": 1340,
        "2023": 1260,
        "2022": 1190
      },
      "keketatan_persen": 2.24,
      "rasio_persaingan": "1 : 45",
      "rasio_angka": 45,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 2240,
      "riwayat_peminat": {
        "2024": 2240,
        "2023": 2110,
        "2022": 2000
      },
      "keketatan_persen": 2.23,
      "rasio_persaingan": "1 : 45",
      "rasio_angka": 45,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kreasi komunikasi grafis visual, identitas jenama (branding), tipografi, ilustrasi, desain interaksi UI/UX, dan multimedia gerak.",
        "en": "Creation of visual communication, brand identity, typography, illustration, UI/UX interaction design, and motion graphics."
      },
      "fokus": {
        "id": [
          "Branding & Identitas Visual",
          "Desain UI/UX & Interaksi",
          "Tipografi & Ilustrasi Digital",
          "Animasi & Motion Graphics"
        ],
        "en": [
          "Branding & Visual Identity",
          "UI/UX & Interaction Design",
          "Typography & Digital Illustration",
          "Animation & Motion Graphics"
        ]
      },
      "karir": {
        "id": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Ilustrator Profesional"
        ],
        "en": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Professional Illustrator"
        ]
      }
    }
  },
  {
    "id": "ulm-kedokteran",
    "kode_ilustratif": "ILU-ULM-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ULM",
    "ptn_nama": "Universitas Lambung Mangkurat",
    "ptn_nama_en": "Lambung Mangkurat University",
    "ptn_singkatan": "ULM",
    "ptn_kota": "Banjarmasin",
    "ptn_provinsi": "Kalimantan Selatan",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ulm.ac.id",
    "ptn_spmb_url": "https://admisi.ulm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1320,
      "riwayat_peminat": {
        "2024": 1320,
        "2023": 1240,
        "2022": 1170
      },
      "keketatan_persen": 2.65,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 2680,
      "riwayat_peminat": {
        "2024": 2680,
        "2023": 2520,
        "2022": 2390
      },
      "keketatan_persen": 2.24,
      "rasio_persaingan": "1 : 45",
      "rasio_angka": 45,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "ui-farmasi",
    "kode_ilustratif": "ILU-UI-007",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UI",
    "ptn_nama": "Universitas Indonesia",
    "ptn_nama_en": "University of Indonesia",
    "ptn_singkatan": "UI",
    "ptn_kota": "Depok",
    "ptn_provinsi": "Jawa Barat / DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#FACC15",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.ui.ac.id",
    "ptn_spmb_url": "https://penerimaan.ui.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 24,
      "peminat": 890,
      "riwayat_peminat": {
        "2024": 890,
        "2023": 840,
        "2022": 790
      },
      "keketatan_persen": 2.7,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 40,
      "peminat": 1780,
      "riwayat_peminat": {
        "2024": 1780,
        "2023": 1690,
        "2022": 1590
      },
      "keketatan_persen": 2.25,
      "rasio_persaingan": "1 : 44",
      "rasio_angka": 44,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "ugm-akuntansi",
    "kode_ilustratif": "ILU-UGM-007",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UGM",
    "ptn_nama": "Universitas Gadjah Mada",
    "ptn_nama_en": "Gadjah Mada University",
    "ptn_singkatan": "UGM",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ugm.ac.id",
    "ptn_spmb_url": "https://um.ugm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 2120,
      "riwayat_peminat": {
        "2024": 2120,
        "2023": 2010,
        "2022": 1910
      },
      "keketatan_persen": 2.12,
      "rasio_persaingan": "1 : 47",
      "rasio_angka": 47,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 3340,
      "riwayat_peminat": {
        "2024": 3340,
        "2023": 3190,
        "2022": 3050
      },
      "keketatan_persen": 2.25,
      "rasio_persaingan": "1 : 45",
      "rasio_angka": 45,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 4.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  },
  {
    "id": "unsoed-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UNSOED-003",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNSOED",
    "ptn_nama": "Universitas Jenderal Soedirman",
    "ptn_nama_en": "Jenderal Soedirman University",
    "ptn_singkatan": "UNSOED",
    "ptn_kota": "Purwokerto",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsoed.ac.id",
    "ptn_spmb_url": "https://spmb.unsoed.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 40,
      "peminat": 1780,
      "riwayat_peminat": {
        "2024": 1780,
        "2023": 1670,
        "2022": 1580
      },
      "keketatan_persen": 2.25,
      "rasio_persaingan": "1 : 44",
      "rasio_angka": 44,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.6
    },
    "snbt": {
      "daya_tampung": 65,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890,
        "2023": 2740,
        "2022": 2610
      },
      "keketatan_persen": 2.25,
      "rasio_persaingan": "1 : 44",
      "rasio_angka": 44,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "unri-kedokteran",
    "kode_ilustratif": "ILU-UNRI-002",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNRI",
    "ptn_nama": "Universitas Riau",
    "ptn_nama_en": "Riau University",
    "ptn_singkatan": "UNRI",
    "ptn_kota": "Pekanbaru",
    "ptn_provinsi": "Riau",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0D9488",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unri.ac.id",
    "ptn_spmb_url": "https://um.unri.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 38,
      "peminat": 1420,
      "riwayat_peminat": {
        "2024": 1420,
        "2023": 1340,
        "2022": 1260
      },
      "keketatan_persen": 2.68,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 65,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890,
        "2023": 2720,
        "2022": 2580
      },
      "keketatan_persen": 2.25,
      "rasio_persaingan": "1 : 44",
      "rasio_angka": 44,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "unhas-kedokteran",
    "kode_ilustratif": "ILU-UNHAS-002",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNHAS",
    "ptn_nama": "Universitas Hasanuddin",
    "ptn_nama_en": "Hasanuddin University",
    "ptn_singkatan": "UNHAS",
    "ptn_kota": "Makassar",
    "ptn_provinsi": "Sulawesi Selatan",
    "ptn_wilayah": "Sulawesi",
    "ptn_tipe": "PTN",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unhas.ac.id",
    "ptn_spmb_url": "https://regpmb.unhas.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 2080,
      "riwayat_peminat": {
        "2024": 2080,
        "2023": 1960,
        "2022": 1860
      },
      "keketatan_persen": 2.64,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 3980,
      "riwayat_peminat": {
        "2024": 3980,
        "2023": 3780,
        "2022": 3600
      },
      "keketatan_persen": 2.26,
      "rasio_persaingan": "1 : 44",
      "rasio_angka": 44,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "unpad-kedokteran",
    "kode_ilustratif": "ILU-UNPAD-006",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNPAD",
    "ptn_nama": "Universitas Padjadjaran",
    "ptn_nama_en": "Padjadjaran University",
    "ptn_singkatan": "UNPAD",
    "ptn_kota": "Sumedang / Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F97316",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpad.ac.id",
    "ptn_spmb_url": "https://smup.unpad.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 2180,
      "riwayat_peminat": {
        "2024": 2180,
        "2023": 2050,
        "2022": 1940
      },
      "keketatan_persen": 2.52,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "snbt": {
      "daya_tampung": 95,
      "peminat": 4180,
      "riwayat_peminat": {
        "2024": 4180,
        "2023": 3970,
        "2022": 3780
      },
      "keketatan_persen": 2.27,
      "rasio_persaingan": "1 : 44",
      "rasio_angka": 44,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "usu-manajemen",
    "kode_ilustratif": "ILU-USU-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "USU",
    "ptn_nama": "Universitas Sumatera Utara",
    "ptn_nama_en": "University of North Sumatra",
    "ptn_singkatan": "USU",
    "ptn_kota": "Medan",
    "ptn_provinsi": "Sumatera Utara",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usu.ac.id",
    "ptn_spmb_url": "https://penerimaan.usu.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 2680,
      "riwayat_peminat": {
        "2024": 2680,
        "2023": 2540,
        "2022": 2410
      },
      "keketatan_persen": 2.05,
      "rasio_persaingan": "1 : 49",
      "rasio_angka": 49,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "snbt": {
      "daya_tampung": 95,
      "peminat": 4180,
      "riwayat_peminat": {
        "2024": 4180,
        "2023": 3970,
        "2022": 3780
      },
      "keketatan_persen": 2.27,
      "rasio_persaingan": "1 : 44",
      "rasio_angka": 44,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unesa-teknik-informatika",
    "kode_ilustratif": "ILU-UNESA-003",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNESA",
    "ptn_nama": "Universitas Negeri Surabaya",
    "ptn_nama_en": "Surabaya State University",
    "ptn_singkatan": "UNESA",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unesa.ac.id",
    "ptn_spmb_url": "https://admisi.unesa.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 36,
      "peminat": 1290,
      "riwayat_peminat": {
        "2024": 1290,
        "2023": 1210,
        "2022": 1140
      },
      "keketatan_persen": 2.79,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.6
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 2640,
      "riwayat_peminat": {
        "2024": 2640,
        "2023": 2480,
        "2022": 2350
      },
      "keketatan_persen": 2.27,
      "rasio_persaingan": "1 : 44",
      "rasio_angka": 44,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unair-psikologi",
    "kode_ilustratif": "ILU-UNAIR-004",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNAIR",
    "ptn_nama": "Universitas Airlangga",
    "ptn_nama_en": "Airlangga University",
    "ptn_singkatan": "UNAIR",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unair.ac.id",
    "ptn_spmb_url": "https://ppmb.unair.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 65,
      "peminat": 2980,
      "riwayat_peminat": {
        "2024": 2980,
        "2023": 2820,
        "2022": 2690
      },
      "keketatan_persen": 2.18,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 105,
      "peminat": 4580,
      "riwayat_peminat": {
        "2024": 4580,
        "2023": 4360,
        "2022": 4170
      },
      "keketatan_persen": 2.29,
      "rasio_persaingan": "1 : 44",
      "rasio_angka": 44,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "uns-kedokteran",
    "kode_ilustratif": "ILU-UNS-006",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNS",
    "ptn_nama": "Universitas Sebelas Maret",
    "ptn_nama_en": "Sebelas Maret University",
    "ptn_singkatan": "UNS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uns.ac.id",
    "ptn_spmb_url": "https://spmb.uns.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 1680,
      "riwayat_peminat": {
        "2024": 1680,
        "2023": 1590,
        "2022": 1490
      },
      "keketatan_persen": 2.68,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 3280,
      "riwayat_peminat": {
        "2024": 3280,
        "2023": 3110,
        "2022": 2950
      },
      "keketatan_persen": 2.29,
      "rasio_persaingan": "1 : 44",
      "rasio_angka": 44,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "ub-farmasi",
    "kode_ilustratif": "ILU-UB-001",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UB",
    "ptn_nama": "Universitas Brawijaya",
    "ptn_nama_en": "Brawijaya University",
    "ptn_singkatan": "UB",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ub.ac.id",
    "ptn_spmb_url": "https://selma.ub.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1480,
      "riwayat_peminat": {
        "2024": 1480,
        "2023": 1390,
        "2022": 1320
      },
      "keketatan_persen": 2.36,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 2590,
      "riwayat_peminat": {
        "2024": 2590,
        "2023": 2460,
        "2022": 2340
      },
      "keketatan_persen": 2.32,
      "rasio_persaingan": "1 : 43",
      "rasio_angka": 43,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "unpad-farmasi",
    "kode_ilustratif": "ILU-UNPAD-007",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNPAD",
    "ptn_nama": "Universitas Padjadjaran",
    "ptn_nama_en": "Padjadjaran University",
    "ptn_singkatan": "UNPAD",
    "ptn_kota": "Sumedang / Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F97316",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpad.ac.id",
    "ptn_spmb_url": "https://smup.unpad.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 48,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1870,
        "2022": 1770
      },
      "keketatan_persen": 2.42,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "snbt": {
      "daya_tampung": 80,
      "peminat": 3450,
      "riwayat_peminat": {
        "2024": 3450,
        "2023": 3270,
        "2022": 3110
      },
      "keketatan_persen": 2.32,
      "rasio_persaingan": "1 : 43",
      "rasio_angka": 43,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "um-manajemen",
    "kode_ilustratif": "ILU-UM-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UM",
    "ptn_nama": "Universitas Negeri Malang",
    "ptn_nama_en": "State University of Malang",
    "ptn_singkatan": "UM",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://um.ac.id",
    "ptn_spmb_url": "https://seleksi.um.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 2450,
      "riwayat_peminat": {
        "2024": 2450,
        "2023": 2310,
        "2022": 2190
      },
      "keketatan_persen": 2.24,
      "rasio_persaingan": "1 : 45",
      "rasio_angka": 45,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 3880,
      "riwayat_peminat": {
        "2024": 3880,
        "2023": 3660,
        "2022": 3480
      },
      "keketatan_persen": 2.32,
      "rasio_persaingan": "1 : 43",
      "rasio_angka": 43,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unsoed-farmasi",
    "kode_ilustratif": "ILU-UNSOED-004",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNSOED",
    "ptn_nama": "Universitas Jenderal Soedirman",
    "ptn_nama_en": "Jenderal Soedirman University",
    "ptn_singkatan": "UNSOED",
    "ptn_kota": "Purwokerto",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsoed.ac.id",
    "ptn_spmb_url": "https://spmb.unsoed.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1210,
      "riwayat_peminat": {
        "2024": 1210,
        "2023": 1140,
        "2022": 1080
      },
      "keketatan_persen": 2.89,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 55,
      "peminat": 2340,
      "riwayat_peminat": {
        "2024": 2340,
        "2023": 2210,
        "2022": 2090
      },
      "keketatan_persen": 2.35,
      "rasio_persaingan": "1 : 43",
      "rasio_angka": 43,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "ui-manajemen",
    "kode_ilustratif": "ILU-UI-008",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UI",
    "ptn_nama": "Universitas Indonesia",
    "ptn_nama_en": "University of Indonesia",
    "ptn_singkatan": "UI",
    "ptn_kota": "Depok",
    "ptn_provinsi": "Jawa Barat / DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#FACC15",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.ui.ac.id",
    "ptn_spmb_url": "https://penerimaan.ui.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 60,
      "peminat": 2540,
      "riwayat_peminat": {
        "2024": 2540,
        "2023": 2410,
        "2022": 2290
      },
      "keketatan_persen": 2.36,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "snbt": {
      "daya_tampung": 100,
      "peminat": 4210,
      "riwayat_peminat": {
        "2024": 4210,
        "2023": 4020,
        "2022": 3860
      },
      "keketatan_persen": 2.38,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 4.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "itb-teknik-industri",
    "kode_ilustratif": "ILU-ITB-006",
    "nama_prodi": "Teknik Industri",
    "nama_prodi_en": "Industrial Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITB",
    "ptn_nama": "Institut Teknologi Bandung",
    "ptn_nama_en": "Bandung Institute of Technology",
    "ptn_singkatan": "ITB",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.itb.ac.id",
    "ptn_spmb_url": "https://admission.itb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 1680,
      "riwayat_peminat": {
        "2024": 1680,
        "2023": 1590,
        "2022": 1510
      },
      "keketatan_persen": 2.68,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 3150,
      "riwayat_peminat": {
        "2024": 3150,
        "2023": 2990,
        "2022": 2840
      },
      "keketatan_persen": 2.38,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Optimalisasi sistem terintegrasi yang melibatkan manusia, mesin, material, informasi, dan energi untuk efisiensi produksi maksimal.",
        "en": "Optimization of integrated systems involving people, machinery, materials, information, and energy for peak operational efficiency."
      },
      "fokus": {
        "id": [
          "Manajemen Rantai Pasok (SCM)",
          "Riset Operasi & Optimasi",
          "Ergonomi & Perancangan Kerja",
          "Pengendalian Kualitas (Six Sigma)"
        ],
        "en": [
          "Supply Chain Management",
          "Operations Research",
          "Ergonomics & Work Design",
          "Quality Control (Six Sigma)"
        ]
      },
      "karir": {
        "id": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ],
        "en": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ]
      }
    }
  },
  {
    "id": "ugm-statistika",
    "kode_ilustratif": "ILU-UGM-008",
    "nama_prodi": "Statistika",
    "nama_prodi_en": "Statistics / Data Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UGM",
    "ptn_nama": "Universitas Gadjah Mada",
    "ptn_nama_en": "Gadjah Mada University",
    "ptn_singkatan": "UGM",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ugm.ac.id",
    "ptn_spmb_url": "https://um.ugm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 24,
      "peminat": 870,
      "riwayat_peminat": {
        "2024": 870,
        "2023": 820,
        "2022": 780
      },
      "keketatan_persen": 2.76,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 40,
      "peminat": 1680,
      "riwayat_peminat": {
        "2024": 1680,
        "2023": 1590,
        "2022": 1510
      },
      "keketatan_persen": 2.38,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Metodologi pemodelan probabilistik, komputasi inferensial, riset data kuantitatif, analisis multivariat, dan pemodelan prediktif.",
        "en": "Methodologies for probabilistic modeling, inferential computing, quantitative data research, multivariate analysis, and predictive models."
      },
      "fokus": {
        "id": [
          "Analisis Regresi & Time Series",
          "Komputasi Statistik & R/Python",
          "Statistika Spasial & Bayesian",
          "Big Data Analytics"
        ],
        "en": [
          "Regression & Time Series",
          "Statistical Computing (R/Python)",
          "Spatial & Bayesian Statistics",
          "Big Data Analytics"
        ]
      },
      "karir": {
        "id": [
          "Data Scientist",
          "Quantitative Analyst (Quant)",
          "Aktuaris",
          "Biostatistician",
          "Market Research Director"
        ],
        "en": [
          "Data Scientist",
          "Quantitative Analyst (Quant)",
          "Actuary",
          "Biostatistician",
          "Market Research Director"
        ]
      }
    }
  },
  {
    "id": "undip-kedokteran",
    "kode_ilustratif": "ILU-UNDIP-004",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNDIP",
    "ptn_nama": "Universitas Diponegoro",
    "ptn_nama_en": "Diponegoro University",
    "ptn_singkatan": "UNDIP",
    "ptn_kota": "Semarang",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1E40AF",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://undip.ac.id",
    "ptn_spmb_url": "https://pmb.undip.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 1920,
      "riwayat_peminat": {
        "2024": 1920,
        "2023": 1810,
        "2022": 1710
      },
      "keketatan_persen": 2.86,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 3780,
      "riwayat_peminat": {
        "2024": 3780,
        "2023": 3590,
        "2022": 3420
      },
      "keketatan_persen": 2.38,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "ulm-farmasi",
    "kode_ilustratif": "ILU-ULM-002",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ULM",
    "ptn_nama": "Universitas Lambung Mangkurat",
    "ptn_nama_en": "Lambung Mangkurat University",
    "ptn_singkatan": "ULM",
    "ptn_kota": "Banjarmasin",
    "ptn_provinsi": "Kalimantan Selatan",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ulm.ac.id",
    "ptn_spmb_url": "https://admisi.ulm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 25,
      "peminat": 840,
      "riwayat_peminat": {
        "2024": 840,
        "2023": 790,
        "2022": 740
      },
      "keketatan_persen": 2.98,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "snbt": {
      "daya_tampung": 40,
      "peminat": 1680,
      "riwayat_peminat": {
        "2024": 1680,
        "2023": 1580,
        "2022": 1490
      },
      "keketatan_persen": 2.38,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "untan-teknik-informatika",
    "kode_ilustratif": "ILU-UNTAN-002",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNTAN",
    "ptn_nama": "Universitas Tanjungpura",
    "ptn_nama_en": "Tanjungpura University",
    "ptn_singkatan": "UNTAN",
    "ptn_kota": "Pontianak",
    "ptn_provinsi": "Kalimantan Barat",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untan.ac.id",
    "ptn_spmb_url": "https://scmb.untan.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 25,
      "peminat": 940,
      "riwayat_peminat": {
        "2024": 940,
        "2023": 880,
        "2022": 830
      },
      "keketatan_persen": 2.66,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.8
    },
    "snbt": {
      "daya_tampung": 45,
      "peminat": 1890,
      "riwayat_peminat": {
        "2024": 1890,
        "2023": 1780,
        "2022": 1690
      },
      "keketatan_persen": 2.38,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unram-kedokteran",
    "kode_ilustratif": "ILU-UNRAM-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNRAM",
    "ptn_nama": "Universitas Mataram",
    "ptn_nama_en": "University of Mataram",
    "ptn_singkatan": "UNRAM",
    "ptn_kota": "Mataram",
    "ptn_provinsi": "Nusa Tenggara Barat",
    "ptn_wilayah": "Bali-Nusa Tenggara",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unram.ac.id",
    "ptn_spmb_url": "https://pmb.unram.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1240,
      "riwayat_peminat": {
        "2024": 1240,
        "2023": 1160,
        "2022": 1090
      },
      "keketatan_persen": 2.82,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.9
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 2520,
      "riwayat_peminat": {
        "2024": 2520,
        "2023": 2370,
        "2022": 2240
      },
      "keketatan_persen": 2.38,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "unnes-manajemen",
    "kode_ilustratif": "ILU-UNNES-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNNES",
    "ptn_nama": "Universitas Negeri Semarang",
    "ptn_nama_en": "Semarang State University",
    "ptn_singkatan": "UNNES",
    "ptn_kota": "Semarang",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unnes.ac.id",
    "ptn_spmb_url": "https://spmb.unnes.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 60,
      "peminat": 2680,
      "riwayat_peminat": {
        "2024": 2680,
        "2023": 2520,
        "2022": 2390
      },
      "keketatan_persen": 2.24,
      "rasio_persaingan": "1 : 45",
      "rasio_angka": 45,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "snbt": {
      "daya_tampung": 100,
      "peminat": 4150,
      "riwayat_peminat": {
        "2024": 4150,
        "2023": 3920,
        "2022": 3720
      },
      "keketatan_persen": 2.41,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "its-sistem-informasi",
    "kode_ilustratif": "ILU-ITS-003",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITS",
    "ptn_nama": "Institut Teknologi Sepuluh Nopember",
    "ptn_nama_en": "Sepuluh Nopember Institute of Technology",
    "ptn_singkatan": "ITS",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.its.ac.id",
    "ptn_spmb_url": "https://admission.its.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 40,
      "peminat": 1380,
      "riwayat_peminat": {
        "2024": 1380,
        "2023": 1310,
        "2022": 1240
      },
      "keketatan_persen": 2.9,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "snbt": {
      "daya_tampung": 65,
      "peminat": 2680,
      "riwayat_peminat": {
        "2024": 2680,
        "2023": 2540,
        "2022": 2420
      },
      "keketatan_persen": 2.43,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "upnvjt-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UPNVJT-002",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPNVJT",
    "ptn_nama": "UPN Veteran Jawa Timur",
    "ptn_nama_en": "UPN Veteran East Java",
    "ptn_singkatan": "UPNVJT",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#166534",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnjatim.ac.id",
    "ptn_spmb_url": "https://simaba.upnjatim.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 1880,
      "riwayat_peminat": {
        "2024": 1880,
        "2023": 1770,
        "2022": 1670
      },
      "keketatan_persen": 2.39,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 3080,
      "riwayat_peminat": {
        "2024": 3080,
        "2023": 2900,
        "2022": 2750
      },
      "keketatan_persen": 2.44,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "ui-kedokteran-gigi",
    "kode_ilustratif": "ILU-UI-009",
    "nama_prodi": "Kedokteran Gigi",
    "nama_prodi_en": "Dentistry",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UI",
    "ptn_nama": "Universitas Indonesia",
    "ptn_nama_en": "University of Indonesia",
    "ptn_singkatan": "UI",
    "ptn_kota": "Depok",
    "ptn_provinsi": "Jawa Barat / DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#FACC15",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.ui.ac.id",
    "ptn_spmb_url": "https://penerimaan.ui.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 20,
      "peminat": 720,
      "riwayat_peminat": {
        "2024": 720,
        "2023": 680,
        "2022": 630
      },
      "keketatan_persen": 2.78,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "snbt": {
      "daya_tampung": 35,
      "peminat": 1420,
      "riwayat_peminat": {
        "2024": 1420,
        "2023": 1350,
        "2022": 1280
      },
      "keketatan_persen": 2.46,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan medis khusus kesehatan gigi, mulut, rahang, dan maksilofasial dengan pelatihan keterampilan klinis komprehensif.",
        "en": "Specialized dental medical education covering oral, maxillofacial, and dental healthcare with comprehensive clinical training."
      },
      "fokus": {
        "id": [
          "Konservasi Gigi & Endodonsia",
          "Ortodonsia & Prostodonsia",
          "Bedah Mulut & Maksilofasial",
          "Periodonsia"
        ],
        "en": [
          "Conservative Dentistry & Endodontics",
          "Orthodontics & Prosthodontics",
          "Oral & Maxillofacial Surgery",
          "Periodontics"
        ]
      },
      "karir": {
        "id": [
          "Dokter Gigi Umum",
          "Spesialis Ortodontis",
          "Spesialis Bedah Mulut",
          "Peneliti Oral Biologi"
        ],
        "en": [
          "General Dentist",
          "Orthodontist Specialist",
          "Oral Surgeon Specialist",
          "Oral Biology Researcher"
        ]
      }
    }
  },
  {
    "id": "unand-kedokteran",
    "kode_ilustratif": "ILU-UNAND-002",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNAND",
    "ptn_nama": "Universitas Andalas",
    "ptn_nama_en": "Andalas University",
    "ptn_singkatan": "UNAND",
    "ptn_kota": "Padang",
    "ptn_provinsi": "Sumatera Barat",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#15803D",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unand.ac.id",
    "ptn_spmb_url": "https://pmb.unand.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 50,
      "peminat": 1780,
      "riwayat_peminat": {
        "2024": 1780,
        "2023": 1680,
        "2022": 1590
      },
      "keketatan_persen": 2.81,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 85,
      "peminat": 3450,
      "riwayat_peminat": {
        "2024": 3450,
        "2023": 3270,
        "2022": 3110
      },
      "keketatan_persen": 2.46,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "unsrat-kedokteran",
    "kode_ilustratif": "ILU-UNSRAT-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNSRAT",
    "ptn_nama": "Universitas Sam Ratulangi",
    "ptn_nama_en": "Sam Ratulangi University",
    "ptn_singkatan": "UNSRAT",
    "ptn_kota": "Manado",
    "ptn_provinsi": "Sulawesi Utara",
    "ptn_wilayah": "Sulawesi",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsrat.ac.id",
    "ptn_spmb_url": "https://pmb.unsrat.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 38,
      "peminat": 1290,
      "riwayat_peminat": {
        "2024": 1290,
        "2023": 1210,
        "2022": 1140
      },
      "keketatan_persen": 2.95,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.6
    },
    "snbt": {
      "daya_tampung": 65,
      "peminat": 2640,
      "riwayat_peminat": {
        "2024": 2640,
        "2023": 2480,
        "2022": 2350
      },
      "keketatan_persen": 2.46,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "unsrat-teknik-informatika",
    "kode_ilustratif": "ILU-UNSRAT-002",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNSRAT",
    "ptn_nama": "Universitas Sam Ratulangi",
    "ptn_nama_en": "Sam Ratulangi University",
    "ptn_singkatan": "UNSRAT",
    "ptn_kota": "Manado",
    "ptn_provinsi": "Sulawesi Utara",
    "ptn_wilayah": "Sulawesi",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsrat.ac.id",
    "ptn_spmb_url": "https://pmb.unsrat.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 26,
      "peminat": 890,
      "riwayat_peminat": {
        "2024": 890,
        "2023": 830,
        "2022": 780
      },
      "keketatan_persen": 2.92,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 7.2
    },
    "snbt": {
      "daya_tampung": 44,
      "peminat": 1780,
      "riwayat_peminat": {
        "2024": 1780,
        "2023": 1670,
        "2022": 1580
      },
      "keketatan_persen": 2.47,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unsoed-manajemen",
    "kode_ilustratif": "ILU-UNSOED-005",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNSOED",
    "ptn_nama": "Universitas Jenderal Soedirman",
    "ptn_nama_en": "Jenderal Soedirman University",
    "ptn_singkatan": "UNSOED",
    "ptn_kota": "Purwokerto",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsoed.ac.id",
    "ptn_spmb_url": "https://spmb.unsoed.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 50,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2020,
        "2022": 1910
      },
      "keketatan_persen": 2.33,
      "rasio_persaingan": "1 : 43",
      "rasio_angka": 43,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "snbt": {
      "daya_tampung": 85,
      "peminat": 3420,
      "riwayat_peminat": {
        "2024": 3420,
        "2023": 3240,
        "2022": 3080
      },
      "keketatan_persen": 2.49,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "ub-kedokteran",
    "kode_ilustratif": "ILU-UB-002",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UB",
    "ptn_nama": "Universitas Brawijaya",
    "ptn_nama_en": "Brawijaya University",
    "ptn_singkatan": "UB",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ub.ac.id",
    "ptn_spmb_url": "https://selma.ub.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 60,
      "peminat": 2080,
      "riwayat_peminat": {
        "2024": 2080,
        "2023": 1960,
        "2022": 1850
      },
      "keketatan_persen": 2.88,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 100,
      "peminat": 3980,
      "riwayat_peminat": {
        "2024": 3980,
        "2023": 3780,
        "2022": 3590
      },
      "keketatan_persen": 2.51,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "upnvyk-manajemen",
    "kode_ilustratif": "ILU-UPNVYK-005",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPNVYK",
    "ptn_nama": "UPN Veteran Yogyakarta",
    "ptn_nama_en": "UPN Veteran Yogyakarta",
    "ptn_singkatan": "UPNVYK",
    "ptn_kota": "Sleman",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#15803D",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnyk.ac.id",
    "ptn_spmb_url": "https://pmb.upnyk.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 60,
      "peminat": 2450,
      "riwayat_peminat": {
        "2024": 2450,
        "2023": 2310,
        "2022": 2190
      },
      "keketatan_persen": 2.45,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 100,
      "peminat": 3980,
      "riwayat_peminat": {
        "2024": 3980,
        "2023": 3750,
        "2022": 3560
      },
      "keketatan_persen": 2.51,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "itb-farmasi",
    "kode_ilustratif": "ILU-ITB-007",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITB",
    "ptn_nama": "Institut Teknologi Bandung",
    "ptn_nama_en": "Bandung Institute of Technology",
    "ptn_singkatan": "ITB",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.itb.ac.id",
    "ptn_spmb_url": "https://admission.itb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1280,
      "riwayat_peminat": {
        "2024": 1280,
        "2023": 1210,
        "2022": 1140
      },
      "keketatan_persen": 2.73,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 2380,
      "riwayat_peminat": {
        "2024": 2380,
        "2023": 2250,
        "2022": 2140
      },
      "keketatan_persen": 2.52,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "untirta-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UNTIRTA-002",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNTIRTA",
    "ptn_nama": "Universitas Sultan Ageng Tirtayasa",
    "ptn_nama_en": "Sultan Ageng Tirtayasa University",
    "ptn_singkatan": "UNTIRTA",
    "ptn_kota": "Serang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#B45309",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untirta.ac.id",
    "ptn_spmb_url": "https://spmb.untirta.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1420,
      "riwayat_peminat": {
        "2024": 1420,
        "2023": 1340,
        "2022": 1260
      },
      "keketatan_persen": 2.46,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 2380,
      "riwayat_peminat": {
        "2024": 2380,
        "2023": 2240,
        "2022": 2120
      },
      "keketatan_persen": 2.52,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "usk-kedokteran",
    "kode_ilustratif": "ILU-USK-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "USK",
    "ptn_nama": "Universitas Syiah Kuala",
    "ptn_nama_en": "Syiah Kuala University",
    "ptn_singkatan": "USK",
    "ptn_kota": "Banda Aceh",
    "ptn_provinsi": "Aceh",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usk.ac.id",
    "ptn_spmb_url": "https://penerimaan.usk.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 1480,
      "riwayat_peminat": {
        "2024": 1480,
        "2023": 1390,
        "2022": 1310
      },
      "keketatan_persen": 3.04,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 2980,
      "riwayat_peminat": {
        "2024": 2980,
        "2023": 2810,
        "2022": 2660
      },
      "keketatan_persen": 2.52,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "unesa-sistem-informasi",
    "kode_ilustratif": "ILU-UNESA-004",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNESA",
    "ptn_nama": "Universitas Negeri Surabaya",
    "ptn_nama_en": "Surabaya State University",
    "ptn_singkatan": "UNESA",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unesa.ac.id",
    "ptn_spmb_url": "https://admisi.unesa.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 980,
      "riwayat_peminat": {
        "2024": 980,
        "2023": 920,
        "2022": 860
      },
      "keketatan_persen": 3.06,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1860,
        "2022": 1760
      },
      "keketatan_persen": 2.53,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "unmul-farmasi",
    "kode_ilustratif": "ILU-UNMUL-002",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNMUL",
    "ptn_nama": "Universitas Mulawarman",
    "ptn_nama_en": "Mulawarman University",
    "ptn_singkatan": "UNMUL",
    "ptn_kota": "Samarinda",
    "ptn_provinsi": "Kalimantan Timur",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unmul.ac.id",
    "ptn_spmb_url": "https://spmb.unmul.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 28,
      "peminat": 890,
      "riwayat_peminat": {
        "2024": 890,
        "2023": 840,
        "2022": 790
      },
      "keketatan_persen": 3.15,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 45,
      "peminat": 1780,
      "riwayat_peminat": {
        "2024": 1780,
        "2023": 1670,
        "2022": 1580
      },
      "keketatan_persen": 2.53,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "upnvjt-sistem-informasi",
    "kode_ilustratif": "ILU-UPNVJT-003",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UPNVJT",
    "ptn_nama": "UPN Veteran Jawa Timur",
    "ptn_nama_en": "UPN Veteran East Java",
    "ptn_singkatan": "UPNVJT",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#166534",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnjatim.ac.id",
    "ptn_spmb_url": "https://simaba.upnjatim.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 980,
      "riwayat_peminat": {
        "2024": 980,
        "2023": 920,
        "2022": 870
      },
      "keketatan_persen": 3.06,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 1950,
      "riwayat_peminat": {
        "2024": 1950,
        "2023": 1830,
        "2022": 1730
      },
      "keketatan_persen": 2.56,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "unsrat-farmasi",
    "kode_ilustratif": "ILU-UNSRAT-003",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNSRAT",
    "ptn_nama": "Universitas Sam Ratulangi",
    "ptn_nama_en": "Sam Ratulangi University",
    "ptn_singkatan": "UNSRAT",
    "ptn_kota": "Manado",
    "ptn_provinsi": "Sulawesi Utara",
    "ptn_wilayah": "Sulawesi",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsrat.ac.id",
    "ptn_spmb_url": "https://pmb.unsrat.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 24,
      "peminat": 780,
      "riwayat_peminat": {
        "2024": 780,
        "2023": 730,
        "2022": 690
      },
      "keketatan_persen": 3.08,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.8
    },
    "snbt": {
      "daya_tampung": 40,
      "peminat": 1560,
      "riwayat_peminat": {
        "2024": 1560,
        "2023": 1470,
        "2022": 1390
      },
      "keketatan_persen": 2.56,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "ub-teknik-informatika",
    "kode_ilustratif": "ILU-UB-003",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UB",
    "ptn_nama": "Universitas Brawijaya",
    "ptn_nama_en": "Brawijaya University",
    "ptn_singkatan": "UB",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ub.ac.id",
    "ptn_spmb_url": "https://selma.ub.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 65,
      "peminat": 2380,
      "riwayat_peminat": {
        "2024": 2380,
        "2023": 2250,
        "2022": 2140
      },
      "keketatan_persen": 2.73,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "snbt": {
      "daya_tampung": 110,
      "peminat": 4280,
      "riwayat_peminat": {
        "2024": 4280,
        "2023": 4060,
        "2022": 3870
      },
      "keketatan_persen": 2.57,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "unp-manajemen",
    "kode_ilustratif": "ILU-UNP-003",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNP",
    "ptn_nama": "Universitas Negeri Padang",
    "ptn_nama_en": "Padang State University",
    "ptn_singkatan": "UNP",
    "ptn_kota": "Padang",
    "ptn_provinsi": "Sumatera Barat",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#E11D48",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unp.ac.id",
    "ptn_spmb_url": "https://spmb.unp.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 60,
      "peminat": 2480,
      "riwayat_peminat": {
        "2024": 2480,
        "2023": 2330,
        "2022": 2210
      },
      "keketatan_persen": 2.42,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "snbt": {
      "daya_tampung": 100,
      "peminat": 3890,
      "riwayat_peminat": {
        "2024": 3890,
        "2023": 3660,
        "2022": 3480
      },
      "keketatan_persen": 2.57,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unand-manajemen",
    "kode_ilustratif": "ILU-UNAND-003",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNAND",
    "ptn_nama": "Universitas Andalas",
    "ptn_nama_en": "Andalas University",
    "ptn_singkatan": "UNAND",
    "ptn_kota": "Padang",
    "ptn_provinsi": "Sumatera Barat",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#15803D",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unand.ac.id",
    "ptn_spmb_url": "https://pmb.unand.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 2280,
      "riwayat_peminat": {
        "2024": 2280,
        "2023": 2160,
        "2022": 2050
      },
      "keketatan_persen": 2.41,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "snbt": {
      "daya_tampung": 95,
      "peminat": 3680,
      "riwayat_peminat": {
        "2024": 3680,
        "2023": 3490,
        "2022": 3320
      },
      "keketatan_persen": 2.58,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unila-farmasi",
    "kode_ilustratif": "ILU-UNILA-003",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNILA",
    "ptn_nama": "Universitas Lampung",
    "ptn_nama_en": "Lampung University",
    "ptn_singkatan": "UNILA",
    "ptn_kota": "Bandar Lampung",
    "ptn_provinsi": "Lampung",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unila.ac.id",
    "ptn_spmb_url": "https://simanila.unila.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 980,
      "riwayat_peminat": {
        "2024": 980,
        "2023": 920,
        "2022": 870
      },
      "keketatan_persen": 3.06,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 1940,
      "riwayat_peminat": {
        "2024": 1940,
        "2023": 1830,
        "2022": 1730
      },
      "keketatan_persen": 2.58,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "unud-kedokteran",
    "kode_ilustratif": "ILU-UNUD-002",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNUD",
    "ptn_nama": "Universitas Udayana",
    "ptn_nama_en": "Udayana University",
    "ptn_singkatan": "UNUD",
    "ptn_kota": "Badung / Denpasar",
    "ptn_provinsi": "Bali",
    "ptn_wilayah": "Bali-Nusa Tenggara",
    "ptn_tipe": "PTN",
    "ptn_warna": "#9333EA",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unud.ac.id",
    "ptn_spmb_url": "https://utbk.unud.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 50,
      "peminat": 1680,
      "riwayat_peminat": {
        "2024": 1680,
        "2023": 1590,
        "2022": 1510
      },
      "keketatan_persen": 2.98,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 85,
      "peminat": 3280,
      "riwayat_peminat": {
        "2024": 3280,
        "2023": 3110,
        "2022": 2960
      },
      "keketatan_persen": 2.59,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "its-arsitektur",
    "kode_ilustratif": "ILU-ITS-004",
    "nama_prodi": "Arsitektur",
    "nama_prodi_en": "Architecture",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITS",
    "ptn_nama": "Institut Teknologi Sepuluh Nopember",
    "ptn_nama_en": "Sepuluh Nopember Institute of Technology",
    "ptn_singkatan": "ITS",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.its.ac.id",
    "ptn_spmb_url": "https://admission.its.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 980,
      "riwayat_peminat": {
        "2024": 980,
        "2023": 920,
        "2022": 870
      },
      "keketatan_persen": 3.06,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 1920,
      "riwayat_peminat": {
        "2024": 1920,
        "2023": 1820,
        "2022": 1730
      },
      "keketatan_persen": 2.6,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perancangan ruang, estetika bangunan, keberlanjutan lingkungan hidup, teknologi material, dan integrasi lanskap perkotaan.",
        "en": "Spatial design, building aesthetics, environmental sustainability, materials technology, and urban landscape integration."
      },
      "fokus": {
        "id": [
          "Studio Perancangan Arsitektur",
          "Teknologi Bangunan & Struktur",
          "Arsitektur Berkelanjutan (Green Building)",
          "Perencanaan Kawasan Perkotaan"
        ],
        "en": [
          "Architectural Design Studio",
          "Building & Structural Tech",
          "Sustainable / Green Building",
          "Urban Planning & Design"
        ]
      },
      "karir": {
        "id": [
          "Arsitek Perancang",
          "Urban Designer",
          "BIM Specialist",
          "Konsultan Bangunan Hijau",
          "Interior Architect"
        ],
        "en": [
          "Design Architect",
          "Urban Designer",
          "BIM Specialist",
          "Green Building Consultant",
          "Interior Architect"
        ]
      }
    }
  },
  {
    "id": "undip-psikologi",
    "kode_ilustratif": "ILU-UNDIP-005",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNDIP",
    "ptn_nama": "Universitas Diponegoro",
    "ptn_nama_en": "Diponegoro University",
    "ptn_singkatan": "UNDIP",
    "ptn_kota": "Semarang",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1E40AF",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://undip.ac.id",
    "ptn_spmb_url": "https://pmb.undip.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 85,
      "peminat": 3680,
      "riwayat_peminat": {
        "2024": 3680,
        "2023": 3490,
        "2022": 3310
      },
      "keketatan_persen": 2.31,
      "rasio_persaingan": "1 : 43",
      "rasio_angka": 43,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "snbt": {
      "daya_tampung": 140,
      "peminat": 5380,
      "riwayat_peminat": {
        "2024": 5380,
        "2023": 5120,
        "2022": 4890
      },
      "keketatan_persen": 2.6,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "unhas-farmasi",
    "kode_ilustratif": "ILU-UNHAS-003",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNHAS",
    "ptn_nama": "Universitas Hasanuddin",
    "ptn_nama_en": "Hasanuddin University",
    "ptn_singkatan": "UNHAS",
    "ptn_kota": "Makassar",
    "ptn_provinsi": "Sulawesi Selatan",
    "ptn_wilayah": "Sulawesi",
    "ptn_tipe": "PTN",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unhas.ac.id",
    "ptn_spmb_url": "https://regpmb.unhas.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 40,
      "peminat": 1480,
      "riwayat_peminat": {
        "2024": 1480,
        "2023": 1390,
        "2022": 1320
      },
      "keketatan_persen": 2.7,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 70,
      "peminat": 2680,
      "riwayat_peminat": {
        "2024": 2680,
        "2023": 2540,
        "2022": 2420
      },
      "keketatan_persen": 2.61,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "unsri-farmasi",
    "kode_ilustratif": "ILU-UNSRI-003",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNSRI",
    "ptn_nama": "Universitas Sriwijaya",
    "ptn_nama_en": "Sriwijaya University",
    "ptn_singkatan": "UNSRI",
    "ptn_kota": "Palembang / Indralaya",
    "ptn_provinsi": "Sumatera Selatan",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#D97706",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsri.ac.id",
    "ptn_spmb_url": "https://usm.unsri.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1210,
      "riwayat_peminat": {
        "2024": 1210,
        "2023": 1140,
        "2022": 1080
      },
      "keketatan_persen": 2.89,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 2280,
      "riwayat_peminat": {
        "2024": 2280,
        "2023": 2150,
        "2022": 2040
      },
      "keketatan_persen": 2.63,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "unila-manajemen",
    "kode_ilustratif": "ILU-UNILA-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNILA",
    "ptn_nama": "Universitas Lampung",
    "ptn_nama_en": "Lampung University",
    "ptn_singkatan": "UNILA",
    "ptn_kota": "Bandar Lampung",
    "ptn_provinsi": "Lampung",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unila.ac.id",
    "ptn_spmb_url": "https://simanila.unila.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 2120,
      "riwayat_peminat": {
        "2024": 2120,
        "2023": 2000,
        "2022": 1890
      },
      "keketatan_persen": 2.59,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 3420,
      "riwayat_peminat": {
        "2024": 3420,
        "2023": 3220,
        "2022": 3060
      },
      "keketatan_persen": 2.63,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unram-farmasi",
    "kode_ilustratif": "ILU-UNRAM-002",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNRAM",
    "ptn_nama": "Universitas Mataram",
    "ptn_nama_en": "University of Mataram",
    "ptn_singkatan": "UNRAM",
    "ptn_kota": "Mataram",
    "ptn_provinsi": "Nusa Tenggara Barat",
    "ptn_wilayah": "Bali-Nusa Tenggara",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unram.ac.id",
    "ptn_spmb_url": "https://pmb.unram.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 24,
      "peminat": 760,
      "riwayat_peminat": {
        "2024": 760,
        "2023": 710,
        "2022": 670
      },
      "keketatan_persen": 3.16,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 7.0
    },
    "snbt": {
      "daya_tampung": 40,
      "peminat": 1520,
      "riwayat_peminat": {
        "2024": 1520,
        "2023": 1430,
        "2022": 1350
      },
      "keketatan_persen": 2.63,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "usk-farmasi",
    "kode_ilustratif": "ILU-USK-002",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "USK",
    "ptn_nama": "Universitas Syiah Kuala",
    "ptn_nama_en": "Syiah Kuala University",
    "ptn_singkatan": "USK",
    "ptn_kota": "Banda Aceh",
    "ptn_provinsi": "Aceh",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usk.ac.id",
    "ptn_spmb_url": "https://penerimaan.usk.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 980,
      "riwayat_peminat": {
        "2024": 980,
        "2023": 920,
        "2022": 870
      },
      "keketatan_persen": 3.06,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 1890,
      "riwayat_peminat": {
        "2024": 1890,
        "2023": 1780,
        "2022": 1690
      },
      "keketatan_persen": 2.65,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "undip-manajemen",
    "kode_ilustratif": "ILU-UNDIP-006",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNDIP",
    "ptn_nama": "Universitas Diponegoro",
    "ptn_nama_en": "Diponegoro University",
    "ptn_singkatan": "UNDIP",
    "ptn_kota": "Semarang",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1E40AF",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://undip.ac.id",
    "ptn_spmb_url": "https://pmb.undip.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 80,
      "peminat": 3120,
      "riwayat_peminat": {
        "2024": 3120,
        "2023": 2960,
        "2022": 2810
      },
      "keketatan_persen": 2.56,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "snbt": {
      "daya_tampung": 130,
      "peminat": 4890,
      "riwayat_peminat": {
        "2024": 4890,
        "2023": 4650,
        "2022": 4440
      },
      "keketatan_persen": 2.66,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unri-manajemen",
    "kode_ilustratif": "ILU-UNRI-003",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNRI",
    "ptn_nama": "Universitas Riau",
    "ptn_nama_en": "Riau University",
    "ptn_singkatan": "UNRI",
    "ptn_kota": "Pekanbaru",
    "ptn_provinsi": "Riau",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0D9488",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unri.ac.id",
    "ptn_spmb_url": "https://um.unri.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 2080,
      "riwayat_peminat": {
        "2024": 2080,
        "2023": 1960,
        "2022": 1850
      },
      "keketatan_persen": 2.64,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 3340,
      "riwayat_peminat": {
        "2024": 3340,
        "2023": 3150,
        "2022": 2990
      },
      "keketatan_persen": 2.69,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "usu-farmasi",
    "kode_ilustratif": "ILU-USU-005",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "USU",
    "ptn_nama": "Universitas Sumatera Utara",
    "ptn_nama_en": "University of North Sumatra",
    "ptn_singkatan": "USU",
    "ptn_kota": "Medan",
    "ptn_provinsi": "Sumatera Utara",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usu.ac.id",
    "ptn_spmb_url": "https://penerimaan.usu.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 40,
      "peminat": 1380,
      "riwayat_peminat": {
        "2024": 1380,
        "2023": 1310,
        "2022": 1240
      },
      "keketatan_persen": 2.9,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "snbt": {
      "daya_tampung": 70,
      "peminat": 2590,
      "riwayat_peminat": {
        "2024": 2590,
        "2023": 2450,
        "2022": 2330
      },
      "keketatan_persen": 2.7,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "unhas-manajemen",
    "kode_ilustratif": "ILU-UNHAS-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNHAS",
    "ptn_nama": "Universitas Hasanuddin",
    "ptn_nama_en": "Hasanuddin University",
    "ptn_singkatan": "UNHAS",
    "ptn_kota": "Makassar",
    "ptn_provinsi": "Sulawesi Selatan",
    "ptn_wilayah": "Sulawesi",
    "ptn_tipe": "PTN",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unhas.ac.id",
    "ptn_spmb_url": "https://regpmb.unhas.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 65,
      "peminat": 2580,
      "riwayat_peminat": {
        "2024": 2580,
        "2023": 2440,
        "2022": 2320
      },
      "keketatan_persen": 2.52,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 110,
      "peminat": 4080,
      "riwayat_peminat": {
        "2024": 4080,
        "2023": 3870,
        "2022": 3690
      },
      "keketatan_persen": 2.7,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unesa-manajemen",
    "kode_ilustratif": "ILU-UNESA-005",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNESA",
    "ptn_nama": "Universitas Negeri Surabaya",
    "ptn_nama_en": "Surabaya State University",
    "ptn_singkatan": "UNESA",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unesa.ac.id",
    "ptn_spmb_url": "https://admisi.unesa.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 65,
      "peminat": 2580,
      "riwayat_peminat": {
        "2024": 2580,
        "2023": 2430,
        "2022": 2300
      },
      "keketatan_persen": 2.52,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 110,
      "peminat": 4050,
      "riwayat_peminat": {
        "2024": 4050,
        "2023": 3820,
        "2022": 3620
      },
      "keketatan_persen": 2.72,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "uny-statistika",
    "kode_ilustratif": "ILU-UNY-005",
    "nama_prodi": "Statistika",
    "nama_prodi_en": "Statistics / Data Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNY",
    "ptn_nama": "Universitas Negeri Yogyakarta",
    "ptn_nama_en": "Yogyakarta State University",
    "ptn_singkatan": "UNY",
    "ptn_kota": "Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uny.ac.id",
    "ptn_spmb_url": "https://pmb.uny.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 20,
      "peminat": 640,
      "riwayat_peminat": {
        "2024": 640,
        "2023": 590,
        "2022": 550
      },
      "keketatan_persen": 3.12,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 8.5
    },
    "snbt": {
      "daya_tampung": 35,
      "peminat": 1280,
      "riwayat_peminat": {
        "2024": 1280,
        "2023": 1190,
        "2022": 1110
      },
      "keketatan_persen": 2.73,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 7.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Metodologi pemodelan probabilistik, komputasi inferensial, riset data kuantitatif, analisis multivariat, dan pemodelan prediktif.",
        "en": "Methodologies for probabilistic modeling, inferential computing, quantitative data research, multivariate analysis, and predictive models."
      },
      "fokus": {
        "id": [
          "Analisis Regresi & Time Series",
          "Komputasi Statistik & R/Python",
          "Statistika Spasial & Bayesian",
          "Big Data Analytics"
        ],
        "en": [
          "Regression & Time Series",
          "Statistical Computing (R/Python)",
          "Spatial & Bayesian Statistics",
          "Big Data Analytics"
        ]
      },
      "karir": {
        "id": [
          "Data Scientist",
          "Quantitative Analyst (Quant)",
          "Aktuaris",
          "Biostatistician",
          "Market Research Director"
        ],
        "en": [
          "Data Scientist",
          "Quantitative Analyst (Quant)",
          "Actuary",
          "Biostatistician",
          "Market Research Director"
        ]
      }
    }
  },
  {
    "id": "ui-ilmu-hukum",
    "kode_ilustratif": "ILU-UI-010",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UI",
    "ptn_nama": "Universitas Indonesia",
    "ptn_nama_en": "University of Indonesia",
    "ptn_singkatan": "UI",
    "ptn_kota": "Depok",
    "ptn_provinsi": "Jawa Barat / DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#FACC15",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.ui.ac.id",
    "ptn_spmb_url": "https://penerimaan.ui.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 90,
      "peminat": 3210,
      "riwayat_peminat": {
        "2024": 3210,
        "2023": 3050,
        "2022": 2890
      },
      "keketatan_persen": 2.8,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.2
    },
    "snbt": {
      "daya_tampung": 150,
      "peminat": 5420,
      "riwayat_peminat": {
        "2024": 5420,
        "2023": 5190,
        "2022": 4980
      },
      "keketatan_persen": 2.77,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 4.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "untirta-manajemen",
    "kode_ilustratif": "ILU-UNTIRTA-003",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNTIRTA",
    "ptn_nama": "Universitas Sultan Ageng Tirtayasa",
    "ptn_nama_en": "Sultan Ageng Tirtayasa University",
    "ptn_singkatan": "UNTIRTA",
    "ptn_kota": "Serang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#B45309",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untirta.ac.id",
    "ptn_spmb_url": "https://spmb.untirta.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1870,
        "2022": 1760
      },
      "keketatan_persen": 2.78,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 3250,
      "riwayat_peminat": {
        "2024": 3250,
        "2023": 3060,
        "2022": 2910
      },
      "keketatan_persen": 2.77,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "itb-teknik-elektro",
    "kode_ilustratif": "ILU-ITB-008",
    "nama_prodi": "Teknik Elektro",
    "nama_prodi_en": "Electrical Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITB",
    "ptn_nama": "Institut Teknologi Bandung",
    "ptn_nama_en": "Bandung Institute of Technology",
    "ptn_singkatan": "ITB",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.itb.ac.id",
    "ptn_spmb_url": "https://admission.itb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 40,
      "peminat": 1320,
      "riwayat_peminat": {
        "2024": 1320,
        "2023": 1250,
        "2022": 1190
      },
      "keketatan_persen": 3.03,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "snbt": {
      "daya_tampung": 68,
      "peminat": 2450,
      "riwayat_peminat": {
        "2024": 2450,
        "2023": 2320,
        "2022": 2210
      },
      "keketatan_persen": 2.78,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Rekayasa sistem kelistrikan, pembangkitan energi, elektronika daya, sistem kontrol terotomasi, telekomunikasi, dan pemrosesan sinyal.",
        "en": "Engineering of electrical systems, power generation, power electronics, automated control systems, telecom, and signal processing."
      },
      "fokus": {
        "id": [
          "Sistem Tenaga Listrik",
          "Elektronika Terintegrasi",
          "Sistem Kontrol & Robotika",
          "Teknologi Telekomunikasi"
        ],
        "en": [
          "Electrical Power Systems",
          "Integrated Electronics",
          "Control & Robotics",
          "Telecommunication Technologies"
        ]
      },
      "karir": {
        "id": [
          "Power Systems Engineer",
          "Control & Automation Specialist",
          "Hardware Design Engineer",
          "Telecommunications Engineer"
        ],
        "en": [
          "Power Systems Engineer",
          "Control & Automation Specialist",
          "Hardware Design Engineer",
          "Telecommunications Engineer"
        ]
      }
    }
  },
  {
    "id": "unud-farmasi",
    "kode_ilustratif": "ILU-UNUD-003",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNUD",
    "ptn_nama": "Universitas Udayana",
    "ptn_nama_en": "Udayana University",
    "ptn_singkatan": "UNUD",
    "ptn_kota": "Badung / Denpasar",
    "ptn_provinsi": "Bali",
    "ptn_wilayah": "Bali-Nusa Tenggara",
    "ptn_tipe": "PTN",
    "ptn_warna": "#9333EA",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unud.ac.id",
    "ptn_spmb_url": "https://utbk.unud.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 1120,
      "riwayat_peminat": {
        "2024": 1120,
        "2023": 1060,
        "2022": 1010
      },
      "keketatan_persen": 3.12,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2040,
        "2022": 1940
      },
      "keketatan_persen": 2.79,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "ugm-ilmu-hukum",
    "kode_ilustratif": "ILU-UGM-009",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UGM",
    "ptn_nama": "Universitas Gadjah Mada",
    "ptn_nama_en": "Gadjah Mada University",
    "ptn_singkatan": "UGM",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ugm.ac.id",
    "ptn_spmb_url": "https://um.ugm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 99,
      "peminat": 3890,
      "riwayat_peminat": {
        "2024": 3890,
        "2023": 3690,
        "2022": 3510
      },
      "keketatan_persen": 2.54,
      "rasio_persaingan": "1 : 39",
      "rasio_angka": 39,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "snbt": {
      "daya_tampung": 165,
      "peminat": 5890,
      "riwayat_peminat": {
        "2024": 5890,
        "2023": 5620,
        "2022": 5380
      },
      "keketatan_persen": 2.8,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 4.8
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "ub-psikologi",
    "kode_ilustratif": "ILU-UB-004",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UB",
    "ptn_nama": "Universitas Brawijaya",
    "ptn_nama_en": "Brawijaya University",
    "ptn_singkatan": "UB",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ub.ac.id",
    "ptn_spmb_url": "https://selma.ub.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 85,
      "peminat": 3380,
      "riwayat_peminat": {
        "2024": 3380,
        "2023": 3210,
        "2022": 3050
      },
      "keketatan_persen": 2.51,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "snbt": {
      "daya_tampung": 140,
      "peminat": 4980,
      "riwayat_peminat": {
        "2024": 4980,
        "2023": 4740,
        "2022": 4520
      },
      "keketatan_persen": 2.81,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "upnvjt-manajemen",
    "kode_ilustratif": "ILU-UPNVJT-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPNVJT",
    "ptn_nama": "UPN Veteran Jawa Timur",
    "ptn_nama_en": "UPN Veteran East Java",
    "ptn_singkatan": "UPNVJT",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#166534",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnjatim.ac.id",
    "ptn_spmb_url": "https://simaba.upnjatim.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 65,
      "peminat": 2450,
      "riwayat_peminat": {
        "2024": 2450,
        "2023": 2310,
        "2022": 2190
      },
      "keketatan_persen": 2.65,
      "rasio_persaingan": "1 : 38",
      "rasio_angka": 38,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 110,
      "peminat": 3920,
      "riwayat_peminat": {
        "2024": 3920,
        "2023": 3690,
        "2022": 3500
      },
      "keketatan_persen": 2.81,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unsri-manajemen",
    "kode_ilustratif": "ILU-UNSRI-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNSRI",
    "ptn_nama": "Universitas Sriwijaya",
    "ptn_nama_en": "Sriwijaya University",
    "ptn_singkatan": "UNSRI",
    "ptn_kota": "Palembang / Indralaya",
    "ptn_provinsi": "Sumatera Selatan",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#D97706",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsri.ac.id",
    "ptn_spmb_url": "https://usm.unsri.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 60,
      "peminat": 2240,
      "riwayat_peminat": {
        "2024": 2240,
        "2023": 2110,
        "2022": 2000
      },
      "keketatan_persen": 2.68,
      "rasio_persaingan": "1 : 37",
      "rasio_angka": 37,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 100,
      "peminat": 3560,
      "riwayat_peminat": {
        "2024": 3560,
        "2023": 3360,
        "2022": 3190
      },
      "keketatan_persen": 2.81,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "usk-manajemen",
    "kode_ilustratif": "ILU-USK-003",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "USK",
    "ptn_nama": "Universitas Syiah Kuala",
    "ptn_nama_en": "Syiah Kuala University",
    "ptn_singkatan": "USK",
    "ptn_kota": "Banda Aceh",
    "ptn_provinsi": "Aceh",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usk.ac.id",
    "ptn_spmb_url": "https://penerimaan.usk.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1860,
        "2022": 1760
      },
      "keketatan_persen": 2.78,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 3180,
      "riwayat_peminat": {
        "2024": 3180,
        "2023": 2990,
        "2022": 2840
      },
      "keketatan_persen": 2.83,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "ui-akuntansi",
    "kode_ilustratif": "ILU-UI-011",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UI",
    "ptn_nama": "Universitas Indonesia",
    "ptn_nama_en": "University of Indonesia",
    "ptn_singkatan": "UI",
    "ptn_kota": "Depok",
    "ptn_provinsi": "Jawa Barat / DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#FACC15",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.ui.ac.id",
    "ptn_spmb_url": "https://penerimaan.ui.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1890,
        "2022": 1780
      },
      "keketatan_persen": 2.78,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 4.8
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 3150,
      "riwayat_peminat": {
        "2024": 3150,
        "2023": 3010,
        "2022": 2890
      },
      "keketatan_persen": 2.86,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 4.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  },
  {
    "id": "unmul-manajemen",
    "kode_ilustratif": "ILU-UNMUL-003",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNMUL",
    "ptn_nama": "Universitas Mulawarman",
    "ptn_nama_en": "Mulawarman University",
    "ptn_singkatan": "UNMUL",
    "ptn_kota": "Samarinda",
    "ptn_provinsi": "Kalimantan Timur",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unmul.ac.id",
    "ptn_spmb_url": "https://spmb.unmul.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 50,
      "peminat": 1820,
      "riwayat_peminat": {
        "2024": 1820,
        "2023": 1710,
        "2022": 1620
      },
      "keketatan_persen": 2.75,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "snbt": {
      "daya_tampung": 85,
      "peminat": 2950,
      "riwayat_peminat": {
        "2024": 2950,
        "2023": 2780,
        "2022": 2640
      },
      "keketatan_persen": 2.88,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "ui-teknik-industri",
    "kode_ilustratif": "ILU-UI-012",
    "nama_prodi": "Teknik Industri",
    "nama_prodi_en": "Industrial Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UI",
    "ptn_nama": "Universitas Indonesia",
    "ptn_nama_en": "University of Indonesia",
    "ptn_singkatan": "UI",
    "ptn_kota": "Depok",
    "ptn_provinsi": "Jawa Barat / DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#FACC15",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.ui.ac.id",
    "ptn_spmb_url": "https://penerimaan.ui.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 29,
      "peminat": 790,
      "riwayat_peminat": {
        "2024": 790,
        "2023": 740,
        "2022": 710
      },
      "keketatan_persen": 3.67,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.8
    },
    "snbt": {
      "daya_tampung": 48,
      "peminat": 1640,
      "riwayat_peminat": {
        "2024": 1640,
        "2023": 1560,
        "2022": 1490
      },
      "keketatan_persen": 2.93,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Optimalisasi sistem terintegrasi yang melibatkan manusia, mesin, material, informasi, dan energi untuk efisiensi produksi maksimal.",
        "en": "Optimization of integrated systems involving people, machinery, materials, information, and energy for peak operational efficiency."
      },
      "fokus": {
        "id": [
          "Manajemen Rantai Pasok (SCM)",
          "Riset Operasi & Optimasi",
          "Ergonomi & Perancangan Kerja",
          "Pengendalian Kualitas (Six Sigma)"
        ],
        "en": [
          "Supply Chain Management",
          "Operations Research",
          "Ergonomics & Work Design",
          "Quality Control (Six Sigma)"
        ]
      },
      "karir": {
        "id": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ],
        "en": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ]
      }
    }
  },
  {
    "id": "unand-farmasi",
    "kode_ilustratif": "ILU-UNAND-004",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNAND",
    "ptn_nama": "Universitas Andalas",
    "ptn_nama_en": "Andalas University",
    "ptn_singkatan": "UNAND",
    "ptn_kota": "Padang",
    "ptn_provinsi": "Sumatera Barat",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#15803D",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unand.ac.id",
    "ptn_spmb_url": "https://pmb.unand.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 40,
      "peminat": 1280,
      "riwayat_peminat": {
        "2024": 1280,
        "2023": 1210,
        "2022": 1150
      },
      "keketatan_persen": 3.12,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "snbt": {
      "daya_tampung": 70,
      "peminat": 2380,
      "riwayat_peminat": {
        "2024": 2380,
        "2023": 2260,
        "2022": 2150
      },
      "keketatan_persen": 2.94,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "unp-akuntansi",
    "kode_ilustratif": "ILU-UNP-004",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNP",
    "ptn_nama": "Universitas Negeri Padang",
    "ptn_nama_en": "Padang State University",
    "ptn_singkatan": "UNP",
    "ptn_kota": "Padang",
    "ptn_provinsi": "Sumatera Barat",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#E11D48",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unp.ac.id",
    "ptn_spmb_url": "https://spmb.unp.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 50,
      "peminat": 1780,
      "riwayat_peminat": {
        "2024": 1780,
        "2023": 1670,
        "2022": 1580
      },
      "keketatan_persen": 2.81,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.6
    },
    "snbt": {
      "daya_tampung": 85,
      "peminat": 2860,
      "riwayat_peminat": {
        "2024": 2860,
        "2023": 2690,
        "2022": 2550
      },
      "keketatan_persen": 2.97,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  },
  {
    "id": "its-statistika",
    "kode_ilustratif": "ILU-ITS-005",
    "nama_prodi": "Statistika",
    "nama_prodi_en": "Statistics / Data Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITS",
    "ptn_nama": "Institut Teknologi Sepuluh Nopember",
    "ptn_nama_en": "Sepuluh Nopember Institute of Technology",
    "ptn_singkatan": "ITS",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.its.ac.id",
    "ptn_spmb_url": "https://admission.its.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 890,
      "riwayat_peminat": {
        "2024": 890,
        "2023": 840,
        "2022": 790
      },
      "keketatan_persen": 3.37,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 1680,
      "riwayat_peminat": {
        "2024": 1680,
        "2023": 1590,
        "2022": 1510
      },
      "keketatan_persen": 2.98,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Metodologi pemodelan probabilistik, komputasi inferensial, riset data kuantitatif, analisis multivariat, dan pemodelan prediktif.",
        "en": "Methodologies for probabilistic modeling, inferential computing, quantitative data research, multivariate analysis, and predictive models."
      },
      "fokus": {
        "id": [
          "Analisis Regresi & Time Series",
          "Komputasi Statistik & R/Python",
          "Statistika Spasial & Bayesian",
          "Big Data Analytics"
        ],
        "en": [
          "Regression & Time Series",
          "Statistical Computing (R/Python)",
          "Spatial & Bayesian Statistics",
          "Big Data Analytics"
        ]
      },
      "karir": {
        "id": [
          "Data Scientist",
          "Quantitative Analyst (Quant)",
          "Aktuaris",
          "Biostatistician",
          "Market Research Director"
        ],
        "en": [
          "Data Scientist",
          "Quantitative Analyst (Quant)",
          "Actuary",
          "Biostatistician",
          "Market Research Director"
        ]
      }
    }
  },
  {
    "id": "its-teknik-industri",
    "kode_ilustratif": "ILU-ITS-006",
    "nama_prodi": "Teknik Industri",
    "nama_prodi_en": "Industrial Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITS",
    "ptn_nama": "Institut Teknologi Sepuluh Nopember",
    "ptn_nama_en": "Sepuluh Nopember Institute of Technology",
    "ptn_singkatan": "ITS",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.its.ac.id",
    "ptn_spmb_url": "https://admission.its.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 1280,
      "riwayat_peminat": {
        "2024": 1280,
        "2023": 1210,
        "2022": 1150
      },
      "keketatan_persen": 3.52,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 2490,
      "riwayat_peminat": {
        "2024": 2490,
        "2023": 2360,
        "2022": 2250
      },
      "keketatan_persen": 3.01,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Optimalisasi sistem terintegrasi yang melibatkan manusia, mesin, material, informasi, dan energi untuk efisiensi produksi maksimal.",
        "en": "Optimization of integrated systems involving people, machinery, materials, information, and energy for peak operational efficiency."
      },
      "fokus": {
        "id": [
          "Manajemen Rantai Pasok (SCM)",
          "Riset Operasi & Optimasi",
          "Ergonomi & Perancangan Kerja",
          "Pengendalian Kualitas (Six Sigma)"
        ],
        "en": [
          "Supply Chain Management",
          "Operations Research",
          "Ergonomics & Work Design",
          "Quality Control (Six Sigma)"
        ]
      },
      "karir": {
        "id": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ],
        "en": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ]
      }
    }
  },
  {
    "id": "unsrat-manajemen",
    "kode_ilustratif": "ILU-UNSRAT-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNSRAT",
    "ptn_nama": "Universitas Sam Ratulangi",
    "ptn_nama_en": "Sam Ratulangi University",
    "ptn_singkatan": "UNSRAT",
    "ptn_kota": "Manado",
    "ptn_provinsi": "Sulawesi Utara",
    "ptn_wilayah": "Sulawesi",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsrat.ac.id",
    "ptn_spmb_url": "https://pmb.unsrat.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 50,
      "peminat": 1750,
      "riwayat_peminat": {
        "2024": 1750,
        "2023": 1640,
        "2022": 1550
      },
      "keketatan_persen": 2.86,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.7
    },
    "snbt": {
      "daya_tampung": 85,
      "peminat": 2820,
      "riwayat_peminat": {
        "2024": 2820,
        "2023": 2650,
        "2022": 2510
      },
      "keketatan_persen": 3.01,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unair-farmasi",
    "kode_ilustratif": "ILU-UNAIR-005",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNAIR",
    "ptn_nama": "Universitas Airlangga",
    "ptn_nama_en": "Airlangga University",
    "ptn_singkatan": "UNAIR",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unair.ac.id",
    "ptn_spmb_url": "https://ppmb.unair.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 1650,
      "riwayat_peminat": {
        "2024": 1650,
        "2023": 1560,
        "2022": 1480
      },
      "keketatan_persen": 3.33,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 2980,
      "riwayat_peminat": {
        "2024": 2980,
        "2023": 2830,
        "2022": 2710
      },
      "keketatan_persen": 3.02,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "um-teknik-industri",
    "kode_ilustratif": "ILU-UM-005",
    "nama_prodi": "Teknik Industri",
    "nama_prodi_en": "Industrial Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UM",
    "ptn_nama": "Universitas Negeri Malang",
    "ptn_nama_en": "State University of Malang",
    "ptn_singkatan": "UM",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://um.ac.id",
    "ptn_spmb_url": "https://seleksi.um.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 24,
      "peminat": 620,
      "riwayat_peminat": {
        "2024": 620,
        "2023": 580,
        "2022": 540
      },
      "keketatan_persen": 3.87,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.9
    },
    "snbt": {
      "daya_tampung": 40,
      "peminat": 1320,
      "riwayat_peminat": {
        "2024": 1320,
        "2023": 1240,
        "2022": 1170
      },
      "keketatan_persen": 3.03,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Optimalisasi sistem terintegrasi yang melibatkan manusia, mesin, material, informasi, dan energi untuk efisiensi produksi maksimal.",
        "en": "Optimization of integrated systems involving people, machinery, materials, information, and energy for peak operational efficiency."
      },
      "fokus": {
        "id": [
          "Manajemen Rantai Pasok (SCM)",
          "Riset Operasi & Optimasi",
          "Ergonomi & Perancangan Kerja",
          "Pengendalian Kualitas (Six Sigma)"
        ],
        "en": [
          "Supply Chain Management",
          "Operations Research",
          "Ergonomics & Work Design",
          "Quality Control (Six Sigma)"
        ]
      },
      "karir": {
        "id": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ],
        "en": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ]
      }
    }
  },
  {
    "id": "ub-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UB-005",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UB",
    "ptn_nama": "Universitas Brawijaya",
    "ptn_nama_en": "Brawijaya University",
    "ptn_singkatan": "UB",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ub.ac.id",
    "ptn_spmb_url": "https://selma.ub.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 80,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890,
        "2023": 2740,
        "2022": 2600
      },
      "keketatan_persen": 2.77,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "snbt": {
      "daya_tampung": 130,
      "peminat": 4280,
      "riwayat_peminat": {
        "2024": 4280,
        "2023": 4070,
        "2022": 3880
      },
      "keketatan_persen": 3.04,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "ulm-manajemen",
    "kode_ilustratif": "ILU-ULM-003",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "ULM",
    "ptn_nama": "Universitas Lambung Mangkurat",
    "ptn_nama_en": "Lambung Mangkurat University",
    "ptn_singkatan": "ULM",
    "ptn_kota": "Banjarmasin",
    "ptn_provinsi": "Kalimantan Selatan",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ulm.ac.id",
    "ptn_spmb_url": "https://admisi.ulm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 52,
      "peminat": 1780,
      "riwayat_peminat": {
        "2024": 1780,
        "2023": 1670,
        "2022": 1580
      },
      "keketatan_persen": 2.92,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.6
    },
    "snbt": {
      "daya_tampung": 88,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890,
        "2023": 2720,
        "2022": 2580
      },
      "keketatan_persen": 3.04,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "ugm-farmasi",
    "kode_ilustratif": "ILU-UGM-010",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UGM",
    "ptn_nama": "Universitas Gadjah Mada",
    "ptn_nama_en": "Gadjah Mada University",
    "ptn_singkatan": "UGM",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ugm.ac.id",
    "ptn_spmb_url": "https://um.ugm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 60,
      "peminat": 1780,
      "riwayat_peminat": {
        "2024": 1780,
        "2023": 1690,
        "2022": 1590
      },
      "keketatan_persen": 3.37,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "snbt": {
      "daya_tampung": 100,
      "peminat": 3280,
      "riwayat_peminat": {
        "2024": 3280,
        "2023": 3120,
        "2022": 2980
      },
      "keketatan_persen": 3.05,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "ugm-teknik-industri",
    "kode_ilustratif": "ILU-UGM-011",
    "nama_prodi": "Teknik Industri",
    "nama_prodi_en": "Industrial Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UGM",
    "ptn_nama": "Universitas Gadjah Mada",
    "ptn_nama_en": "Gadjah Mada University",
    "ptn_singkatan": "UGM",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ugm.ac.id",
    "ptn_spmb_url": "https://um.ugm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 42,
      "peminat": 1190,
      "riwayat_peminat": {
        "2024": 1190,
        "2023": 1120,
        "2022": 1070
      },
      "keketatan_persen": 3.53,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 70,
      "peminat": 2290,
      "riwayat_peminat": {
        "2024": 2290,
        "2023": 2170,
        "2022": 2080
      },
      "keketatan_persen": 3.06,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Optimalisasi sistem terintegrasi yang melibatkan manusia, mesin, material, informasi, dan energi untuk efisiensi produksi maksimal.",
        "en": "Optimization of integrated systems involving people, machinery, materials, information, and energy for peak operational efficiency."
      },
      "fokus": {
        "id": [
          "Manajemen Rantai Pasok (SCM)",
          "Riset Operasi & Optimasi",
          "Ergonomi & Perancangan Kerja",
          "Pengendalian Kualitas (Six Sigma)"
        ],
        "en": [
          "Supply Chain Management",
          "Operations Research",
          "Ergonomics & Work Design",
          "Quality Control (Six Sigma)"
        ]
      },
      "karir": {
        "id": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ],
        "en": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ]
      }
    }
  },
  {
    "id": "upnvjt-akuntansi",
    "kode_ilustratif": "ILU-UPNVJT-005",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPNVJT",
    "ptn_nama": "UPN Veteran Jawa Timur",
    "ptn_nama_en": "UPN Veteran East Java",
    "ptn_singkatan": "UPNVJT",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#166534",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnjatim.ac.id",
    "ptn_spmb_url": "https://simaba.upnjatim.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 50,
      "peminat": 1720,
      "riwayat_peminat": {
        "2024": 1720,
        "2023": 1620,
        "2022": 1530
      },
      "keketatan_persen": 2.91,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 85,
      "peminat": 2780,
      "riwayat_peminat": {
        "2024": 2780,
        "2023": 2620,
        "2022": 2490
      },
      "keketatan_persen": 3.06,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  },
  {
    "id": "itb-teknik-sipil",
    "kode_ilustratif": "ILU-ITB-009",
    "nama_prodi": "Teknik Sipil",
    "nama_prodi_en": "Civil Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITB",
    "ptn_nama": "Institut Teknologi Bandung",
    "ptn_nama_en": "Bandung Institute of Technology",
    "ptn_singkatan": "ITB",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.itb.ac.id",
    "ptn_spmb_url": "https://admission.itb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 42,
      "peminat": 1210,
      "riwayat_peminat": {
        "2024": 1210,
        "2023": 1150,
        "2022": 1090
      },
      "keketatan_persen": 3.47,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.2
    },
    "snbt": {
      "daya_tampung": 70,
      "peminat": 2280,
      "riwayat_peminat": {
        "2024": 2280,
        "2023": 2170,
        "2022": 2060
      },
      "keketatan_persen": 3.07,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perencanaan, perancangan struktur, konstruksi, dan pemeliharaan infrastruktur transportasi, jembatan, gedung, dan rekayasa air.",
        "en": "Planning, structural design, construction, and maintenance of transport infrastructure, bridges, buildings, and water engineering."
      },
      "fokus": {
        "id": [
          "Struktur Beton & Baja",
          "Geoteknik & Mekanika Tanah",
          "Manajemen Proyek Konstruksi",
          "Rekayasa Sumber Daya Air"
        ],
        "en": [
          "Concrete & Steel Structures",
          "Geotechnical & Soil Mechanics",
          "Construction Project Management",
          "Water Resources Engineering"
        ]
      },
      "karir": {
        "id": [
          "Structural Engineer",
          "Project Manager Konstruksi",
          "Geotechnical Specialist",
          "Konsultan Infrastruktur"
        ],
        "en": [
          "Structural Engineer",
          "Construction Project Manager",
          "Geotechnical Specialist",
          "Infrastructure Consultant"
        ]
      }
    }
  },
  {
    "id": "unair-manajemen",
    "kode_ilustratif": "ILU-UNAIR-006",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNAIR",
    "ptn_nama": "Universitas Airlangga",
    "ptn_nama_en": "Airlangga University",
    "ptn_singkatan": "UNAIR",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unair.ac.id",
    "ptn_spmb_url": "https://ppmb.unair.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 75,
      "peminat": 2450,
      "riwayat_peminat": {
        "2024": 2450,
        "2023": 2320,
        "2022": 2210
      },
      "keketatan_persen": 3.06,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "snbt": {
      "daya_tampung": 120,
      "peminat": 3890,
      "riwayat_peminat": {
        "2024": 3890,
        "2023": 3700,
        "2022": 3540
      },
      "keketatan_persen": 3.08,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unmul-teknik-pertambangan",
    "kode_ilustratif": "ILU-UNMUL-004",
    "nama_prodi": "Teknik Pertambangan",
    "nama_prodi_en": "Teknik Pertambangan",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNMUL",
    "ptn_nama": "Universitas Mulawarman",
    "ptn_nama_en": "Mulawarman University",
    "ptn_singkatan": "UNMUL",
    "ptn_kota": "Samarinda",
    "ptn_provinsi": "Kalimantan Timur",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unmul.ac.id",
    "ptn_spmb_url": "https://spmb.unmul.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 780,
      "riwayat_peminat": {
        "2024": 780,
        "2023": 730,
        "2022": 690
      },
      "keketatan_persen": 3.85,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.8
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 1620,
      "riwayat_peminat": {
        "2024": 1620,
        "2023": 1520,
        "2022": 1440
      },
      "keketatan_persen": 3.09,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Teknik Pertambangan di Universitas Mulawarman yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Teknik Pertambangan program at Mulawarman University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "untan-manajemen",
    "kode_ilustratif": "ILU-UNTAN-003",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNTAN",
    "ptn_nama": "Universitas Tanjungpura",
    "ptn_nama_en": "Tanjungpura University",
    "ptn_singkatan": "UNTAN",
    "ptn_kota": "Pontianak",
    "ptn_provinsi": "Kalimantan Barat",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untan.ac.id",
    "ptn_spmb_url": "https://scmb.untan.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 1840,
      "riwayat_peminat": {
        "2024": 1840,
        "2023": 1730,
        "2022": 1630
      },
      "keketatan_persen": 2.99,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "snbt": {
      "daya_tampung": 92,
      "peminat": 2980,
      "riwayat_peminat": {
        "2024": 2980,
        "2023": 2810,
        "2022": 2660
      },
      "keketatan_persen": 3.09,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unair-ilmu-hukum",
    "kode_ilustratif": "ILU-UNAIR-007",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNAIR",
    "ptn_nama": "Universitas Airlangga",
    "ptn_nama_en": "Airlangga University",
    "ptn_singkatan": "UNAIR",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unair.ac.id",
    "ptn_spmb_url": "https://ppmb.unair.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 80,
      "peminat": 2780,
      "riwayat_peminat": {
        "2024": 2780,
        "2023": 2630,
        "2022": 2510
      },
      "keketatan_persen": 2.88,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 130,
      "peminat": 4190,
      "riwayat_peminat": {
        "2024": 4190,
        "2023": 3990,
        "2022": 3820
      },
      "keketatan_persen": 3.1,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "unri-akuntansi",
    "kode_ilustratif": "ILU-UNRI-004",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNRI",
    "ptn_nama": "Universitas Riau",
    "ptn_nama_en": "Riau University",
    "ptn_singkatan": "UNRI",
    "ptn_kota": "Pekanbaru",
    "ptn_provinsi": "Riau",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0D9488",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unri.ac.id",
    "ptn_spmb_url": "https://um.unri.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 48,
      "peminat": 1580,
      "riwayat_peminat": {
        "2024": 1580,
        "2023": 1490,
        "2022": 1410
      },
      "keketatan_persen": 3.04,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "snbt": {
      "daya_tampung": 80,
      "peminat": 2580,
      "riwayat_peminat": {
        "2024": 2580,
        "2023": 2430,
        "2022": 2310
      },
      "keketatan_persen": 3.1,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  },
  {
    "id": "ub-sistem-informasi",
    "kode_ilustratif": "ILU-UB-006",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UB",
    "ptn_nama": "Universitas Brawijaya",
    "ptn_nama_en": "Brawijaya University",
    "ptn_singkatan": "UB",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ub.ac.id",
    "ptn_spmb_url": "https://selma.ub.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 1680,
      "riwayat_peminat": {
        "2024": 1680,
        "2023": 1590,
        "2022": 1510
      },
      "keketatan_persen": 3.27,
      "rasio_persaingan": "1 : 31",
      "rasio_angka": 31,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 90,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890,
        "2023": 2740,
        "2022": 2610
      },
      "keketatan_persen": 3.11,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "unram-manajemen",
    "kode_ilustratif": "ILU-UNRAM-003",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNRAM",
    "ptn_nama": "Universitas Mataram",
    "ptn_nama_en": "University of Mataram",
    "ptn_singkatan": "UNRAM",
    "ptn_kota": "Mataram",
    "ptn_provinsi": "Nusa Tenggara Barat",
    "ptn_wilayah": "Bali-Nusa Tenggara",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unram.ac.id",
    "ptn_spmb_url": "https://pmb.unram.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 1820,
      "riwayat_peminat": {
        "2024": 1820,
        "2023": 1710,
        "2022": 1610
      },
      "keketatan_persen": 3.02,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "snbt": {
      "daya_tampung": 92,
      "peminat": 2920,
      "riwayat_peminat": {
        "2024": 2920,
        "2023": 2750,
        "2022": 2610
      },
      "keketatan_persen": 3.15,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unair-kedokteran-gigi",
    "kode_ilustratif": "ILU-UNAIR-008",
    "nama_prodi": "Kedokteran Gigi",
    "nama_prodi_en": "Dentistry",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNAIR",
    "ptn_nama": "Universitas Airlangga",
    "ptn_nama_en": "Airlangga University",
    "ptn_singkatan": "UNAIR",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unair.ac.id",
    "ptn_spmb_url": "https://ppmb.unair.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 40,
      "peminat": 1120,
      "riwayat_peminat": {
        "2024": 1120,
        "2023": 1060,
        "2022": 1010
      },
      "keketatan_persen": 3.57,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 65,
      "peminat": 2050,
      "riwayat_peminat": {
        "2024": 2050,
        "2023": 1950,
        "2022": 1860
      },
      "keketatan_persen": 3.17,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan medis khusus kesehatan gigi, mulut, rahang, dan maksilofasial dengan pelatihan keterampilan klinis komprehensif.",
        "en": "Specialized dental medical education covering oral, maxillofacial, and dental healthcare with comprehensive clinical training."
      },
      "fokus": {
        "id": [
          "Konservasi Gigi & Endodonsia",
          "Ortodonsia & Prostodonsia",
          "Bedah Mulut & Maksilofasial",
          "Periodonsia"
        ],
        "en": [
          "Conservative Dentistry & Endodontics",
          "Orthodontics & Prosthodontics",
          "Oral & Maxillofacial Surgery",
          "Periodontics"
        ]
      },
      "karir": {
        "id": [
          "Dokter Gigi Umum",
          "Spesialis Ortodontis",
          "Spesialis Bedah Mulut",
          "Peneliti Oral Biologi"
        ],
        "en": [
          "General Dentist",
          "Orthodontist Specialist",
          "Oral Surgeon Specialist",
          "Oral Biology Researcher"
        ]
      }
    }
  },
  {
    "id": "unnes-ilmu-hukum",
    "kode_ilustratif": "ILU-UNNES-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNNES",
    "ptn_nama": "Universitas Negeri Semarang",
    "ptn_nama_en": "Semarang State University",
    "ptn_singkatan": "UNNES",
    "ptn_kota": "Semarang",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unnes.ac.id",
    "ptn_spmb_url": "https://spmb.unnes.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 85,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890,
        "2023": 2720,
        "2022": 2580
      },
      "keketatan_persen": 2.94,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 140,
      "peminat": 4420,
      "riwayat_peminat": {
        "2024": 4420,
        "2023": 4180,
        "2022": 3960
      },
      "keketatan_persen": 3.17,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "unsoed-ilmu-hukum",
    "kode_ilustratif": "ILU-UNSOED-006",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNSOED",
    "ptn_nama": "Universitas Jenderal Soedirman",
    "ptn_nama_en": "Jenderal Soedirman University",
    "ptn_singkatan": "UNSOED",
    "ptn_kota": "Purwokerto",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsoed.ac.id",
    "ptn_spmb_url": "https://spmb.unsoed.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 75,
      "peminat": 2450,
      "riwayat_peminat": {
        "2024": 2450,
        "2023": 2310,
        "2022": 2190
      },
      "keketatan_persen": 3.06,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "snbt": {
      "daya_tampung": 125,
      "peminat": 3890,
      "riwayat_peminat": {
        "2024": 3890,
        "2023": 3680,
        "2022": 3490
      },
      "keketatan_persen": 3.21,
      "rasio_persaingan": "1 : 31",
      "rasio_angka": 31,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "unud-manajemen",
    "kode_ilustratif": "ILU-UNUD-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNUD",
    "ptn_nama": "Universitas Udayana",
    "ptn_nama_en": "Udayana University",
    "ptn_singkatan": "UNUD",
    "ptn_kota": "Badung / Denpasar",
    "ptn_provinsi": "Bali",
    "ptn_wilayah": "Bali-Nusa Tenggara",
    "ptn_tipe": "PTN",
    "ptn_warna": "#9333EA",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unud.ac.id",
    "ptn_spmb_url": "https://utbk.unud.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 70,
      "peminat": 2380,
      "riwayat_peminat": {
        "2024": 2380,
        "2023": 2250,
        "2022": 2140
      },
      "keketatan_persen": 2.94,
      "rasio_persaingan": "1 : 34",
      "rasio_angka": 34,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "snbt": {
      "daya_tampung": 120,
      "peminat": 3680,
      "riwayat_peminat": {
        "2024": 3680,
        "2023": 3490,
        "2022": 3320
      },
      "keketatan_persen": 3.26,
      "rasio_persaingan": "1 : 31",
      "rasio_angka": 31,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "ui-teknik-elektro",
    "kode_ilustratif": "ILU-UI-013",
    "nama_prodi": "Teknik Elektro",
    "nama_prodi_en": "Electrical Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UI",
    "ptn_nama": "Universitas Indonesia",
    "ptn_nama_en": "University of Indonesia",
    "ptn_singkatan": "UI",
    "ptn_kota": "Depok",
    "ptn_provinsi": "Jawa Barat / DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#FACC15",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.ui.ac.id",
    "ptn_spmb_url": "https://penerimaan.ui.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 25,
      "peminat": 630,
      "riwayat_peminat": {
        "2024": 630,
        "2023": 590,
        "2022": 570
      },
      "keketatan_persen": 3.97,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.8
    },
    "snbt": {
      "daya_tampung": 42,
      "peminat": 1280,
      "riwayat_peminat": {
        "2024": 1280,
        "2023": 1210,
        "2022": 1150
      },
      "keketatan_persen": 3.28,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Rekayasa sistem kelistrikan, pembangkitan energi, elektronika daya, sistem kontrol terotomasi, telekomunikasi, dan pemrosesan sinyal.",
        "en": "Engineering of electrical systems, power generation, power electronics, automated control systems, telecom, and signal processing."
      },
      "fokus": {
        "id": [
          "Sistem Tenaga Listrik",
          "Elektronika Terintegrasi",
          "Sistem Kontrol & Robotika",
          "Teknologi Telekomunikasi"
        ],
        "en": [
          "Electrical Power Systems",
          "Integrated Electronics",
          "Control & Robotics",
          "Telecommunication Technologies"
        ]
      },
      "karir": {
        "id": [
          "Power Systems Engineer",
          "Control & Automation Specialist",
          "Hardware Design Engineer",
          "Telecommunications Engineer"
        ],
        "en": [
          "Power Systems Engineer",
          "Control & Automation Specialist",
          "Hardware Design Engineer",
          "Telecommunications Engineer"
        ]
      }
    }
  },
  {
    "id": "ugm-kedokteran-gigi",
    "kode_ilustratif": "ILU-UGM-012",
    "nama_prodi": "Kedokteran Gigi",
    "nama_prodi_en": "Dentistry",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UGM",
    "ptn_nama": "Universitas Gadjah Mada",
    "ptn_nama_en": "Gadjah Mada University",
    "ptn_singkatan": "UGM",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ugm.ac.id",
    "ptn_spmb_url": "https://um.ugm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 40,
      "peminat": 1080,
      "riwayat_peminat": {
        "2024": 1080,
        "2023": 1020,
        "2022": 960
      },
      "keketatan_persen": 3.7,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "snbt": {
      "daya_tampung": 65,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1870,
        "2022": 1780
      },
      "keketatan_persen": 3.28,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan medis khusus kesehatan gigi, mulut, rahang, dan maksilofasial dengan pelatihan keterampilan klinis komprehensif.",
        "en": "Specialized dental medical education covering oral, maxillofacial, and dental healthcare with comprehensive clinical training."
      },
      "fokus": {
        "id": [
          "Konservasi Gigi & Endodonsia",
          "Ortodonsia & Prostodonsia",
          "Bedah Mulut & Maksilofasial",
          "Periodonsia"
        ],
        "en": [
          "Conservative Dentistry & Endodontics",
          "Orthodontics & Prosthodontics",
          "Oral & Maxillofacial Surgery",
          "Periodontics"
        ]
      },
      "karir": {
        "id": [
          "Dokter Gigi Umum",
          "Spesialis Ortodontis",
          "Spesialis Bedah Mulut",
          "Peneliti Oral Biologi"
        ],
        "en": [
          "General Dentist",
          "Orthodontist Specialist",
          "Oral Surgeon Specialist",
          "Oral Biology Researcher"
        ]
      }
    }
  },
  {
    "id": "ipb-statistika",
    "kode_ilustratif": "ILU-IPB-005",
    "nama_prodi": "Statistika",
    "nama_prodi_en": "Statistics / Data Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "IPB",
    "ptn_nama": "IPB University",
    "ptn_nama_en": "IPB University",
    "ptn_singkatan": "IPB",
    "ptn_kota": "Bogor",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ipb.ac.id",
    "ptn_spmb_url": "https://admisi.ipb.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 940,
      "riwayat_peminat": {
        "2024": 940,
        "2023": 890,
        "2022": 840
      },
      "keketatan_persen": 3.72,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 1780,
      "riwayat_peminat": {
        "2024": 1780,
        "2023": 1690,
        "2022": 1610
      },
      "keketatan_persen": 3.37,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Metodologi pemodelan probabilistik, komputasi inferensial, riset data kuantitatif, analisis multivariat, dan pemodelan prediktif.",
        "en": "Methodologies for probabilistic modeling, inferential computing, quantitative data research, multivariate analysis, and predictive models."
      },
      "fokus": {
        "id": [
          "Analisis Regresi & Time Series",
          "Komputasi Statistik & R/Python",
          "Statistika Spasial & Bayesian",
          "Big Data Analytics"
        ],
        "en": [
          "Regression & Time Series",
          "Statistical Computing (R/Python)",
          "Spatial & Bayesian Statistics",
          "Big Data Analytics"
        ]
      },
      "karir": {
        "id": [
          "Data Scientist",
          "Quantitative Analyst (Quant)",
          "Aktuaris",
          "Biostatistician",
          "Market Research Director"
        ],
        "en": [
          "Data Scientist",
          "Quantitative Analyst (Quant)",
          "Actuary",
          "Biostatistician",
          "Market Research Director"
        ]
      }
    }
  },
  {
    "id": "ub-manajemen",
    "kode_ilustratif": "ILU-UB-007",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UB",
    "ptn_nama": "Universitas Brawijaya",
    "ptn_nama_en": "Brawijaya University",
    "ptn_singkatan": "UB",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ub.ac.id",
    "ptn_spmb_url": "https://selma.ub.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 110,
      "peminat": 3580,
      "riwayat_peminat": {
        "2024": 3580,
        "2023": 3390,
        "2022": 3220
      },
      "keketatan_persen": 3.07,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "snbt": {
      "daya_tampung": 180,
      "peminat": 5280,
      "riwayat_peminat": {
        "2024": 5280,
        "2023": 5020,
        "2022": 4790
      },
      "keketatan_persen": 3.41,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "unpad-ilmu-hukum",
    "kode_ilustratif": "ILU-UNPAD-008",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNPAD",
    "ptn_nama": "Universitas Padjadjaran",
    "ptn_nama_en": "Padjadjaran University",
    "ptn_singkatan": "UNPAD",
    "ptn_kota": "Sumedang / Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F97316",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpad.ac.id",
    "ptn_spmb_url": "https://smup.unpad.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 120,
      "peminat": 3890,
      "riwayat_peminat": {
        "2024": 3890,
        "2023": 3690,
        "2022": 3510
      },
      "keketatan_persen": 3.08,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "snbt": {
      "daya_tampung": 200,
      "peminat": 5780,
      "riwayat_peminat": {
        "2024": 5780,
        "2023": 5490,
        "2022": 5230
      },
      "keketatan_persen": 3.46,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "its-teknik-sipil",
    "kode_ilustratif": "ILU-ITS-007",
    "nama_prodi": "Teknik Sipil",
    "nama_prodi_en": "Civil Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITS",
    "ptn_nama": "Institut Teknologi Sepuluh Nopember",
    "ptn_nama_en": "Sepuluh Nopember Institute of Technology",
    "ptn_singkatan": "ITS",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.its.ac.id",
    "ptn_spmb_url": "https://admission.its.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 1080,
      "riwayat_peminat": {
        "2024": 1080,
        "2023": 1020,
        "2022": 970
      },
      "keketatan_persen": 4.17,
      "rasio_persaingan": "1 : 24",
      "rasio_angka": 24,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2040,
        "2022": 1950
      },
      "keketatan_persen": 3.49,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perencanaan, perancangan struktur, konstruksi, dan pemeliharaan infrastruktur transportasi, jembatan, gedung, dan rekayasa air.",
        "en": "Planning, structural design, construction, and maintenance of transport infrastructure, bridges, buildings, and water engineering."
      },
      "fokus": {
        "id": [
          "Struktur Beton & Baja",
          "Geoteknik & Mekanika Tanah",
          "Manajemen Proyek Konstruksi",
          "Rekayasa Sumber Daya Air"
        ],
        "en": [
          "Concrete & Steel Structures",
          "Geotechnical & Soil Mechanics",
          "Construction Project Management",
          "Water Resources Engineering"
        ]
      },
      "karir": {
        "id": [
          "Structural Engineer",
          "Project Manager Konstruksi",
          "Geotechnical Specialist",
          "Konsultan Infrastruktur"
        ],
        "en": [
          "Structural Engineer",
          "Construction Project Manager",
          "Geotechnical Specialist",
          "Infrastructure Consultant"
        ]
      }
    }
  },
  {
    "id": "untirta-teknik-industri",
    "kode_ilustratif": "ILU-UNTIRTA-004",
    "nama_prodi": "Teknik Industri",
    "nama_prodi_en": "Industrial Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNTIRTA",
    "ptn_nama": "Universitas Sultan Ageng Tirtayasa",
    "ptn_nama_en": "Sultan Ageng Tirtayasa University",
    "ptn_singkatan": "UNTIRTA",
    "ptn_kota": "Serang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#B45309",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untirta.ac.id",
    "ptn_spmb_url": "https://spmb.untirta.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 680,
      "riwayat_peminat": {
        "2024": 680,
        "2023": 640,
        "2022": 600
      },
      "keketatan_persen": 4.41,
      "rasio_persaingan": "1 : 23",
      "rasio_angka": 23,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 1420,
      "riwayat_peminat": {
        "2024": 1420,
        "2023": 1340,
        "2022": 1260
      },
      "keketatan_persen": 3.52,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Optimalisasi sistem terintegrasi yang melibatkan manusia, mesin, material, informasi, dan energi untuk efisiensi produksi maksimal.",
        "en": "Optimization of integrated systems involving people, machinery, materials, information, and energy for peak operational efficiency."
      },
      "fokus": {
        "id": [
          "Manajemen Rantai Pasok (SCM)",
          "Riset Operasi & Optimasi",
          "Ergonomi & Perancangan Kerja",
          "Pengendalian Kualitas (Six Sigma)"
        ],
        "en": [
          "Supply Chain Management",
          "Operations Research",
          "Ergonomics & Work Design",
          "Quality Control (Six Sigma)"
        ]
      },
      "karir": {
        "id": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ],
        "en": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ]
      }
    }
  },
  {
    "id": "unp-teknik-elektro",
    "kode_ilustratif": "ILU-UNP-005",
    "nama_prodi": "Teknik Elektro",
    "nama_prodi_en": "Electrical Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNP",
    "ptn_nama": "Universitas Negeri Padang",
    "ptn_nama_en": "Padang State University",
    "ptn_singkatan": "UNP",
    "ptn_kota": "Padang",
    "ptn_provinsi": "Sumatera Barat",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#E11D48",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unp.ac.id",
    "ptn_spmb_url": "https://spmb.unp.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 28,
      "peminat": 580,
      "riwayat_peminat": {
        "2024": 580,
        "2023": 540,
        "2022": 510
      },
      "keketatan_persen": 4.83,
      "rasio_persaingan": "1 : 21",
      "rasio_angka": 21,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 7.4
    },
    "snbt": {
      "daya_tampung": 45,
      "peminat": 1240,
      "riwayat_peminat": {
        "2024": 1240,
        "2023": 1160,
        "2022": 1100
      },
      "keketatan_persen": 3.63,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Rekayasa sistem kelistrikan, pembangkitan energi, elektronika daya, sistem kontrol terotomasi, telekomunikasi, dan pemrosesan sinyal.",
        "en": "Engineering of electrical systems, power generation, power electronics, automated control systems, telecom, and signal processing."
      },
      "fokus": {
        "id": [
          "Sistem Tenaga Listrik",
          "Elektronika Terintegrasi",
          "Sistem Kontrol & Robotika",
          "Teknologi Telekomunikasi"
        ],
        "en": [
          "Electrical Power Systems",
          "Integrated Electronics",
          "Control & Robotics",
          "Telecommunication Technologies"
        ]
      },
      "karir": {
        "id": [
          "Power Systems Engineer",
          "Control & Automation Specialist",
          "Hardware Design Engineer",
          "Telecommunications Engineer"
        ],
        "en": [
          "Power Systems Engineer",
          "Control & Automation Specialist",
          "Hardware Design Engineer",
          "Telecommunications Engineer"
        ]
      }
    }
  },
  {
    "id": "unri-ilmu-hukum",
    "kode_ilustratif": "ILU-UNRI-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNRI",
    "ptn_nama": "Universitas Riau",
    "ptn_nama_en": "Riau University",
    "ptn_singkatan": "UNRI",
    "ptn_kota": "Pekanbaru",
    "ptn_provinsi": "Riau",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0D9488",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unri.ac.id",
    "ptn_spmb_url": "https://um.unri.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 80,
      "peminat": 2340,
      "riwayat_peminat": {
        "2024": 2340,
        "2023": 2200,
        "2022": 2080
      },
      "keketatan_persen": 3.42,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "snbt": {
      "daya_tampung": 135,
      "peminat": 3680,
      "riwayat_peminat": {
        "2024": 3680,
        "2023": 3470,
        "2022": 3290
      },
      "keketatan_persen": 3.67,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "unsri-ilmu-hukum",
    "kode_ilustratif": "ILU-UNSRI-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNSRI",
    "ptn_nama": "Universitas Sriwijaya",
    "ptn_nama_en": "Sriwijaya University",
    "ptn_singkatan": "UNSRI",
    "ptn_kota": "Palembang / Indralaya",
    "ptn_provinsi": "Sumatera Selatan",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#D97706",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsri.ac.id",
    "ptn_spmb_url": "https://usm.unsri.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 90,
      "peminat": 2580,
      "riwayat_peminat": {
        "2024": 2580,
        "2023": 2430,
        "2022": 2300
      },
      "keketatan_persen": 3.49,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 150,
      "peminat": 4020,
      "riwayat_peminat": {
        "2024": 4020,
        "2023": 3790,
        "2022": 3600
      },
      "keketatan_persen": 3.73,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "unhas-ilmu-hukum",
    "kode_ilustratif": "ILU-UNHAS-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNHAS",
    "ptn_nama": "Universitas Hasanuddin",
    "ptn_nama_en": "Hasanuddin University",
    "ptn_singkatan": "UNHAS",
    "ptn_kota": "Makassar",
    "ptn_provinsi": "Sulawesi Selatan",
    "ptn_wilayah": "Sulawesi",
    "ptn_tipe": "PTN",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unhas.ac.id",
    "ptn_spmb_url": "https://regpmb.unhas.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 110,
      "peminat": 3280,
      "riwayat_peminat": {
        "2024": 3280,
        "2023": 3110,
        "2022": 2950
      },
      "keketatan_persen": 3.35,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "snbt": {
      "daya_tampung": 185,
      "peminat": 4890,
      "riwayat_peminat": {
        "2024": 4890,
        "2023": 4640,
        "2022": 4420
      },
      "keketatan_persen": 3.78,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "its-teknik-elektro",
    "kode_ilustratif": "ILU-ITS-008",
    "nama_prodi": "Teknik Elektro",
    "nama_prodi_en": "Electrical Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ITS",
    "ptn_nama": "Institut Teknologi Sepuluh Nopember",
    "ptn_nama_en": "Sepuluh Nopember Institute of Technology",
    "ptn_singkatan": "ITS",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://www.its.ac.id",
    "ptn_spmb_url": "https://admission.its.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 980,
      "riwayat_peminat": {
        "2024": 980,
        "2023": 930,
        "2022": 890
      },
      "keketatan_persen": 4.59,
      "rasio_persaingan": "1 : 22",
      "rasio_angka": 22,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1880,
        "2022": 1790
      },
      "keketatan_persen": 3.79,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Rekayasa sistem kelistrikan, pembangkitan energi, elektronika daya, sistem kontrol terotomasi, telekomunikasi, dan pemrosesan sinyal.",
        "en": "Engineering of electrical systems, power generation, power electronics, automated control systems, telecom, and signal processing."
      },
      "fokus": {
        "id": [
          "Sistem Tenaga Listrik",
          "Elektronika Terintegrasi",
          "Sistem Kontrol & Robotika",
          "Teknologi Telekomunikasi"
        ],
        "en": [
          "Electrical Power Systems",
          "Integrated Electronics",
          "Control & Robotics",
          "Telecommunication Technologies"
        ]
      },
      "karir": {
        "id": [
          "Power Systems Engineer",
          "Control & Automation Specialist",
          "Hardware Design Engineer",
          "Telecommunications Engineer"
        ],
        "en": [
          "Power Systems Engineer",
          "Control & Automation Specialist",
          "Hardware Design Engineer",
          "Telecommunications Engineer"
        ]
      }
    }
  },
  {
    "id": "unila-ilmu-hukum",
    "kode_ilustratif": "ILU-UNILA-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNILA",
    "ptn_nama": "Universitas Lampung",
    "ptn_nama_en": "Lampung University",
    "ptn_singkatan": "UNILA",
    "ptn_kota": "Bandar Lampung",
    "ptn_provinsi": "Lampung",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unila.ac.id",
    "ptn_spmb_url": "https://simanila.unila.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 95,
      "peminat": 2680,
      "riwayat_peminat": {
        "2024": 2680,
        "2023": 2520,
        "2022": 2390
      },
      "keketatan_persen": 3.54,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "snbt": {
      "daya_tampung": 160,
      "peminat": 4180,
      "riwayat_peminat": {
        "2024": 4180,
        "2023": 3940,
        "2022": 3740
      },
      "keketatan_persen": 3.83,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "usu-ilmu-hukum",
    "kode_ilustratif": "ILU-USU-006",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "USU",
    "ptn_nama": "Universitas Sumatera Utara",
    "ptn_nama_en": "University of North Sumatra",
    "ptn_singkatan": "USU",
    "ptn_kota": "Medan",
    "ptn_provinsi": "Sumatera Utara",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usu.ac.id",
    "ptn_spmb_url": "https://penerimaan.usu.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 120,
      "peminat": 3450,
      "riwayat_peminat": {
        "2024": 3450,
        "2023": 3270,
        "2022": 3110
      },
      "keketatan_persen": 3.48,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "snbt": {
      "daya_tampung": 200,
      "peminat": 5120,
      "riwayat_peminat": {
        "2024": 5120,
        "2023": 4860,
        "2022": 4630
      },
      "keketatan_persen": 3.91,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "untan-teknik-sipil",
    "kode_ilustratif": "ILU-UNTAN-004",
    "nama_prodi": "Teknik Sipil",
    "nama_prodi_en": "Civil Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNTAN",
    "ptn_nama": "Universitas Tanjungpura",
    "ptn_nama_en": "Tanjungpura University",
    "ptn_singkatan": "UNTAN",
    "ptn_kota": "Pontianak",
    "ptn_provinsi": "Kalimantan Barat",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untan.ac.id",
    "ptn_spmb_url": "https://scmb.untan.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 580,
      "riwayat_peminat": {
        "2024": 580,
        "2023": 540,
        "2022": 510
      },
      "keketatan_persen": 5.17,
      "rasio_persaingan": "1 : 19",
      "rasio_angka": 19,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 7.4
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 1280,
      "riwayat_peminat": {
        "2024": 1280,
        "2023": 1200,
        "2022": 1140
      },
      "keketatan_persen": 3.91,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perencanaan, perancangan struktur, konstruksi, dan pemeliharaan infrastruktur transportasi, jembatan, gedung, dan rekayasa air.",
        "en": "Planning, structural design, construction, and maintenance of transport infrastructure, bridges, buildings, and water engineering."
      },
      "fokus": {
        "id": [
          "Struktur Beton & Baja",
          "Geoteknik & Mekanika Tanah",
          "Manajemen Proyek Konstruksi",
          "Rekayasa Sumber Daya Air"
        ],
        "en": [
          "Concrete & Steel Structures",
          "Geotechnical & Soil Mechanics",
          "Construction Project Management",
          "Water Resources Engineering"
        ]
      },
      "karir": {
        "id": [
          "Structural Engineer",
          "Project Manager Konstruksi",
          "Geotechnical Specialist",
          "Konsultan Infrastruktur"
        ],
        "en": [
          "Structural Engineer",
          "Construction Project Manager",
          "Geotechnical Specialist",
          "Infrastructure Consultant"
        ]
      }
    }
  },
  {
    "id": "unram-teknik-sipil",
    "kode_ilustratif": "ILU-UNRAM-004",
    "nama_prodi": "Teknik Sipil",
    "nama_prodi_en": "Civil Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNRAM",
    "ptn_nama": "Universitas Mataram",
    "ptn_nama_en": "University of Mataram",
    "ptn_singkatan": "UNRAM",
    "ptn_kota": "Mataram",
    "ptn_provinsi": "Nusa Tenggara Barat",
    "ptn_wilayah": "Bali-Nusa Tenggara",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unram.ac.id",
    "ptn_spmb_url": "https://pmb.unram.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 30,
      "peminat": 590,
      "riwayat_peminat": {
        "2024": 590,
        "2023": 550,
        "2022": 520
      },
      "keketatan_persen": 5.08,
      "rasio_persaingan": "1 : 20",
      "rasio_angka": 20,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 7.3
    },
    "snbt": {
      "daya_tampung": 50,
      "peminat": 1280,
      "riwayat_peminat": {
        "2024": 1280,
        "2023": 1200,
        "2022": 1140
      },
      "keketatan_persen": 3.91,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.7
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perencanaan, perancangan struktur, konstruksi, dan pemeliharaan infrastruktur transportasi, jembatan, gedung, dan rekayasa air.",
        "en": "Planning, structural design, construction, and maintenance of transport infrastructure, bridges, buildings, and water engineering."
      },
      "fokus": {
        "id": [
          "Struktur Beton & Baja",
          "Geoteknik & Mekanika Tanah",
          "Manajemen Proyek Konstruksi",
          "Rekayasa Sumber Daya Air"
        ],
        "en": [
          "Concrete & Steel Structures",
          "Geotechnical & Soil Mechanics",
          "Construction Project Management",
          "Water Resources Engineering"
        ]
      },
      "karir": {
        "id": [
          "Structural Engineer",
          "Project Manager Konstruksi",
          "Geotechnical Specialist",
          "Konsultan Infrastruktur"
        ],
        "en": [
          "Structural Engineer",
          "Construction Project Manager",
          "Geotechnical Specialist",
          "Infrastructure Consultant"
        ]
      }
    }
  },
  {
    "id": "unmul-ilmu-hukum",
    "kode_ilustratif": "ILU-UNMUL-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNMUL",
    "ptn_nama": "Universitas Mulawarman",
    "ptn_nama_en": "Mulawarman University",
    "ptn_singkatan": "UNMUL",
    "ptn_kota": "Samarinda",
    "ptn_provinsi": "Kalimantan Timur",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unmul.ac.id",
    "ptn_spmb_url": "https://spmb.unmul.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 75,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1870,
        "2022": 1760
      },
      "keketatan_persen": 3.79,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "snbt": {
      "daya_tampung": 125,
      "peminat": 3180,
      "riwayat_peminat": {
        "2024": 3180,
        "2023": 2990,
        "2022": 2840
      },
      "keketatan_persen": 3.93,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "ugm-teknik-sipil",
    "kode_ilustratif": "ILU-UGM-013",
    "nama_prodi": "Teknik Sipil",
    "nama_prodi_en": "Civil Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UGM",
    "ptn_nama": "Universitas Gadjah Mada",
    "ptn_nama_en": "Gadjah Mada University",
    "ptn_singkatan": "UGM",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ugm.ac.id",
    "ptn_spmb_url": "https://um.ugm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 50,
      "peminat": 1120,
      "riwayat_peminat": {
        "2024": 1120,
        "2023": 1060,
        "2022": 1010
      },
      "keketatan_persen": 4.46,
      "rasio_persaingan": "1 : 22",
      "rasio_angka": 22,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 85,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2040,
        "2022": 1950
      },
      "keketatan_persen": 3.95,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perencanaan, perancangan struktur, konstruksi, dan pemeliharaan infrastruktur transportasi, jembatan, gedung, dan rekayasa air.",
        "en": "Planning, structural design, construction, and maintenance of transport infrastructure, bridges, buildings, and water engineering."
      },
      "fokus": {
        "id": [
          "Struktur Beton & Baja",
          "Geoteknik & Mekanika Tanah",
          "Manajemen Proyek Konstruksi",
          "Rekayasa Sumber Daya Air"
        ],
        "en": [
          "Concrete & Steel Structures",
          "Geotechnical & Soil Mechanics",
          "Construction Project Management",
          "Water Resources Engineering"
        ]
      },
      "karir": {
        "id": [
          "Structural Engineer",
          "Project Manager Konstruksi",
          "Geotechnical Specialist",
          "Konsultan Infrastruktur"
        ],
        "en": [
          "Structural Engineer",
          "Construction Project Manager",
          "Geotechnical Specialist",
          "Infrastructure Consultant"
        ]
      }
    }
  },
  {
    "id": "uns-teknik-sipil",
    "kode_ilustratif": "ILU-UNS-007",
    "nama_prodi": "Teknik Sipil",
    "nama_prodi_en": "Civil Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNS",
    "ptn_nama": "Universitas Sebelas Maret",
    "ptn_nama_en": "Sebelas Maret University",
    "ptn_singkatan": "UNS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uns.ac.id",
    "ptn_spmb_url": "https://spmb.uns.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 45,
      "peminat": 980,
      "riwayat_peminat": {
        "2024": 980,
        "2023": 930,
        "2022": 880
      },
      "keketatan_persen": 4.59,
      "rasio_persaingan": "1 : 22",
      "rasio_angka": 22,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "snbt": {
      "daya_tampung": 75,
      "peminat": 1890,
      "riwayat_peminat": {
        "2024": 1890,
        "2023": 1790,
        "2022": 1710
      },
      "keketatan_persen": 3.97,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perencanaan, perancangan struktur, konstruksi, dan pemeliharaan infrastruktur transportasi, jembatan, gedung, dan rekayasa air.",
        "en": "Planning, structural design, construction, and maintenance of transport infrastructure, bridges, buildings, and water engineering."
      },
      "fokus": {
        "id": [
          "Struktur Beton & Baja",
          "Geoteknik & Mekanika Tanah",
          "Manajemen Proyek Konstruksi",
          "Rekayasa Sumber Daya Air"
        ],
        "en": [
          "Concrete & Steel Structures",
          "Geotechnical & Soil Mechanics",
          "Construction Project Management",
          "Water Resources Engineering"
        ]
      },
      "karir": {
        "id": [
          "Structural Engineer",
          "Project Manager Konstruksi",
          "Geotechnical Specialist",
          "Konsultan Infrastruktur"
        ],
        "en": [
          "Structural Engineer",
          "Construction Project Manager",
          "Geotechnical Specialist",
          "Infrastructure Consultant"
        ]
      }
    }
  },
  {
    "id": "untirta-ilmu-hukum",
    "kode_ilustratif": "ILU-UNTIRTA-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNTIRTA",
    "ptn_nama": "Universitas Sultan Ageng Tirtayasa",
    "ptn_nama_en": "Sultan Ageng Tirtayasa University",
    "ptn_singkatan": "UNTIRTA",
    "ptn_kota": "Serang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#B45309",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untirta.ac.id",
    "ptn_spmb_url": "https://spmb.untirta.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 75,
      "peminat": 1890,
      "riwayat_peminat": {
        "2024": 1890,
        "2023": 1780,
        "2022": 1680
      },
      "keketatan_persen": 3.97,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 125,
      "peminat": 3120,
      "riwayat_peminat": {
        "2024": 3120,
        "2023": 2940,
        "2022": 2790
      },
      "keketatan_persen": 4.01,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "usk-ilmu-hukum",
    "kode_ilustratif": "ILU-USK-004",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "USK",
    "ptn_nama": "Universitas Syiah Kuala",
    "ptn_nama_en": "Syiah Kuala University",
    "ptn_singkatan": "USK",
    "ptn_kota": "Banda Aceh",
    "ptn_provinsi": "Aceh",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usk.ac.id",
    "ptn_spmb_url": "https://penerimaan.usk.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 85,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2020,
        "2022": 1910
      },
      "keketatan_persen": 3.95,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "snbt": {
      "daya_tampung": 140,
      "peminat": 3420,
      "riwayat_peminat": {
        "2024": 3420,
        "2023": 3220,
        "2022": 3050
      },
      "keketatan_persen": 4.09,
      "rasio_persaingan": "1 : 24",
      "rasio_angka": 24,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "ulm-teknik-sipil",
    "kode_ilustratif": "ILU-ULM-004",
    "nama_prodi": "Teknik Sipil",
    "nama_prodi_en": "Civil Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ULM",
    "ptn_nama": "Universitas Lambung Mangkurat",
    "ptn_nama_en": "Lambung Mangkurat University",
    "ptn_singkatan": "ULM",
    "ptn_kota": "Banjarmasin",
    "ptn_provinsi": "Kalimantan Selatan",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ulm.ac.id",
    "ptn_spmb_url": "https://admisi.ulm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 32,
      "peminat": 620,
      "riwayat_peminat": {
        "2024": 620,
        "2023": 580,
        "2022": 540
      },
      "keketatan_persen": 5.16,
      "rasio_persaingan": "1 : 19",
      "rasio_angka": 19,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 6.9
    },
    "snbt": {
      "daya_tampung": 55,
      "peminat": 1340,
      "riwayat_peminat": {
        "2024": 1340,
        "2023": 1260,
        "2022": 1190
      },
      "keketatan_persen": 4.1,
      "rasio_persaingan": "1 : 24",
      "rasio_angka": 24,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perencanaan, perancangan struktur, konstruksi, dan pemeliharaan infrastruktur transportasi, jembatan, gedung, dan rekayasa air.",
        "en": "Planning, structural design, construction, and maintenance of transport infrastructure, bridges, buildings, and water engineering."
      },
      "fokus": {
        "id": [
          "Struktur Beton & Baja",
          "Geoteknik & Mekanika Tanah",
          "Manajemen Proyek Konstruksi",
          "Rekayasa Sumber Daya Air"
        ],
        "en": [
          "Concrete & Steel Structures",
          "Geotechnical & Soil Mechanics",
          "Construction Project Management",
          "Water Resources Engineering"
        ]
      },
      "karir": {
        "id": [
          "Structural Engineer",
          "Project Manager Konstruksi",
          "Geotechnical Specialist",
          "Konsultan Infrastruktur"
        ],
        "en": [
          "Structural Engineer",
          "Construction Project Manager",
          "Geotechnical Specialist",
          "Infrastructure Consultant"
        ]
      }
    }
  },
  {
    "id": "ulm-ilmu-hukum",
    "kode_ilustratif": "ILU-ULM-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "ULM",
    "ptn_nama": "Universitas Lambung Mangkurat",
    "ptn_nama_en": "Lambung Mangkurat University",
    "ptn_singkatan": "ULM",
    "ptn_kota": "Banjarmasin",
    "ptn_provinsi": "Kalimantan Selatan",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ulm.ac.id",
    "ptn_spmb_url": "https://admisi.ulm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 80,
      "peminat": 2050,
      "riwayat_peminat": {
        "2024": 2050,
        "2023": 1930,
        "2022": 1820
      },
      "keketatan_persen": 3.9,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 135,
      "peminat": 3280,
      "riwayat_peminat": {
        "2024": 3280,
        "2023": 3090,
        "2022": 2930
      },
      "keketatan_persen": 4.12,
      "rasio_persaingan": "1 : 24",
      "rasio_angka": 24,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "unram-ilmu-hukum",
    "kode_ilustratif": "ILU-UNRAM-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNRAM",
    "ptn_nama": "Universitas Mataram",
    "ptn_nama_en": "University of Mataram",
    "ptn_singkatan": "UNRAM",
    "ptn_kota": "Mataram",
    "ptn_provinsi": "Nusa Tenggara Barat",
    "ptn_wilayah": "Bali-Nusa Tenggara",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unram.ac.id",
    "ptn_spmb_url": "https://pmb.unram.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 85,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2020,
        "2022": 1910
      },
      "keketatan_persen": 3.95,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "snbt": {
      "daya_tampung": 140,
      "peminat": 3340,
      "riwayat_peminat": {
        "2024": 3340,
        "2023": 3140,
        "2022": 2980
      },
      "keketatan_persen": 4.19,
      "rasio_persaingan": "1 : 24",
      "rasio_angka": 24,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "usk-teknik-sipil",
    "kode_ilustratif": "ILU-USK-005",
    "nama_prodi": "Teknik Sipil",
    "nama_prodi_en": "Civil Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "USK",
    "ptn_nama": "Universitas Syiah Kuala",
    "ptn_nama_en": "Syiah Kuala University",
    "ptn_singkatan": "USK",
    "ptn_kota": "Banda Aceh",
    "ptn_provinsi": "Aceh",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usk.ac.id",
    "ptn_spmb_url": "https://penerimaan.usk.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 35,
      "peminat": 680,
      "riwayat_peminat": {
        "2024": 680,
        "2023": 640,
        "2022": 600
      },
      "keketatan_persen": 5.15,
      "rasio_persaingan": "1 : 19",
      "rasio_angka": 19,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 6.2
    },
    "snbt": {
      "daya_tampung": 60,
      "peminat": 1420,
      "riwayat_peminat": {
        "2024": 1420,
        "2023": 1340,
        "2022": 1270
      },
      "keketatan_persen": 4.23,
      "rasio_persaingan": "1 : 24",
      "rasio_angka": 24,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perencanaan, perancangan struktur, konstruksi, dan pemeliharaan infrastruktur transportasi, jembatan, gedung, dan rekayasa air.",
        "en": "Planning, structural design, construction, and maintenance of transport infrastructure, bridges, buildings, and water engineering."
      },
      "fokus": {
        "id": [
          "Struktur Beton & Baja",
          "Geoteknik & Mekanika Tanah",
          "Manajemen Proyek Konstruksi",
          "Rekayasa Sumber Daya Air"
        ],
        "en": [
          "Concrete & Steel Structures",
          "Geotechnical & Soil Mechanics",
          "Construction Project Management",
          "Water Resources Engineering"
        ]
      },
      "karir": {
        "id": [
          "Structural Engineer",
          "Project Manager Konstruksi",
          "Geotechnical Specialist",
          "Konsultan Infrastruktur"
        ],
        "en": [
          "Structural Engineer",
          "Construction Project Manager",
          "Geotechnical Specialist",
          "Infrastructure Consultant"
        ]
      }
    }
  },
  {
    "id": "untan-ilmu-hukum",
    "kode_ilustratif": "ILU-UNTAN-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNTAN",
    "ptn_nama": "Universitas Tanjungpura",
    "ptn_nama_en": "Tanjungpura University",
    "ptn_singkatan": "UNTAN",
    "ptn_kota": "Pontianak",
    "ptn_provinsi": "Kalimantan Barat",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untan.ac.id",
    "ptn_spmb_url": "https://scmb.untan.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 85,
      "peminat": 2120,
      "riwayat_peminat": {
        "2024": 2120,
        "2023": 1990,
        "2022": 1890
      },
      "keketatan_persen": 4.01,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 145,
      "peminat": 3380,
      "riwayat_peminat": {
        "2024": 3380,
        "2023": 3180,
        "2022": 3020
      },
      "keketatan_persen": 4.29,
      "rasio_persaingan": "1 : 23",
      "rasio_angka": 23,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "unsrat-ilmu-hukum",
    "kode_ilustratif": "ILU-UNSRAT-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNSRAT",
    "ptn_nama": "Universitas Sam Ratulangi",
    "ptn_nama_en": "Sam Ratulangi University",
    "ptn_singkatan": "UNSRAT",
    "ptn_kota": "Manado",
    "ptn_provinsi": "Sulawesi Utara",
    "ptn_wilayah": "Sulawesi",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsrat.ac.id",
    "ptn_spmb_url": "https://pmb.unsrat.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 80,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1860,
        "2022": 1760
      },
      "keketatan_persen": 4.04,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 135,
      "peminat": 3150,
      "riwayat_peminat": {
        "2024": 3150,
        "2023": 2960,
        "2022": 2810
      },
      "keketatan_persen": 4.29,
      "rasio_persaingan": "1 : 23",
      "rasio_angka": 23,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "undip-ilmu-hukum",
    "kode_ilustratif": "ILU-UNDIP-007",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNDIP",
    "ptn_nama": "Universitas Diponegoro",
    "ptn_nama_en": "Diponegoro University",
    "ptn_singkatan": "UNDIP",
    "ptn_kota": "Semarang",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1E40AF",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://undip.ac.id",
    "ptn_spmb_url": "https://pmb.undip.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 180,
      "peminat": 4580,
      "riwayat_peminat": {
        "2024": 4580,
        "2023": 4350,
        "2022": 4140
      },
      "keketatan_persen": 3.93,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "snbt": {
      "daya_tampung": 300,
      "peminat": 6890,
      "riwayat_peminat": {
        "2024": 6890,
        "2023": 6560,
        "2022": 6280
      },
      "keketatan_persen": 4.35,
      "rasio_persaingan": "1 : 23",
      "rasio_angka": 23,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "uns-ilmu-hukum",
    "kode_ilustratif": "ILU-UNS-008",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNS",
    "ptn_nama": "Universitas Sebelas Maret",
    "ptn_nama_en": "Sebelas Maret University",
    "ptn_singkatan": "UNS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uns.ac.id",
    "ptn_spmb_url": "https://spmb.uns.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 140,
      "peminat": 3450,
      "riwayat_peminat": {
        "2024": 3450,
        "2023": 3270,
        "2022": 3110
      },
      "keketatan_persen": 4.06,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "snbt": {
      "daya_tampung": 230,
      "peminat": 5120,
      "riwayat_peminat": {
        "2024": 5120,
        "2023": 4870,
        "2022": 4640
      },
      "keketatan_persen": 4.49,
      "rasio_persaingan": "1 : 22",
      "rasio_angka": 22,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "ub-ilmu-hukum",
    "kode_ilustratif": "ILU-UB-008",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UB",
    "ptn_nama": "Universitas Brawijaya",
    "ptn_nama_en": "Brawijaya University",
    "ptn_singkatan": "UB",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ub.ac.id",
    "ptn_spmb_url": "https://selma.ub.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 160,
      "peminat": 3980,
      "riwayat_peminat": {
        "2024": 3980,
        "2023": 3770,
        "2022": 3580
      },
      "keketatan_persen": 4.02,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "snbt": {
      "daya_tampung": 270,
      "peminat": 5980,
      "riwayat_peminat": {
        "2024": 5980,
        "2023": 5690,
        "2022": 5430
      },
      "keketatan_persen": 4.52,
      "rasio_persaingan": "1 : 22",
      "rasio_angka": 22,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "unud-ilmu-hukum",
    "kode_ilustratif": "ILU-UNUD-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNUD",
    "ptn_nama": "Universitas Udayana",
    "ptn_nama_en": "Udayana University",
    "ptn_singkatan": "UNUD",
    "ptn_kota": "Badung / Denpasar",
    "ptn_provinsi": "Bali",
    "ptn_wilayah": "Bali-Nusa Tenggara",
    "ptn_tipe": "PTN",
    "ptn_warna": "#9333EA",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unud.ac.id",
    "ptn_spmb_url": "https://utbk.unud.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 110,
      "peminat": 2680,
      "riwayat_peminat": {
        "2024": 2680,
        "2023": 2540,
        "2022": 2410
      },
      "keketatan_persen": 4.1,
      "rasio_persaingan": "1 : 24",
      "rasio_angka": 24,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "snbt": {
      "daya_tampung": 180,
      "peminat": 3980,
      "riwayat_peminat": {
        "2024": 3980,
        "2023": 3780,
        "2022": 3600
      },
      "keketatan_persen": 4.52,
      "rasio_persaingan": "1 : 22",
      "rasio_angka": 22,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "unand-ilmu-hukum",
    "kode_ilustratif": "ILU-UNAND-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNAND",
    "ptn_nama": "Universitas Andalas",
    "ptn_nama_en": "Andalas University",
    "ptn_singkatan": "UNAND",
    "ptn_kota": "Padang",
    "ptn_provinsi": "Sumatera Barat",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#15803D",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unand.ac.id",
    "ptn_spmb_url": "https://pmb.unand.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 130,
      "peminat": 2980,
      "riwayat_peminat": {
        "2024": 2980,
        "2023": 2820,
        "2022": 2680
      },
      "keketatan_persen": 4.36,
      "rasio_persaingan": "1 : 23",
      "rasio_angka": 23,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "snbt": {
      "daya_tampung": 220,
      "peminat": 4450,
      "riwayat_peminat": {
        "2024": 4450,
        "2023": 4230,
        "2022": 4030
      },
      "keketatan_persen": 4.94,
      "rasio_persaingan": "1 : 20",
      "rasio_angka": 20,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "um-sastra-indonesia",
    "kode_ilustratif": "ILU-UM-006",
    "nama_prodi": "Sastra Indonesia",
    "nama_prodi_en": "Sastra Indonesia",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UM",
    "ptn_nama": "Universitas Negeri Malang",
    "ptn_nama_en": "State University of Malang",
    "ptn_singkatan": "UM",
    "ptn_kota": "Malang",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://um.ac.id",
    "ptn_spmb_url": "https://seleksi.um.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 64,
      "peminat": 955,
      "riwayat_peminat": {
        "2024": 955,
        "2023": 846,
        "2022": 801
      },
      "keketatan_persen": 6.7,
      "rasio_persaingan": "1 : 15",
      "rasio_angka": 15,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 12.9
    },
    "snbt": {
      "daya_tampung": 107,
      "peminat": 1575,
      "riwayat_peminat": {
        "2024": 1575,
        "2023": 1396,
        "2022": 1322
      },
      "keketatan_persen": 6.79,
      "rasio_persaingan": "1 : 15",
      "rasio_angka": 15,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 12.8
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Sastra Indonesia di Universitas Negeri Malang yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Sastra Indonesia program at State University of Malang covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "unsrat-ilmu-perpustakaan",
    "kode_ilustratif": "ILU-UNSRAT-006",
    "nama_prodi": "Ilmu Perpustakaan",
    "nama_prodi_en": "Ilmu Perpustakaan",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNSRAT",
    "ptn_nama": "Universitas Sam Ratulangi",
    "ptn_nama_en": "Sam Ratulangi University",
    "ptn_singkatan": "UNSRAT",
    "ptn_kota": "Manado",
    "ptn_provinsi": "Sulawesi Utara",
    "ptn_wilayah": "Sulawesi",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsrat.ac.id",
    "ptn_spmb_url": "https://pmb.unsrat.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 79,
      "peminat": 1179,
      "riwayat_peminat": {
        "2024": 1179,
        "2023": 1045,
        "2022": 989
      },
      "keketatan_persen": 6.7,
      "rasio_persaingan": "1 : 15",
      "rasio_angka": 15,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 12.8
    },
    "snbt": {
      "daya_tampung": 127,
      "peminat": 1869,
      "riwayat_peminat": {
        "2024": 1869,
        "2023": 1657,
        "2022": 1569
      },
      "keketatan_persen": 6.8,
      "rasio_persaingan": "1 : 15",
      "rasio_angka": 15,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 12.8
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Ilmu Perpustakaan di Universitas Sam Ratulangi yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Ilmu Perpustakaan program at Sam Ratulangi University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "unnes-pendidikan-matematika",
    "kode_ilustratif": "ILU-UNNES-006",
    "nama_prodi": "Pendidikan Matematika",
    "nama_prodi_en": "Pendidikan Matematika",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNNES",
    "ptn_nama": "Universitas Negeri Semarang",
    "ptn_nama_en": "Semarang State University",
    "ptn_singkatan": "UNNES",
    "ptn_kota": "Semarang",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unnes.ac.id",
    "ptn_spmb_url": "https://spmb.unnes.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 61,
      "peminat": 885,
      "riwayat_peminat": {
        "2024": 885,
        "2023": 807,
        "2022": 764
      },
      "keketatan_persen": 6.89,
      "rasio_persaingan": "1 : 15",
      "rasio_angka": 15,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 9.7
    },
    "snbt": {
      "daya_tampung": 103,
      "peminat": 1473,
      "riwayat_peminat": {
        "2024": 1473,
        "2023": 1344,
        "2022": 1272
      },
      "keketatan_persen": 6.99,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 9.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Pendidikan Matematika di Universitas Negeri Semarang yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Pendidikan Matematika program at Semarang State University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "unmul-teknologi-pangan",
    "kode_ilustratif": "ILU-UNMUL-006",
    "nama_prodi": "Teknologi Pangan",
    "nama_prodi_en": "Teknologi Pangan",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNMUL",
    "ptn_nama": "Universitas Mulawarman",
    "ptn_nama_en": "Mulawarman University",
    "ptn_singkatan": "UNMUL",
    "ptn_kota": "Samarinda",
    "ptn_provinsi": "Kalimantan Timur",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unmul.ac.id",
    "ptn_spmb_url": "https://spmb.unmul.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 76,
      "peminat": 1102,
      "riwayat_peminat": {
        "2024": 1102,
        "2023": 1005,
        "2022": 952
      },
      "keketatan_persen": 6.9,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 9.7
    },
    "snbt": {
      "daya_tampung": 123,
      "peminat": 1759,
      "riwayat_peminat": {
        "2024": 1759,
        "2023": 1605,
        "2022": 1520
      },
      "keketatan_persen": 6.99,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 9.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Teknologi Pangan di Universitas Mulawarman yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Teknologi Pangan program at Mulawarman University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "uns-ilmu-administrasi-publik",
    "kode_ilustratif": "ILU-UNS-009",
    "nama_prodi": "Ilmu Administrasi Publik",
    "nama_prodi_en": "Public Administration",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNS",
    "ptn_nama": "Universitas Sebelas Maret",
    "ptn_nama_en": "Sebelas Maret University",
    "ptn_singkatan": "UNS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uns.ac.id",
    "ptn_spmb_url": "https://spmb.uns.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 774,
      "riwayat_peminat": {
        "2024": 774,
        "2023": 727,
        "2022": 688
      },
      "keketatan_persen": 7.11,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 6.5
    },
    "snbt": {
      "daya_tampung": 95,
      "peminat": 1319,
      "riwayat_peminat": {
        "2024": 1319,
        "2023": 1239,
        "2022": 1173
      },
      "keketatan_persen": 7.2,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 6.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi perumusan kebijakan publik, reformasi birokrasi, tata kelola pemerintahan yang baik, dan manajemen pelayanan publik.",
        "en": "Study of public policy formulation, bureaucratic reform, good governance, and public service management."
      },
      "fokus": {
        "id": [
          "Analisis Kebijakan Publik",
          "Manajemen Organisasi Sektor Publik",
          "E-Government & Inovasi Layanan",
          "Keuangan Publik"
        ],
        "en": [
          "Public Policy Analysis",
          "Public Sector Management",
          "E-Government & Service Innovation",
          "Public Finance"
        ]
      },
      "karir": {
        "id": [
          "Analis Kebijakan Publik",
          "Aparatur Sipil Negara (ASN)",
          "Konsultan Tata Kelola",
          "Program Officer NGO/LSM"
        ],
        "en": [
          "Public Policy Analyst",
          "Civil Service Officer",
          "Governance Consultant",
          "NGO Program Officer"
        ]
      }
    }
  },
  {
    "id": "uny-pendidikan-bahasa-inggris",
    "kode_ilustratif": "ILU-UNY-006",
    "nama_prodi": "Pendidikan Bahasa Inggris",
    "nama_prodi_en": "Pendidikan Bahasa Inggris",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNY",
    "ptn_nama": "Universitas Negeri Yogyakarta",
    "ptn_nama_en": "Yogyakarta State University",
    "ptn_singkatan": "UNY",
    "ptn_kota": "Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uny.ac.id",
    "ptn_spmb_url": "https://pmb.uny.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 58,
      "peminat": 816,
      "riwayat_peminat": {
        "2024": 816,
        "2023": 767,
        "2022": 726
      },
      "keketatan_persen": 7.11,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 6.4
    },
    "snbt": {
      "daya_tampung": 99,
      "peminat": 1375,
      "riwayat_peminat": {
        "2024": 1375,
        "2023": 1292,
        "2022": 1223
      },
      "keketatan_persen": 7.2,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Pendidikan Bahasa Inggris di Universitas Negeri Yogyakarta yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Pendidikan Bahasa Inggris program at Yogyakarta State University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "untan-ilmu-kelautan",
    "kode_ilustratif": "ILU-UNTAN-006",
    "nama_prodi": "Ilmu Kelautan",
    "nama_prodi_en": "Ilmu Kelautan",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNTAN",
    "ptn_nama": "Universitas Tanjungpura",
    "ptn_nama_en": "Tanjungpura University",
    "ptn_singkatan": "UNTAN",
    "ptn_kota": "Pontianak",
    "ptn_provinsi": "Kalimantan Barat",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untan.ac.id",
    "ptn_spmb_url": "https://scmb.untan.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 73,
      "peminat": 1028,
      "riwayat_peminat": {
        "2024": 1028,
        "2023": 966,
        "2022": 914
      },
      "keketatan_persen": 7.1,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 6.4
    },
    "snbt": {
      "daya_tampung": 119,
      "peminat": 1652,
      "riwayat_peminat": {
        "2024": 1652,
        "2023": 1552,
        "2022": 1470
      },
      "keketatan_persen": 7.2,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Ilmu Kelautan di Universitas Tanjungpura yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Ilmu Kelautan program at Tanjungpura University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "unri-agribisnis",
    "kode_ilustratif": "ILU-UNRI-006",
    "nama_prodi": "Agribisnis",
    "nama_prodi_en": "Agribisnis",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNRI",
    "ptn_nama": "Universitas Riau",
    "ptn_nama_en": "Riau University",
    "ptn_singkatan": "UNRI",
    "ptn_kota": "Pekanbaru",
    "ptn_provinsi": "Riau",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0D9488",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unri.ac.id",
    "ptn_spmb_url": "https://um.unri.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 70,
      "peminat": 955,
      "riwayat_peminat": {
        "2024": 955,
        "2023": 925,
        "2022": 876
      },
      "keketatan_persen": 7.33,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 3.2
    },
    "snbt": {
      "daya_tampung": 115,
      "peminat": 1549,
      "riwayat_peminat": {
        "2024": 1549,
        "2023": 1501,
        "2022": 1421
      },
      "keketatan_persen": 7.42,
      "rasio_persaingan": "1 : 13",
      "rasio_angka": 13,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 3.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Agribisnis di Universitas Riau yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Agribisnis program at Riau University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "unp-pendidikan-fisika",
    "kode_ilustratif": "ILU-UNP-006",
    "nama_prodi": "Pendidikan Fisika",
    "nama_prodi_en": "Pendidikan Fisika",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNP",
    "ptn_nama": "Universitas Negeri Padang",
    "ptn_nama_en": "Padang State University",
    "ptn_singkatan": "UNP",
    "ptn_kota": "Padang",
    "ptn_provinsi": "Sumatera Barat",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#E11D48",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unp.ac.id",
    "ptn_spmb_url": "https://spmb.unp.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 67,
      "peminat": 886,
      "riwayat_peminat": {
        "2024": 886,
        "2023": 886,
        "2022": 839
      },
      "keketatan_persen": 7.56,
      "rasio_persaingan": "1 : 13",
      "rasio_angka": 13,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 0.0
    },
    "snbt": {
      "daya_tampung": 111,
      "peminat": 1449,
      "riwayat_peminat": {
        "2024": 1449,
        "2023": 1448,
        "2022": 1371
      },
      "keketatan_persen": 7.66,
      "rasio_persaingan": "1 : 13",
      "rasio_angka": 13,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 0.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Pendidikan Fisika di Universitas Negeri Padang yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Pendidikan Fisika program at Padang State University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "unram-peternakan",
    "kode_ilustratif": "ILU-UNRAM-006",
    "nama_prodi": "Peternakan",
    "nama_prodi_en": "Peternakan",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNRAM",
    "ptn_nama": "Universitas Mataram",
    "ptn_nama_en": "University of Mataram",
    "ptn_singkatan": "UNRAM",
    "ptn_kota": "Mataram",
    "ptn_provinsi": "Nusa Tenggara Barat",
    "ptn_wilayah": "Bali-Nusa Tenggara",
    "ptn_tipe": "PTN",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unram.ac.id",
    "ptn_spmb_url": "https://pmb.unram.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 82,
      "peminat": 1085,
      "riwayat_peminat": {
        "2024": 1085,
        "2023": 1084,
        "2022": 1027
      },
      "keketatan_persen": 7.56,
      "rasio_persaingan": "1 : 13",
      "rasio_angka": 13,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 0.1
    },
    "snbt": {
      "daya_tampung": 131,
      "peminat": 1710,
      "riwayat_peminat": {
        "2024": 1710,
        "2023": 1709,
        "2022": 1618
      },
      "keketatan_persen": 7.66,
      "rasio_persaingan": "1 : 13",
      "rasio_angka": 13,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 0.1
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Peternakan di Universitas Mataram yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Peternakan program at University of Mataram covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "unand-ilmu-peternakan",
    "kode_ilustratif": "ILU-UNAND-006",
    "nama_prodi": "Ilmu Peternakan",
    "nama_prodi_en": "Ilmu Peternakan",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNAND",
    "ptn_nama": "Universitas Andalas",
    "ptn_nama_en": "Andalas University",
    "ptn_singkatan": "UNAND",
    "ptn_kota": "Padang",
    "ptn_provinsi": "Sumatera Barat",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#15803D",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unand.ac.id",
    "ptn_spmb_url": "https://pmb.unand.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 79,
      "peminat": 606,
      "riwayat_peminat": {
        "2024": 606,
        "2023": 543,
        "2022": 514
      },
      "keketatan_persen": 13.04,
      "rasio_persaingan": "1 : 8",
      "rasio_angka": 8,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 11.6
    },
    "snbt": {
      "daya_tampung": 127,
      "peminat": 954,
      "riwayat_peminat": {
        "2024": 954,
        "2023": 855,
        "2022": 810
      },
      "keketatan_persen": 13.31,
      "rasio_persaingan": "1 : 8",
      "rasio_angka": 8,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 11.6
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Ilmu Peternakan di Universitas Andalas yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Ilmu Peternakan program at Andalas University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "unsri-ilmu-tanah",
    "kode_ilustratif": "ILU-UNSRI-006",
    "nama_prodi": "Ilmu Tanah",
    "nama_prodi_en": "Ilmu Tanah",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNSRI",
    "ptn_nama": "Universitas Sriwijaya",
    "ptn_nama_en": "Sriwijaya University",
    "ptn_singkatan": "UNSRI",
    "ptn_kota": "Palembang / Indralaya",
    "ptn_provinsi": "Sumatera Selatan",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#D97706",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unsri.ac.id",
    "ptn_spmb_url": "https://usm.unsri.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 64,
      "peminat": 491,
      "riwayat_peminat": {
        "2024": 491,
        "2023": 439,
        "2022": 416
      },
      "keketatan_persen": 13.03,
      "rasio_persaingan": "1 : 8",
      "rasio_angka": 8,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 11.8
    },
    "snbt": {
      "daya_tampung": 107,
      "peminat": 803,
      "riwayat_peminat": {
        "2024": 803,
        "2023": 720,
        "2022": 682
      },
      "keketatan_persen": 13.33,
      "rasio_persaingan": "1 : 8",
      "rasio_angka": 8,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 11.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Ilmu Tanah di Universitas Sriwijaya yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Ilmu Tanah program at Sriwijaya University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "unila-pendidikan-biologi",
    "kode_ilustratif": "ILU-UNILA-006",
    "nama_prodi": "Pendidikan Biologi",
    "nama_prodi_en": "Pendidikan Biologi",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNILA",
    "ptn_nama": "Universitas Lampung",
    "ptn_nama_en": "Lampung University",
    "ptn_singkatan": "UNILA",
    "ptn_kota": "Bandar Lampung",
    "ptn_provinsi": "Lampung",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unila.ac.id",
    "ptn_spmb_url": "https://simanila.unila.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 61,
      "peminat": 455,
      "riwayat_peminat": {
        "2024": 455,
        "2023": 419,
        "2022": 397
      },
      "keketatan_persen": 13.41,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 8.6
    },
    "snbt": {
      "daya_tampung": 103,
      "peminat": 752,
      "riwayat_peminat": {
        "2024": 752,
        "2023": 693,
        "2022": 657
      },
      "keketatan_persen": 13.7,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 8.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Pendidikan Biologi di Universitas Lampung yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Pendidikan Biologi program at Lampung University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "usk-pendidikan-sejarah",
    "kode_ilustratif": "ILU-USK-006",
    "nama_prodi": "Pendidikan Sejarah",
    "nama_prodi_en": "Pendidikan Sejarah",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "USK",
    "ptn_nama": "Universitas Syiah Kuala",
    "ptn_nama_en": "Syiah Kuala University",
    "ptn_singkatan": "USK",
    "ptn_kota": "Banda Aceh",
    "ptn_provinsi": "Aceh",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#F59E0B",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usk.ac.id",
    "ptn_spmb_url": "https://penerimaan.usk.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 76,
      "peminat": 566,
      "riwayat_peminat": {
        "2024": 566,
        "2023": 522,
        "2022": 495
      },
      "keketatan_persen": 13.43,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 8.4
    },
    "snbt": {
      "daya_tampung": 123,
      "peminat": 898,
      "riwayat_peminat": {
        "2024": 898,
        "2023": 828,
        "2022": 784
      },
      "keketatan_persen": 13.7,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 8.5
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Pendidikan Sejarah di Universitas Syiah Kuala yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Pendidikan Sejarah program at Syiah Kuala University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "upnvjt-administrasi-bisnis",
    "kode_ilustratif": "ILU-UPNVJT-006",
    "nama_prodi": "Administrasi Bisnis",
    "nama_prodi_en": "Administrasi Bisnis",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPNVJT",
    "ptn_nama": "UPN Veteran Jawa Timur",
    "ptn_nama_en": "UPN Veteran East Java",
    "ptn_singkatan": "UPNVJT",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#166534",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://upnjatim.ac.id",
    "ptn_spmb_url": "https://simaba.upnjatim.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 58,
      "peminat": 420,
      "riwayat_peminat": {
        "2024": 420,
        "2023": 399,
        "2022": 378
      },
      "keketatan_persen": 13.81,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 5.3
    },
    "snbt": {
      "daya_tampung": 99,
      "peminat": 702,
      "riwayat_peminat": {
        "2024": 702,
        "2023": 666,
        "2022": 631
      },
      "keketatan_persen": 14.1,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Administrasi Bisnis di UPN Veteran Jawa Timur yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Administrasi Bisnis program at UPN Veteran East Java covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "unud-agroekoteknologi",
    "kode_ilustratif": "ILU-UNUD-006",
    "nama_prodi": "Agroekoteknologi",
    "nama_prodi_en": "Agroekoteknologi",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNUD",
    "ptn_nama": "Universitas Udayana",
    "ptn_nama_en": "Udayana University",
    "ptn_singkatan": "UNUD",
    "ptn_kota": "Badung / Denpasar",
    "ptn_provinsi": "Bali",
    "ptn_wilayah": "Bali-Nusa Tenggara",
    "ptn_tipe": "PTN",
    "ptn_warna": "#9333EA",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unud.ac.id",
    "ptn_spmb_url": "https://utbk.unud.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 73,
      "peminat": 528,
      "riwayat_peminat": {
        "2024": 528,
        "2023": 501,
        "2022": 475
      },
      "keketatan_persen": 13.83,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 5.4
    },
    "snbt": {
      "daya_tampung": 119,
      "peminat": 843,
      "riwayat_peminat": {
        "2024": 843,
        "2023": 800,
        "2022": 758
      },
      "keketatan_persen": 14.12,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Agroekoteknologi di Universitas Udayana yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Agroekoteknologi program at Udayana University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "unhas-sastra-inggris",
    "kode_ilustratif": "ILU-UNHAS-006",
    "nama_prodi": "Sastra Inggris",
    "nama_prodi_en": "Sastra Inggris",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNHAS",
    "ptn_nama": "Universitas Hasanuddin",
    "ptn_nama_en": "Hasanuddin University",
    "ptn_singkatan": "UNHAS",
    "ptn_kota": "Makassar",
    "ptn_provinsi": "Sulawesi Selatan",
    "ptn_wilayah": "Sulawesi",
    "ptn_tipe": "PTN",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unhas.ac.id",
    "ptn_spmb_url": "https://regpmb.unhas.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 70,
      "peminat": 492,
      "riwayat_peminat": {
        "2024": 492,
        "2023": 481,
        "2022": 456
      },
      "keketatan_persen": 14.23,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 2.3
    },
    "snbt": {
      "daya_tampung": 115,
      "peminat": 791,
      "riwayat_peminat": {
        "2024": 791,
        "2023": 774,
        "2022": 733
      },
      "keketatan_persen": 14.54,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 2.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Sastra Inggris di Universitas Hasanuddin yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Sastra Inggris program at Hasanuddin University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "untirta-pendidikan-geografi",
    "kode_ilustratif": "ILU-UNTIRTA-006",
    "nama_prodi": "Pendidikan Geografi",
    "nama_prodi_en": "Pendidikan Geografi",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNTIRTA",
    "ptn_nama": "Universitas Sultan Ageng Tirtayasa",
    "ptn_nama_en": "Sultan Ageng Tirtayasa University",
    "ptn_singkatan": "UNTIRTA",
    "ptn_kota": "Serang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTN",
    "ptn_warna": "#B45309",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untirta.ac.id",
    "ptn_spmb_url": "https://spmb.untirta.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 55,
      "peminat": 386,
      "riwayat_peminat": {
        "2024": 386,
        "2023": 378,
        "2022": 358
      },
      "keketatan_persen": 14.25,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 2.1
    },
    "snbt": {
      "daya_tampung": 95,
      "peminat": 653,
      "riwayat_peminat": {
        "2024": 653,
        "2023": 639,
        "2022": 605
      },
      "keketatan_persen": 14.55,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 2.2
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Pendidikan Geografi di Universitas Sultan Ageng Tirtayasa yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Pendidikan Geografi program at Sultan Ageng Tirtayasa University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "ulm-pendidikan-kimia",
    "kode_ilustratif": "ILU-ULM-006",
    "nama_prodi": "Pendidikan Kimia",
    "nama_prodi_en": "Pendidikan Kimia",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ULM",
    "ptn_nama": "Universitas Lambung Mangkurat",
    "ptn_nama_en": "Lambung Mangkurat University",
    "ptn_singkatan": "ULM",
    "ptn_kota": "Banjarmasin",
    "ptn_provinsi": "Kalimantan Selatan",
    "ptn_wilayah": "Kalimantan",
    "ptn_tipe": "PTN",
    "ptn_warna": "#EAB308",
    "ptn_klaster": "PTN-BLU",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ulm.ac.id",
    "ptn_spmb_url": "https://admisi.ulm.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 67,
      "peminat": 456,
      "riwayat_peminat": {
        "2024": 456,
        "2023": 460,
        "2022": 436
      },
      "keketatan_persen": 14.69,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": -0.9
    },
    "snbt": {
      "daya_tampung": 111,
      "peminat": 740,
      "riwayat_peminat": {
        "2024": 740,
        "2023": 747,
        "2022": 708
      },
      "keketatan_persen": 15.0,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": -0.9
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Pendidikan Kimia di Universitas Lambung Mangkurat yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Pendidikan Kimia program at Lambung Mangkurat University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "usu-pendidikan-bahasa-indonesia",
    "kode_ilustratif": "ILU-USU-007",
    "nama_prodi": "Pendidikan Bahasa Indonesia",
    "nama_prodi_en": "Pendidikan Bahasa Indonesia",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "USU",
    "ptn_nama": "Universitas Sumatera Utara",
    "ptn_nama_en": "University of North Sumatra",
    "ptn_singkatan": "USU",
    "ptn_kota": "Medan",
    "ptn_provinsi": "Sumatera Utara",
    "ptn_wilayah": "Sumatera",
    "ptn_tipe": "PTN",
    "ptn_warna": "#16A34A",
    "ptn_klaster": "PTN-BH",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usu.ac.id",
    "ptn_spmb_url": "https://penerimaan.usu.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "snbp": {
      "daya_tampung": 82,
      "peminat": 558,
      "riwayat_peminat": {
        "2024": 558,
        "2023": 564,
        "2022": 534
      },
      "keketatan_persen": 14.7,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": -1.1
    },
    "snbt": {
      "daya_tampung": 131,
      "peminat": 873,
      "riwayat_peminat": {
        "2024": 873,
        "2023": 882,
        "2022": 836
      },
      "keketatan_persen": 15.01,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": -1.0
    },
    "jalur": [
      "snbp",
      "snbt"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Pendidikan Bahasa Indonesia di Universitas Sumatera Utara yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Pendidikan Bahasa Indonesia program at University of North Sumatra covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "uii-kedokteran",
    "kode_ilustratif": "ILU-UII-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UII",
    "ptn_nama": "Universitas Islam Indonesia",
    "ptn_nama_en": "Universitas Islam Indonesia",
    "ptn_singkatan": "UII",
    "ptn_kota": "Sleman",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uii.ac.id",
    "ptn_spmb_url": "https://pmb.uii.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 80,
      "peminat": 3890,
      "riwayat_peminat": {
        "2024": 3890,
        "2023": 3670,
        "2022": 3470
      },
      "keketatan_persen": 2.06,
      "rasio_persaingan": "1 : 49",
      "rasio_angka": 49,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "ums-kedokteran",
    "kode_ilustratif": "ILU-UMS-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UMS",
    "ptn_nama": "Universitas Muhammadiyah Surakarta",
    "ptn_nama_en": "Muhammadiyah University of Surakarta",
    "ptn_singkatan": "UMS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ums.ac.id",
    "ptn_spmb_url": "https://pmb.ums.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 80,
      "peminat": 3780,
      "riwayat_peminat": {
        "2024": 3780,
        "2023": 3570,
        "2022": 3390
      },
      "keketatan_persen": 2.12,
      "rasio_persaingan": "1 : 47",
      "rasio_angka": 47,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "umy-kedokteran",
    "kode_ilustratif": "ILU-UMY-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UMY",
    "ptn_nama": "Universitas Muhammadiyah Yogyakarta",
    "ptn_nama_en": "Muhammadiyah University of Yogyakarta",
    "ptn_singkatan": "UMY",
    "ptn_kota": "Bantul",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#CA8A04",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://umy.ac.id",
    "ptn_spmb_url": "https://admisi.umy.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 80,
      "peminat": 3650,
      "riwayat_peminat": {
        "2024": 3650,
        "2023": 3450,
        "2022": 3270
      },
      "keketatan_persen": 2.19,
      "rasio_persaingan": "1 : 46",
      "rasio_angka": 46,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "atmajaya-kedokteran",
    "kode_ilustratif": "ILU-ATMAJAYA-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ATMAJAYA",
    "ptn_nama": "Unika Atma Jaya",
    "ptn_nama_en": "Atma Jaya Catholic University of Indonesia",
    "ptn_singkatan": "ATMAJAYA",
    "ptn_kota": "Jakarta Selatan",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1E3A8A",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://atmajaya.ac.id",
    "ptn_spmb_url": "https://pmb.atmajaya.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 80,
      "peminat": 3450,
      "riwayat_peminat": {
        "2024": 3450,
        "2023": 3260,
        "2022": 3090
      },
      "keketatan_persen": 2.32,
      "rasio_persaingan": "1 : 43",
      "rasio_angka": 43,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "trisakti-kedokteran",
    "kode_ilustratif": "ILU-TRISAKTI-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "TRISAKTI",
    "ptn_nama": "Universitas Trisakti",
    "ptn_nama_en": "Trisakti University",
    "ptn_singkatan": "TRISAKTI",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://trisakti.ac.id",
    "ptn_spmb_url": "https://spmb.trisakti.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 90,
      "peminat": 3780,
      "riwayat_peminat": {
        "2024": 3780,
        "2023": 3570,
        "2022": 3390
      },
      "keketatan_persen": 2.38,
      "rasio_persaingan": "1 : 42",
      "rasio_angka": 42,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "uph-kedokteran",
    "kode_ilustratif": "ILU-UPH-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UPH",
    "ptn_nama": "Universitas Pelita Harapan",
    "ptn_nama_en": "Pelita Harapan University",
    "ptn_singkatan": "UPH",
    "ptn_kota": "Tangerang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uph.edu",
    "ptn_spmb_url": "https://admission.uph.edu",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 90,
      "peminat": 3680,
      "riwayat_peminat": {
        "2024": 3680,
        "2023": 3480,
        "2022": 3300
      },
      "keketatan_persen": 2.45,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "untar-kedokteran",
    "kode_ilustratif": "ILU-UNTAR-001",
    "nama_prodi": "Kedokteran",
    "nama_prodi_en": "Medicine",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNTAR",
    "ptn_nama": "Universitas Tarumanagara",
    "ptn_nama_en": "Tarumanagara University",
    "ptn_singkatan": "UNTAR",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#B91C1C",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untar.ac.id",
    "ptn_spmb_url": "https://admisi.untar.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 90,
      "peminat": 3680,
      "riwayat_peminat": {
        "2024": 3680,
        "2023": 3480,
        "2022": 3300
      },
      "keketatan_persen": 2.45,
      "rasio_persaingan": "1 : 41",
      "rasio_angka": 41,
      "kategori": "Sangat Ketat",
      "kategori_en": "Very Competitive",
      "badge_class": "badge-sangat-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan dokter komprehensif yang membekali mahasiswa dengan ilmu biomedis, keterampilan klinis, diagnosis penyakit, dan etika medis profesional.",
        "en": "Comprehensive medical education equipping students with biomedical sciences, clinical skills, disease diagnosis, and professional medical ethics."
      },
      "fokus": {
        "id": [
          "Anatomi & Fisiologi Manusia",
          "Patologi & Farmakologi Klinis",
          "Rotasi Kepaniteraan Klinik (Koas)",
          "Pelayanan Kesehatan Primer"
        ],
        "en": [
          "Human Anatomy & Physiology",
          "Pathology & Clinical Pharmacology",
          "Clinical Clerkship Rotations",
          "Primary Healthcare Services"
        ]
      },
      "karir": {
        "id": [
          "Dokter Umum",
          "Dokter Spesialis",
          "Peneliti Biomedis",
          "Konsultan Kesehatan",
          "Direktur Rumah Sakit"
        ],
        "en": [
          "General Practitioner",
          "Medical Specialist",
          "Biomedical Researcher",
          "Healthcare Consultant",
          "Hospital Director"
        ]
      }
    }
  },
  {
    "id": "umy-kedokteran-gigi",
    "kode_ilustratif": "ILU-UMY-002",
    "nama_prodi": "Kedokteran Gigi",
    "nama_prodi_en": "Dentistry",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UMY",
    "ptn_nama": "Universitas Muhammadiyah Yogyakarta",
    "ptn_nama_en": "Muhammadiyah University of Yogyakarta",
    "ptn_singkatan": "UMY",
    "ptn_kota": "Bantul",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#CA8A04",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://umy.ac.id",
    "ptn_spmb_url": "https://admisi.umy.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 50,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1870,
        "2022": 1770
      },
      "keketatan_persen": 2.53,
      "rasio_persaingan": "1 : 40",
      "rasio_angka": 40,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan medis khusus kesehatan gigi, mulut, rahang, dan maksilofasial dengan pelatihan keterampilan klinis komprehensif.",
        "en": "Specialized dental medical education covering oral, maxillofacial, and dental healthcare with comprehensive clinical training."
      },
      "fokus": {
        "id": [
          "Konservasi Gigi & Endodonsia",
          "Ortodonsia & Prostodonsia",
          "Bedah Mulut & Maksilofasial",
          "Periodonsia"
        ],
        "en": [
          "Conservative Dentistry & Endodontics",
          "Orthodontics & Prosthodontics",
          "Oral & Maxillofacial Surgery",
          "Periodontics"
        ]
      },
      "karir": {
        "id": [
          "Dokter Gigi Umum",
          "Spesialis Ortodontis",
          "Spesialis Bedah Mulut",
          "Peneliti Oral Biologi"
        ],
        "en": [
          "General Dentist",
          "Orthodontist Specialist",
          "Oral Surgeon Specialist",
          "Oral Biology Researcher"
        ]
      }
    }
  },
  {
    "id": "unpar-arsitektur",
    "kode_ilustratif": "ILU-UNPAR-001",
    "nama_prodi": "Arsitektur",
    "nama_prodi_en": "Architecture",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNPAR",
    "ptn_nama": "Universitas Katolik Parahyangan",
    "ptn_nama_en": "Parahyangan Catholic University",
    "ptn_singkatan": "UNPAR",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0369A1",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpar.ac.id",
    "ptn_spmb_url": "https://pmb.unpar.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 90,
      "peminat": 3280,
      "riwayat_peminat": {
        "2024": 3280,
        "2023": 3100,
        "2022": 2940
      },
      "keketatan_persen": 2.74,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perancangan ruang, estetika bangunan, keberlanjutan lingkungan hidup, teknologi material, dan integrasi lanskap perkotaan.",
        "en": "Spatial design, building aesthetics, environmental sustainability, materials technology, and urban landscape integration."
      },
      "fokus": {
        "id": [
          "Studio Perancangan Arsitektur",
          "Teknologi Bangunan & Struktur",
          "Arsitektur Berkelanjutan (Green Building)",
          "Perencanaan Kawasan Perkotaan"
        ],
        "en": [
          "Architectural Design Studio",
          "Building & Structural Tech",
          "Sustainable / Green Building",
          "Urban Planning & Design"
        ]
      },
      "karir": {
        "id": [
          "Arsitek Perancang",
          "Urban Designer",
          "BIM Specialist",
          "Konsultan Bangunan Hijau",
          "Interior Architect"
        ],
        "en": [
          "Design Architect",
          "Urban Designer",
          "BIM Specialist",
          "Green Building Consultant",
          "Interior Architect"
        ]
      }
    }
  },
  {
    "id": "trisakti-teknik-perminyakan",
    "kode_ilustratif": "ILU-TRISAKTI-002",
    "nama_prodi": "Teknik Perminyakan",
    "nama_prodi_en": "Teknik Perminyakan",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "TRISAKTI",
    "ptn_nama": "Universitas Trisakti",
    "ptn_nama_en": "Trisakti University",
    "ptn_singkatan": "TRISAKTI",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://trisakti.ac.id",
    "ptn_spmb_url": "https://spmb.trisakti.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 80,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890,
        "2023": 2730,
        "2022": 2590
      },
      "keketatan_persen": 2.77,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Program studi Teknik Perminyakan di Universitas Trisakti yang mempelajari fondasi keilmuan, metode analisis, serta penerapan praktis di bidangnya (status akreditasi belum diverifikasi di dataset ini).",
        "en": "The Teknik Perminyakan program at Trisakti University covering core disciplinary foundations, analytical methods, and applied practice (accreditation status not verified in this dataset)."
      },
      "fokus": {
        "id": [
          "Fondasi Keilmuan",
          "Penerapan Praktik",
          "Riset & Analisis",
          "Etika Profesi"
        ],
        "en": [
          "Core Foundations",
          "Applied Practice",
          "Research & Analytics",
          "Professional Ethics"
        ]
      },
      "karir": {
        "id": [
          "Praktisi Profesional",
          "Akademisi / Peneliti",
          "Konsultan Spesialis",
          "Wirausahawan"
        ],
        "en": [
          "Professional Practitioner",
          "Academic / Researcher",
          "Specialist Consultant",
          "Entrepreneur"
        ]
      }
    }
  },
  {
    "id": "usd-farmasi",
    "kode_ilustratif": "ILU-USD-001",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "USD",
    "ptn_nama": "Universitas Sanata Dharma",
    "ptn_nama_en": "Sanata Dharma University",
    "ptn_singkatan": "USD",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#047857",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usd.ac.id",
    "ptn_spmb_url": "https://pmb.usd.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 80,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890,
        "2023": 2730,
        "2022": 2580
      },
      "keketatan_persen": 2.77,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "umn-desain-komunikasi-visual",
    "kode_ilustratif": "ILU-UMN-001",
    "nama_prodi": "Desain Komunikasi Visual",
    "nama_prodi_en": "Visual Communication Design (DKV)",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UMN",
    "ptn_nama": "Universitas Multimedia Nusantara",
    "ptn_nama_en": "Multimedia Nusantara University",
    "ptn_singkatan": "UMN",
    "ptn_kota": "Tangerang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://umn.ac.id",
    "ptn_spmb_url": "https://pmb.umn.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 140,
      "peminat": 4980,
      "riwayat_peminat": {
        "2024": 4980,
        "2023": 4700,
        "2022": 4460
      },
      "keketatan_persen": 2.81,
      "rasio_persaingan": "1 : 36",
      "rasio_angka": 36,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kreasi komunikasi grafis visual, identitas jenama (branding), tipografi, ilustrasi, desain interaksi UI/UX, dan multimedia gerak.",
        "en": "Creation of visual communication, brand identity, typography, illustration, UI/UX interaction design, and motion graphics."
      },
      "fokus": {
        "id": [
          "Branding & Identitas Visual",
          "Desain UI/UX & Interaksi",
          "Tipografi & Ilustrasi Digital",
          "Animasi & Motion Graphics"
        ],
        "en": [
          "Branding & Visual Identity",
          "UI/UX & Interaction Design",
          "Typography & Digital Illustration",
          "Animation & Motion Graphics"
        ]
      },
      "karir": {
        "id": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Ilustrator Profesional"
        ],
        "en": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Professional Illustrator"
        ]
      }
    }
  },
  {
    "id": "trisakti-kedokteran-gigi",
    "kode_ilustratif": "ILU-TRISAKTI-003",
    "nama_prodi": "Kedokteran Gigi",
    "nama_prodi_en": "Dentistry",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "TRISAKTI",
    "ptn_nama": "Universitas Trisakti",
    "ptn_nama_en": "Trisakti University",
    "ptn_singkatan": "TRISAKTI",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://trisakti.ac.id",
    "ptn_spmb_url": "https://spmb.trisakti.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 70,
      "peminat": 2480,
      "riwayat_peminat": {
        "2024": 2480,
        "2023": 2340,
        "2022": 2220
      },
      "keketatan_persen": 2.82,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pendidikan medis khusus kesehatan gigi, mulut, rahang, dan maksilofasial dengan pelatihan keterampilan klinis komprehensif.",
        "en": "Specialized dental medical education covering oral, maxillofacial, and dental healthcare with comprehensive clinical training."
      },
      "fokus": {
        "id": [
          "Konservasi Gigi & Endodonsia",
          "Ortodonsia & Prostodonsia",
          "Bedah Mulut & Maksilofasial",
          "Periodonsia"
        ],
        "en": [
          "Conservative Dentistry & Endodontics",
          "Orthodontics & Prosthodontics",
          "Oral & Maxillofacial Surgery",
          "Periodontics"
        ]
      },
      "karir": {
        "id": [
          "Dokter Gigi Umum",
          "Spesialis Ortodontis",
          "Spesialis Bedah Mulut",
          "Peneliti Oral Biologi"
        ],
        "en": [
          "General Dentist",
          "Orthodontist Specialist",
          "Oral Surgeon Specialist",
          "Oral Biology Researcher"
        ]
      }
    }
  },
  {
    "id": "usd-psikologi",
    "kode_ilustratif": "ILU-USD-002",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "USD",
    "ptn_nama": "Universitas Sanata Dharma",
    "ptn_nama_en": "Sanata Dharma University",
    "ptn_singkatan": "USD",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#047857",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usd.ac.id",
    "ptn_spmb_url": "https://pmb.usd.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 90,
      "peminat": 3180,
      "riwayat_peminat": {
        "2024": 3180,
        "2023": 3000,
        "2022": 2850
      },
      "keketatan_persen": 2.83,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "presuniv-teknik-informatika",
    "kode_ilustratif": "ILU-PRESUNIV-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "PRESUNIV",
    "ptn_nama": "President University",
    "ptn_nama_en": "President University",
    "ptn_singkatan": "PRESUNIV",
    "ptn_kota": "Cikarang",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#991B1B",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://president.ac.id",
    "ptn_spmb_url": "https://admission.president.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 80,
      "peminat": 2780,
      "riwayat_peminat": {
        "2024": 2780,
        "2023": 2620,
        "2022": 2490
      },
      "keketatan_persen": 2.88,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "umn-teknik-informatika",
    "kode_ilustratif": "ILU-UMN-002",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UMN",
    "ptn_nama": "Universitas Multimedia Nusantara",
    "ptn_nama_en": "Multimedia Nusantara University",
    "ptn_singkatan": "UMN",
    "ptn_kota": "Tangerang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://umn.ac.id",
    "ptn_spmb_url": "https://pmb.umn.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 120,
      "peminat": 4150,
      "riwayat_peminat": {
        "2024": 4150,
        "2023": 3920,
        "2022": 3720
      },
      "keketatan_persen": 2.89,
      "rasio_persaingan": "1 : 35",
      "rasio_angka": 35,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "petra-arsitektur",
    "kode_ilustratif": "ILU-PETRA-001",
    "nama_prodi": "Arsitektur",
    "nama_prodi_en": "Architecture",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "PETRA",
    "ptn_nama": "Universitas Kristen Petra",
    "ptn_nama_en": "Petra Christian University",
    "ptn_singkatan": "PETRA",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1E40AF",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://petra.ac.id",
    "ptn_spmb_url": "https://admission.petra.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 90,
      "peminat": 2980,
      "riwayat_peminat": {
        "2024": 2980,
        "2023": 2810,
        "2022": 2660
      },
      "keketatan_persen": 3.02,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perancangan ruang, estetika bangunan, keberlanjutan lingkungan hidup, teknologi material, dan integrasi lanskap perkotaan.",
        "en": "Spatial design, building aesthetics, environmental sustainability, materials technology, and urban landscape integration."
      },
      "fokus": {
        "id": [
          "Studio Perancangan Arsitektur",
          "Teknologi Bangunan & Struktur",
          "Arsitektur Berkelanjutan (Green Building)",
          "Perencanaan Kawasan Perkotaan"
        ],
        "en": [
          "Architectural Design Studio",
          "Building & Structural Tech",
          "Sustainable / Green Building",
          "Urban Planning & Design"
        ]
      },
      "karir": {
        "id": [
          "Arsitek Perancang",
          "Urban Designer",
          "BIM Specialist",
          "Konsultan Bangunan Hijau",
          "Interior Architect"
        ],
        "en": [
          "Design Architect",
          "Urban Designer",
          "BIM Specialist",
          "Green Building Consultant",
          "Interior Architect"
        ]
      }
    }
  },
  {
    "id": "untar-psikologi",
    "kode_ilustratif": "ILU-UNTAR-002",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNTAR",
    "ptn_nama": "Universitas Tarumanagara",
    "ptn_nama_en": "Tarumanagara University",
    "ptn_singkatan": "UNTAR",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#B91C1C",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untar.ac.id",
    "ptn_spmb_url": "https://admisi.untar.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 120,
      "peminat": 3920,
      "riwayat_peminat": {
        "2024": 3920,
        "2023": 3700,
        "2022": 3510
      },
      "keketatan_persen": 3.06,
      "rasio_persaingan": "1 : 33",
      "rasio_angka": 33,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "atmajaya-psikologi",
    "kode_ilustratif": "ILU-ATMAJAYA-002",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "ATMAJAYA",
    "ptn_nama": "Unika Atma Jaya",
    "ptn_nama_en": "Atma Jaya Catholic University of Indonesia",
    "ptn_singkatan": "ATMAJAYA",
    "ptn_kota": "Jakarta Selatan",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1E3A8A",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://atmajaya.ac.id",
    "ptn_spmb_url": "https://pmb.atmajaya.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 120,
      "peminat": 3890,
      "riwayat_peminat": {
        "2024": 3890,
        "2023": 3670,
        "2022": 3480
      },
      "keketatan_persen": 3.08,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "presuniv-hubungan-internasional",
    "kode_ilustratif": "ILU-PRESUNIV-002",
    "nama_prodi": "Hubungan Internasional",
    "nama_prodi_en": "International Relations",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "PRESUNIV",
    "ptn_nama": "President University",
    "ptn_nama_en": "President University",
    "ptn_singkatan": "PRESUNIV",
    "ptn_kota": "Cikarang",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#991B1B",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://president.ac.id",
    "ptn_spmb_url": "https://admission.president.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 90,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890,
        "2023": 2730,
        "2022": 2590
      },
      "keketatan_persen": 3.11,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian diplomasi global, negosiasi multilateral, keamanan regional, ekonomi politik internasional, dan resolusi konflik.",
        "en": "Study of global diplomacy, multilateral negotiations, regional security, international political economy, and conflict resolution."
      },
      "fokus": {
        "id": [
          "Diplomasi & Negosiasi",
          "Ekonomi Politik Global",
          "Keamanan Internasional",
          "Hukum & Organisasi Multilateral"
        ],
        "en": [
          "Diplomacy & Negotiation",
          "Global Political Economy",
          "International Security",
          "International Organizations & Law"
        ]
      },
      "karir": {
        "id": [
          "Diplomat Kementerian Luar Negeri",
          "Petugas Lembaga Internasional (UN/ASEAN)",
          "Risk & Intelligence Analyst",
          "Jurnalis Luar Negeri"
        ],
        "en": [
          "Foreign Service Diplomat",
          "UN/ASEAN International Officer",
          "Risk & Geopolitical Analyst",
          "Foreign Correspondent"
        ]
      }
    }
  },
  {
    "id": "usd-teknik-informatika",
    "kode_ilustratif": "ILU-USD-003",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "USD",
    "ptn_nama": "Universitas Sanata Dharma",
    "ptn_nama_en": "Sanata Dharma University",
    "ptn_singkatan": "USD",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#047857",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usd.ac.id",
    "ptn_spmb_url": "https://pmb.usd.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 70,
      "peminat": 2240,
      "riwayat_peminat": {
        "2024": 2240,
        "2023": 2110,
        "2022": 2000
      },
      "keketatan_persen": 3.12,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "umn-manajemen",
    "kode_ilustratif": "ILU-UMN-003",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UMN",
    "ptn_nama": "Universitas Multimedia Nusantara",
    "ptn_nama_en": "Multimedia Nusantara University",
    "ptn_singkatan": "UMN",
    "ptn_kota": "Tangerang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://umn.ac.id",
    "ptn_spmb_url": "https://pmb.umn.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 100,
      "peminat": 3180,
      "riwayat_peminat": {
        "2024": 3180,
        "2023": 3000,
        "2022": 2850
      },
      "keketatan_persen": 3.14,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "mercu-desain-komunikasi-visual",
    "kode_ilustratif": "ILU-MERCU-001",
    "nama_prodi": "Desain Komunikasi Visual",
    "nama_prodi_en": "Visual Communication Design (DKV)",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "MERCU",
    "ptn_nama": "Universitas Mercu Buana",
    "ptn_nama_en": "Mercu Buana University",
    "ptn_singkatan": "MERCU",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0369A1",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://mercubuana.ac.id",
    "ptn_spmb_url": "https://pendaftaran.mercubuana.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 100,
      "peminat": 3180,
      "riwayat_peminat": {
        "2024": 3180,
        "2023": 3000,
        "2022": 2850
      },
      "keketatan_persen": 3.14,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kreasi komunikasi grafis visual, identitas jenama (branding), tipografi, ilustrasi, desain interaksi UI/UX, dan multimedia gerak.",
        "en": "Creation of visual communication, brand identity, typography, illustration, UI/UX interaction design, and motion graphics."
      },
      "fokus": {
        "id": [
          "Branding & Identitas Visual",
          "Desain UI/UX & Interaksi",
          "Tipografi & Ilustrasi Digital",
          "Animasi & Motion Graphics"
        ],
        "en": [
          "Branding & Visual Identity",
          "UI/UX & Interaction Design",
          "Typography & Digital Illustration",
          "Animation & Motion Graphics"
        ]
      },
      "karir": {
        "id": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Ilustrator Profesional"
        ],
        "en": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Professional Illustrator"
        ]
      }
    }
  },
  {
    "id": "unpar-hubungan-internasional",
    "kode_ilustratif": "ILU-UNPAR-002",
    "nama_prodi": "Hubungan Internasional",
    "nama_prodi_en": "International Relations",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNPAR",
    "ptn_nama": "Universitas Katolik Parahyangan",
    "ptn_nama_en": "Parahyangan Catholic University",
    "ptn_singkatan": "UNPAR",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0369A1",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpar.ac.id",
    "ptn_spmb_url": "https://pmb.unpar.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 110,
      "peminat": 3490,
      "riwayat_peminat": {
        "2024": 3490,
        "2023": 3300,
        "2022": 3130
      },
      "keketatan_persen": 3.15,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian diplomasi global, negosiasi multilateral, keamanan regional, ekonomi politik internasional, dan resolusi konflik.",
        "en": "Study of global diplomacy, multilateral negotiations, regional security, international political economy, and conflict resolution."
      },
      "fokus": {
        "id": [
          "Diplomasi & Negosiasi",
          "Ekonomi Politik Global",
          "Keamanan Internasional",
          "Hukum & Organisasi Multilateral"
        ],
        "en": [
          "Diplomacy & Negotiation",
          "Global Political Economy",
          "International Security",
          "International Organizations & Law"
        ]
      },
      "karir": {
        "id": [
          "Diplomat Kementerian Luar Negeri",
          "Petugas Lembaga Internasional (UN/ASEAN)",
          "Risk & Intelligence Analyst",
          "Jurnalis Luar Negeri"
        ],
        "en": [
          "Foreign Service Diplomat",
          "UN/ASEAN International Officer",
          "Risk & Geopolitical Analyst",
          "Foreign Correspondent"
        ]
      }
    }
  },
  {
    "id": "umn-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UMN-004",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UMN",
    "ptn_nama": "Universitas Multimedia Nusantara",
    "ptn_nama_en": "Multimedia Nusantara University",
    "ptn_singkatan": "UMN",
    "ptn_kota": "Tangerang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://umn.ac.id",
    "ptn_spmb_url": "https://pmb.umn.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 130,
      "peminat": 4120,
      "riwayat_peminat": {
        "2024": 4120,
        "2023": 3890,
        "2022": 3690
      },
      "keketatan_persen": 3.16,
      "rasio_persaingan": "1 : 32",
      "rasio_angka": 32,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "mercu-ilmu-komunikasi",
    "kode_ilustratif": "ILU-MERCU-002",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "MERCU",
    "ptn_nama": "Universitas Mercu Buana",
    "ptn_nama_en": "Mercu Buana University",
    "ptn_singkatan": "MERCU",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0369A1",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://mercubuana.ac.id",
    "ptn_spmb_url": "https://pendaftaran.mercubuana.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 140,
      "peminat": 4350,
      "riwayat_peminat": {
        "2024": 4350,
        "2023": 4110,
        "2022": 3900
      },
      "keketatan_persen": 3.22,
      "rasio_persaingan": "1 : 31",
      "rasio_angka": 31,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "petra-desain-komunikasi-visual",
    "kode_ilustratif": "ILU-PETRA-002",
    "nama_prodi": "Desain Komunikasi Visual",
    "nama_prodi_en": "Visual Communication Design (DKV)",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "PETRA",
    "ptn_nama": "Universitas Kristen Petra",
    "ptn_nama_en": "Petra Christian University",
    "ptn_singkatan": "PETRA",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1E40AF",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://petra.ac.id",
    "ptn_spmb_url": "https://admission.petra.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 110,
      "peminat": 3340,
      "riwayat_peminat": {
        "2024": 3340,
        "2023": 3150,
        "2022": 2990
      },
      "keketatan_persen": 3.29,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kreasi komunikasi grafis visual, identitas jenama (branding), tipografi, ilustrasi, desain interaksi UI/UX, dan multimedia gerak.",
        "en": "Creation of visual communication, brand identity, typography, illustration, UI/UX interaction design, and motion graphics."
      },
      "fokus": {
        "id": [
          "Branding & Identitas Visual",
          "Desain UI/UX & Interaksi",
          "Tipografi & Ilustrasi Digital",
          "Animasi & Motion Graphics"
        ],
        "en": [
          "Branding & Visual Identity",
          "UI/UX & Interaction Design",
          "Typography & Digital Illustration",
          "Animation & Motion Graphics"
        ]
      },
      "karir": {
        "id": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Ilustrator Profesional"
        ],
        "en": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Professional Illustrator"
        ]
      }
    }
  },
  {
    "id": "uph-ilmu-hukum",
    "kode_ilustratif": "ILU-UPH-002",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPH",
    "ptn_nama": "Universitas Pelita Harapan",
    "ptn_nama_en": "Pelita Harapan University",
    "ptn_singkatan": "UPH",
    "ptn_kota": "Tangerang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uph.edu",
    "ptn_spmb_url": "https://admission.uph.edu",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 140,
      "peminat": 4180,
      "riwayat_peminat": {
        "2024": 4180,
        "2023": 3950,
        "2022": 3750
      },
      "keketatan_persen": 3.35,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "ums-psikologi",
    "kode_ilustratif": "ILU-UMS-002",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UMS",
    "ptn_nama": "Universitas Muhammadiyah Surakarta",
    "ptn_nama_en": "Muhammadiyah University of Surakarta",
    "ptn_singkatan": "UMS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ums.ac.id",
    "ptn_spmb_url": "https://pmb.ums.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 110,
      "peminat": 3280,
      "riwayat_peminat": {
        "2024": 3280,
        "2023": 3090,
        "2022": 2940
      },
      "keketatan_persen": 3.35,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "usd-manajemen",
    "kode_ilustratif": "ILU-USD-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "USD",
    "ptn_nama": "Universitas Sanata Dharma",
    "ptn_nama_en": "Sanata Dharma University",
    "ptn_singkatan": "USD",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#047857",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usd.ac.id",
    "ptn_spmb_url": "https://pmb.usd.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 110,
      "peminat": 3280,
      "riwayat_peminat": {
        "2024": 3280,
        "2023": 3090,
        "2022": 2940
      },
      "keketatan_persen": 3.35,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "mercu-teknik-informatika",
    "kode_ilustratif": "ILU-MERCU-003",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "MERCU",
    "ptn_nama": "Universitas Mercu Buana",
    "ptn_nama_en": "Mercu Buana University",
    "ptn_singkatan": "MERCU",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0369A1",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://mercubuana.ac.id",
    "ptn_spmb_url": "https://pendaftaran.mercubuana.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 110,
      "peminat": 3280,
      "riwayat_peminat": {
        "2024": 3280,
        "2023": 3090,
        "2022": 2940
      },
      "keketatan_persen": 3.35,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "ums-farmasi",
    "kode_ilustratif": "ILU-UMS-003",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UMS",
    "ptn_nama": "Universitas Muhammadiyah Surakarta",
    "ptn_nama_en": "Muhammadiyah University of Surakarta",
    "ptn_singkatan": "UMS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ums.ac.id",
    "ptn_spmb_url": "https://pmb.ums.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 90,
      "peminat": 2680,
      "riwayat_peminat": {
        "2024": 2680,
        "2023": 2530,
        "2022": 2400
      },
      "keketatan_persen": 3.36,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "petra-teknik-informatika",
    "kode_ilustratif": "ILU-PETRA-003",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "PETRA",
    "ptn_nama": "Universitas Kristen Petra",
    "ptn_nama_en": "Petra Christian University",
    "ptn_singkatan": "PETRA",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1E40AF",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://petra.ac.id",
    "ptn_spmb_url": "https://admission.petra.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 100,
      "peminat": 2950,
      "riwayat_peminat": {
        "2024": 2950,
        "2023": 2780,
        "2022": 2640
      },
      "keketatan_persen": 3.39,
      "rasio_persaingan": "1 : 30",
      "rasio_angka": 30,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "untar-arsitektur",
    "kode_ilustratif": "ILU-UNTAR-003",
    "nama_prodi": "Arsitektur",
    "nama_prodi_en": "Architecture",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNTAR",
    "ptn_nama": "Universitas Tarumanagara",
    "ptn_nama_en": "Tarumanagara University",
    "ptn_singkatan": "UNTAR",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#B91C1C",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untar.ac.id",
    "ptn_spmb_url": "https://admisi.untar.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 80,
      "peminat": 2340,
      "riwayat_peminat": {
        "2024": 2340,
        "2023": 2210,
        "2022": 2090
      },
      "keketatan_persen": 3.42,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perancangan ruang, estetika bangunan, keberlanjutan lingkungan hidup, teknologi material, dan integrasi lanskap perkotaan.",
        "en": "Spatial design, building aesthetics, environmental sustainability, materials technology, and urban landscape integration."
      },
      "fokus": {
        "id": [
          "Studio Perancangan Arsitektur",
          "Teknologi Bangunan & Struktur",
          "Arsitektur Berkelanjutan (Green Building)",
          "Perencanaan Kawasan Perkotaan"
        ],
        "en": [
          "Architectural Design Studio",
          "Building & Structural Tech",
          "Sustainable / Green Building",
          "Urban Planning & Design"
        ]
      },
      "karir": {
        "id": [
          "Arsitek Perancang",
          "Urban Designer",
          "BIM Specialist",
          "Konsultan Bangunan Hijau",
          "Interior Architect"
        ],
        "en": [
          "Design Architect",
          "Urban Designer",
          "BIM Specialist",
          "Green Building Consultant",
          "Interior Architect"
        ]
      }
    }
  },
  {
    "id": "presuniv-ilmu-komunikasi",
    "kode_ilustratif": "ILU-PRESUNIV-003",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "PRESUNIV",
    "ptn_nama": "President University",
    "ptn_nama_en": "President University",
    "ptn_singkatan": "PRESUNIV",
    "ptn_kota": "Cikarang",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#991B1B",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://president.ac.id",
    "ptn_spmb_url": "https://admission.president.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 80,
      "peminat": 2340,
      "riwayat_peminat": {
        "2024": 2340,
        "2023": 2210,
        "2022": 2090
      },
      "keketatan_persen": 3.42,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "uii-psikologi",
    "kode_ilustratif": "ILU-UII-002",
    "nama_prodi": "Psikologi",
    "nama_prodi_en": "Psychology",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UII",
    "ptn_nama": "Universitas Islam Indonesia",
    "ptn_nama_en": "Universitas Islam Indonesia",
    "ptn_singkatan": "UII",
    "ptn_kota": "Sleman",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uii.ac.id",
    "ptn_spmb_url": "https://pmb.uii.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 110,
      "peminat": 3210,
      "riwayat_peminat": {
        "2024": 3210,
        "2023": 3030,
        "2022": 2870
      },
      "keketatan_persen": 3.43,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian ilmiah proses mental, perilaku manusia, asesmen psikodiagnostik, dinamika perkembangan, dan intervensi sosial-organisasi.",
        "en": "Scientific study of mental processes, human behavior, psychodiagnostic assessment, developmental dynamics, and organizational interventions."
      },
      "fokus": {
        "id": [
          "Psikologi Klinis & Konseling",
          "Psikologi Industri & Organisasi (PIO)",
          "Psikometri & Asesmen",
          "Psikologi Perkembangan"
        ],
        "en": [
          "Clinical & Counseling Psychology",
          "Industrial & Organizational Psychology",
          "Psychometrics & Assessment",
          "Developmental Psychology"
        ]
      },
      "karir": {
        "id": [
          "Human Resource Specialist (HRD)",
          "Asesor Psikologi",
          "Konselor Pendidikan & Karir",
          "Talent Acquisition Lead",
          "Peneliti Perilaku"
        ],
        "en": [
          "HR Specialist",
          "Psychological Assessor",
          "Career & Education Counselor",
          "Talent Acquisition Lead",
          "Behavioral Researcher"
        ]
      }
    }
  },
  {
    "id": "telkom-teknik-informatika",
    "kode_ilustratif": "ILU-TELKOM-001",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "TELKOM",
    "ptn_nama": "Telkom University",
    "ptn_nama_en": "Telkom University",
    "ptn_singkatan": "TELKOM",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://telkomuniversity.ac.id",
    "ptn_spmb_url": "https://smb.telkomuniversity.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 240,
      "peminat": 6980,
      "riwayat_peminat": {
        "2024": 6980,
        "2023": 6620,
        "2022": 6290
      },
      "keketatan_persen": 3.44,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "uii-farmasi",
    "kode_ilustratif": "ILU-UII-003",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UII",
    "ptn_nama": "Universitas Islam Indonesia",
    "ptn_nama_en": "Universitas Islam Indonesia",
    "ptn_singkatan": "UII",
    "ptn_kota": "Sleman",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uii.ac.id",
    "ptn_spmb_url": "https://pmb.uii.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 100,
      "peminat": 2890,
      "riwayat_peminat": {
        "2024": 2890,
        "2023": 2730,
        "2022": 2590
      },
      "keketatan_persen": 3.46,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "atmajaya-ilmu-hukum",
    "kode_ilustratif": "ILU-ATMAJAYA-003",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "ATMAJAYA",
    "ptn_nama": "Unika Atma Jaya",
    "ptn_nama_en": "Atma Jaya Catholic University of Indonesia",
    "ptn_singkatan": "ATMAJAYA",
    "ptn_kota": "Jakarta Selatan",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1E3A8A",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://atmajaya.ac.id",
    "ptn_spmb_url": "https://pmb.atmajaya.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 110,
      "peminat": 3180,
      "riwayat_peminat": {
        "2024": 3180,
        "2023": 3000,
        "2022": 2850
      },
      "keketatan_persen": 3.46,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "presuniv-manajemen",
    "kode_ilustratif": "ILU-PRESUNIV-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "PRESUNIV",
    "ptn_nama": "President University",
    "ptn_nama_en": "President University",
    "ptn_singkatan": "PRESUNIV",
    "ptn_kota": "Cikarang",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#991B1B",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://president.ac.id",
    "ptn_spmb_url": "https://admission.president.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 120,
      "peminat": 3450,
      "riwayat_peminat": {
        "2024": 3450,
        "2023": 3250,
        "2022": 3090
      },
      "keketatan_persen": 3.48,
      "rasio_persaingan": "1 : 29",
      "rasio_angka": 29,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "atmajaya-manajemen",
    "kode_ilustratif": "ILU-ATMAJAYA-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "ATMAJAYA",
    "ptn_nama": "Unika Atma Jaya",
    "ptn_nama_en": "Atma Jaya Catholic University of Indonesia",
    "ptn_singkatan": "ATMAJAYA",
    "ptn_kota": "Jakarta Selatan",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1E3A8A",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://atmajaya.ac.id",
    "ptn_spmb_url": "https://pmb.atmajaya.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 140,
      "peminat": 3980,
      "riwayat_peminat": {
        "2024": 3980,
        "2023": 3760,
        "2022": 3570
      },
      "keketatan_persen": 3.52,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "petra-manajemen",
    "kode_ilustratif": "ILU-PETRA-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "PETRA",
    "ptn_nama": "Universitas Kristen Petra",
    "ptn_nama_en": "Petra Christian University",
    "ptn_singkatan": "PETRA",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1E40AF",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://petra.ac.id",
    "ptn_spmb_url": "https://admission.petra.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 130,
      "peminat": 3680,
      "riwayat_peminat": {
        "2024": 3680,
        "2023": 3470,
        "2022": 3300
      },
      "keketatan_persen": 3.53,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "umy-farmasi",
    "kode_ilustratif": "ILU-UMY-003",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UMY",
    "ptn_nama": "Universitas Muhammadiyah Yogyakarta",
    "ptn_nama_en": "Muhammadiyah University of Yogyakarta",
    "ptn_singkatan": "UMY",
    "ptn_kota": "Bantul",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#CA8A04",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://umy.ac.id",
    "ptn_spmb_url": "https://admisi.umy.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 90,
      "peminat": 2540,
      "riwayat_peminat": {
        "2024": 2540,
        "2023": 2400,
        "2022": 2270
      },
      "keketatan_persen": 3.54,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "atmajaya-farmasi",
    "kode_ilustratif": "ILU-ATMAJAYA-005",
    "nama_prodi": "Farmasi",
    "nama_prodi_en": "Pharmacy",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "ATMAJAYA",
    "ptn_nama": "Unika Atma Jaya",
    "ptn_nama_en": "Atma Jaya Catholic University of Indonesia",
    "ptn_singkatan": "ATMAJAYA",
    "ptn_kota": "Jakarta Selatan",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1E3A8A",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://atmajaya.ac.id",
    "ptn_spmb_url": "https://pmb.atmajaya.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 70,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1870,
        "2022": 1770
      },
      "keketatan_persen": 3.54,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Ilmu formulasi, sintesis, evaluasi efikasi, dan pengawasan mutu obat-obatan serta pelayanan farmasi klinis dan komunitas.",
        "en": "The science of drug formulation, synthesis, efficacy evaluation, quality control, and clinical-community pharmacy services."
      },
      "fokus": {
        "id": [
          "Kimia Farmasi & Medisinal",
          "Farmakologi & Toksikologi",
          "Teknologi Formulasi Sediaan",
          "Farmasi Klinis"
        ],
        "en": [
          "Pharmaceutical & Medicinal Chemistry",
          "Pharmacology & Toxicology",
          "Dosage Form Formulation",
          "Clinical Pharmacy"
        ]
      },
      "karir": {
        "id": [
          "Apoteker Klinis",
          "Formulator Obat Industri",
          "Regulatory Affairs Specialist",
          "Peneliti Farmasi",
          "Quality Assurance Analyst"
        ],
        "en": [
          "Clinical Pharmacist",
          "Industrial Drug Formulator",
          "Regulatory Affairs Specialist",
          "Pharmaceutical Researcher",
          "QA Analyst"
        ]
      }
    }
  },
  {
    "id": "presuniv-teknik-industri",
    "kode_ilustratif": "ILU-PRESUNIV-005",
    "nama_prodi": "Teknik Industri",
    "nama_prodi_en": "Industrial Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "PRESUNIV",
    "ptn_nama": "President University",
    "ptn_nama_en": "President University",
    "ptn_singkatan": "PRESUNIV",
    "ptn_kota": "Cikarang",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#991B1B",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://president.ac.id",
    "ptn_spmb_url": "https://admission.president.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 70,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1870,
        "2022": 1770
      },
      "keketatan_persen": 3.54,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Optimalisasi sistem terintegrasi yang melibatkan manusia, mesin, material, informasi, dan energi untuk efisiensi produksi maksimal.",
        "en": "Optimization of integrated systems involving people, machinery, materials, information, and energy for peak operational efficiency."
      },
      "fokus": {
        "id": [
          "Manajemen Rantai Pasok (SCM)",
          "Riset Operasi & Optimasi",
          "Ergonomi & Perancangan Kerja",
          "Pengendalian Kualitas (Six Sigma)"
        ],
        "en": [
          "Supply Chain Management",
          "Operations Research",
          "Ergonomics & Work Design",
          "Quality Control (Six Sigma)"
        ]
      },
      "karir": {
        "id": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ],
        "en": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ]
      }
    }
  },
  {
    "id": "usd-akuntansi",
    "kode_ilustratif": "ILU-USD-005",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "USD",
    "ptn_nama": "Universitas Sanata Dharma",
    "ptn_nama_en": "Sanata Dharma University",
    "ptn_singkatan": "USD",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#047857",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usd.ac.id",
    "ptn_spmb_url": "https://pmb.usd.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 90,
      "peminat": 2540,
      "riwayat_peminat": {
        "2024": 2540,
        "2023": 2400,
        "2022": 2280
      },
      "keketatan_persen": 3.54,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  },
  {
    "id": "uph-desain-komunikasi-visual",
    "kode_ilustratif": "ILU-UPH-003",
    "nama_prodi": "Desain Komunikasi Visual",
    "nama_prodi_en": "Visual Communication Design (DKV)",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPH",
    "ptn_nama": "Universitas Pelita Harapan",
    "ptn_nama_en": "Pelita Harapan University",
    "ptn_singkatan": "UPH",
    "ptn_kota": "Tangerang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uph.edu",
    "ptn_spmb_url": "https://admission.uph.edu",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 120,
      "peminat": 3380,
      "riwayat_peminat": {
        "2024": 3380,
        "2023": 3190,
        "2022": 3030
      },
      "keketatan_persen": 3.55,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kreasi komunikasi grafis visual, identitas jenama (branding), tipografi, ilustrasi, desain interaksi UI/UX, dan multimedia gerak.",
        "en": "Creation of visual communication, brand identity, typography, illustration, UI/UX interaction design, and motion graphics."
      },
      "fokus": {
        "id": [
          "Branding & Identitas Visual",
          "Desain UI/UX & Interaksi",
          "Tipografi & Ilustrasi Digital",
          "Animasi & Motion Graphics"
        ],
        "en": [
          "Branding & Visual Identity",
          "UI/UX & Interaction Design",
          "Typography & Digital Illustration",
          "Animation & Motion Graphics"
        ]
      },
      "karir": {
        "id": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Ilustrator Profesional"
        ],
        "en": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Professional Illustrator"
        ]
      }
    }
  },
  {
    "id": "unpar-ilmu-hukum",
    "kode_ilustratif": "ILU-UNPAR-003",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNPAR",
    "ptn_nama": "Universitas Katolik Parahyangan",
    "ptn_nama_en": "Parahyangan Catholic University",
    "ptn_singkatan": "UNPAR",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0369A1",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpar.ac.id",
    "ptn_spmb_url": "https://pmb.unpar.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 140,
      "peminat": 3890,
      "riwayat_peminat": {
        "2024": 3890,
        "2023": 3680,
        "2022": 3490
      },
      "keketatan_persen": 3.6,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "uph-manajemen",
    "kode_ilustratif": "ILU-UPH-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UPH",
    "ptn_nama": "Universitas Pelita Harapan",
    "ptn_nama_en": "Pelita Harapan University",
    "ptn_singkatan": "UPH",
    "ptn_kota": "Tangerang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uph.edu",
    "ptn_spmb_url": "https://admission.uph.edu",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 160,
      "peminat": 4450,
      "riwayat_peminat": {
        "2024": 4450,
        "2023": 4200,
        "2022": 3990
      },
      "keketatan_persen": 3.6,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "ums-teknik-informatika",
    "kode_ilustratif": "ILU-UMS-004",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UMS",
    "ptn_nama": "Universitas Muhammadiyah Surakarta",
    "ptn_nama_en": "Muhammadiyah University of Surakarta",
    "ptn_singkatan": "UMS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ums.ac.id",
    "ptn_spmb_url": "https://pmb.ums.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 100,
      "peminat": 2780,
      "riwayat_peminat": {
        "2024": 2780,
        "2023": 2620,
        "2022": 2490
      },
      "keketatan_persen": 3.6,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "mercu-manajemen",
    "kode_ilustratif": "ILU-MERCU-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "MERCU",
    "ptn_nama": "Universitas Mercu Buana",
    "ptn_nama_en": "Mercu Buana University",
    "ptn_singkatan": "MERCU",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0369A1",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://mercubuana.ac.id",
    "ptn_spmb_url": "https://pendaftaran.mercubuana.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 150,
      "peminat": 4150,
      "riwayat_peminat": {
        "2024": 4150,
        "2023": 3920,
        "2022": 3720
      },
      "keketatan_persen": 3.61,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "umn-sistem-informasi",
    "kode_ilustratif": "ILU-UMN-005",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UMN",
    "ptn_nama": "Universitas Multimedia Nusantara",
    "ptn_nama_en": "Multimedia Nusantara University",
    "ptn_singkatan": "UMN",
    "ptn_kota": "Tangerang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://umn.ac.id",
    "ptn_spmb_url": "https://pmb.umn.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 90,
      "peminat": 2480,
      "riwayat_peminat": {
        "2024": 2480,
        "2023": 2340,
        "2022": 2220
      },
      "keketatan_persen": 3.63,
      "rasio_persaingan": "1 : 28",
      "rasio_angka": 28,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "unpar-manajemen",
    "kode_ilustratif": "ILU-UNPAR-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNPAR",
    "ptn_nama": "Universitas Katolik Parahyangan",
    "ptn_nama_en": "Parahyangan Catholic University",
    "ptn_singkatan": "UNPAR",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0369A1",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpar.ac.id",
    "ptn_spmb_url": "https://pmb.unpar.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 130,
      "peminat": 3560,
      "riwayat_peminat": {
        "2024": 3560,
        "2023": 3360,
        "2022": 3190
      },
      "keketatan_persen": 3.65,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "untar-manajemen",
    "kode_ilustratif": "ILU-UNTAR-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNTAR",
    "ptn_nama": "Universitas Tarumanagara",
    "ptn_nama_en": "Tarumanagara University",
    "ptn_singkatan": "UNTAR",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#B91C1C",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untar.ac.id",
    "ptn_spmb_url": "https://admisi.untar.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 160,
      "peminat": 4380,
      "riwayat_peminat": {
        "2024": 4380,
        "2023": 4130,
        "2022": 3920
      },
      "keketatan_persen": 3.65,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "telkom-ilmu-komunikasi",
    "kode_ilustratif": "ILU-TELKOM-002",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "TELKOM",
    "ptn_nama": "Telkom University",
    "ptn_nama_en": "Telkom University",
    "ptn_singkatan": "TELKOM",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://telkomuniversity.ac.id",
    "ptn_spmb_url": "https://smb.telkomuniversity.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 170,
      "peminat": 4650,
      "riwayat_peminat": {
        "2024": 4650,
        "2023": 4390,
        "2022": 4170
      },
      "keketatan_persen": 3.66,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "uii-teknik-informatika",
    "kode_ilustratif": "ILU-UII-004",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UII",
    "ptn_nama": "Universitas Islam Indonesia",
    "ptn_nama_en": "Universitas Islam Indonesia",
    "ptn_singkatan": "UII",
    "ptn_kota": "Sleman",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uii.ac.id",
    "ptn_spmb_url": "https://pmb.uii.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 120,
      "peminat": 3280,
      "riwayat_peminat": {
        "2024": 3280,
        "2023": 3100,
        "2022": 2940
      },
      "keketatan_persen": 3.66,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "telkom-desain-komunikasi-visual",
    "kode_ilustratif": "ILU-TELKOM-003",
    "nama_prodi": "Desain Komunikasi Visual",
    "nama_prodi_en": "Visual Communication Design (DKV)",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "TELKOM",
    "ptn_nama": "Telkom University",
    "ptn_nama_en": "Telkom University",
    "ptn_singkatan": "TELKOM",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://telkomuniversity.ac.id",
    "ptn_spmb_url": "https://smb.telkomuniversity.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 180,
      "peminat": 4890,
      "riwayat_peminat": {
        "2024": 4890,
        "2023": 4620,
        "2022": 4390
      },
      "keketatan_persen": 3.68,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kreasi komunikasi grafis visual, identitas jenama (branding), tipografi, ilustrasi, desain interaksi UI/UX, dan multimedia gerak.",
        "en": "Creation of visual communication, brand identity, typography, illustration, UI/UX interaction design, and motion graphics."
      },
      "fokus": {
        "id": [
          "Branding & Identitas Visual",
          "Desain UI/UX & Interaksi",
          "Tipografi & Ilustrasi Digital",
          "Animasi & Motion Graphics"
        ],
        "en": [
          "Branding & Visual Identity",
          "UI/UX & Interaction Design",
          "Typography & Digital Illustration",
          "Animation & Motion Graphics"
        ]
      },
      "karir": {
        "id": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Ilustrator Profesional"
        ],
        "en": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Professional Illustrator"
        ]
      }
    }
  },
  {
    "id": "untar-ilmu-hukum",
    "kode_ilustratif": "ILU-UNTAR-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNTAR",
    "ptn_nama": "Universitas Tarumanagara",
    "ptn_nama_en": "Tarumanagara University",
    "ptn_singkatan": "UNTAR",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#B91C1C",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untar.ac.id",
    "ptn_spmb_url": "https://admisi.untar.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 150,
      "peminat": 4080,
      "riwayat_peminat": {
        "2024": 4080,
        "2023": 3850,
        "2022": 3650
      },
      "keketatan_persen": 3.68,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "binus-desain-komunikasi-visual",
    "kode_ilustratif": "ILU-BINUS-001",
    "nama_prodi": "Desain Komunikasi Visual",
    "nama_prodi_en": "Visual Communication Design (DKV)",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "BINUS",
    "ptn_nama": "Bina Nusantara University",
    "ptn_nama_en": "Bina Nusantara University",
    "ptn_singkatan": "BINUS",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#EA580C",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://binus.ac.id",
    "ptn_spmb_url": "https://binus.ac.id/admissions",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 200,
      "peminat": 5380,
      "riwayat_peminat": {
        "2024": 5380,
        "2023": 5090,
        "2022": 4830
      },
      "keketatan_persen": 3.72,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kreasi komunikasi grafis visual, identitas jenama (branding), tipografi, ilustrasi, desain interaksi UI/UX, dan multimedia gerak.",
        "en": "Creation of visual communication, brand identity, typography, illustration, UI/UX interaction design, and motion graphics."
      },
      "fokus": {
        "id": [
          "Branding & Identitas Visual",
          "Desain UI/UX & Interaksi",
          "Tipografi & Ilustrasi Digital",
          "Animasi & Motion Graphics"
        ],
        "en": [
          "Branding & Visual Identity",
          "UI/UX & Interaction Design",
          "Typography & Digital Illustration",
          "Animation & Motion Graphics"
        ]
      },
      "karir": {
        "id": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Ilustrator Profesional"
        ],
        "en": [
          "UI/UX Designer",
          "Creative Director",
          "Brand Identity Specialist",
          "Motion Designer",
          "Professional Illustrator"
        ]
      }
    }
  },
  {
    "id": "trisakti-arsitektur",
    "kode_ilustratif": "ILU-TRISAKTI-004",
    "nama_prodi": "Arsitektur",
    "nama_prodi_en": "Architecture",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "TRISAKTI",
    "ptn_nama": "Universitas Trisakti",
    "ptn_nama_en": "Trisakti University",
    "ptn_singkatan": "TRISAKTI",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://trisakti.ac.id",
    "ptn_spmb_url": "https://spmb.trisakti.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 80,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2030,
        "2022": 1920
      },
      "keketatan_persen": 3.72,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perancangan ruang, estetika bangunan, keberlanjutan lingkungan hidup, teknologi material, dan integrasi lanskap perkotaan.",
        "en": "Spatial design, building aesthetics, environmental sustainability, materials technology, and urban landscape integration."
      },
      "fokus": {
        "id": [
          "Studio Perancangan Arsitektur",
          "Teknologi Bangunan & Struktur",
          "Arsitektur Berkelanjutan (Green Building)",
          "Perencanaan Kawasan Perkotaan"
        ],
        "en": [
          "Architectural Design Studio",
          "Building & Structural Tech",
          "Sustainable / Green Building",
          "Urban Planning & Design"
        ]
      },
      "karir": {
        "id": [
          "Arsitek Perancang",
          "Urban Designer",
          "BIM Specialist",
          "Konsultan Bangunan Hijau",
          "Interior Architect"
        ],
        "en": [
          "Design Architect",
          "Urban Designer",
          "BIM Specialist",
          "Green Building Consultant",
          "Interior Architect"
        ]
      }
    }
  },
  {
    "id": "mercu-sistem-informasi",
    "kode_ilustratif": "ILU-MERCU-005",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "MERCU",
    "ptn_nama": "Universitas Mercu Buana",
    "ptn_nama_en": "Mercu Buana University",
    "ptn_singkatan": "MERCU",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0369A1",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://mercubuana.ac.id",
    "ptn_spmb_url": "https://pendaftaran.mercubuana.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 80,
      "peminat": 2150,
      "riwayat_peminat": {
        "2024": 2150,
        "2023": 2030,
        "2022": 1920
      },
      "keketatan_persen": 3.72,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "ums-ilmu-hukum",
    "kode_ilustratif": "ILU-UMS-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UMS",
    "ptn_nama": "Universitas Muhammadiyah Surakarta",
    "ptn_nama_en": "Muhammadiyah University of Surakarta",
    "ptn_singkatan": "UMS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ums.ac.id",
    "ptn_spmb_url": "https://pmb.ums.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 130,
      "peminat": 3480,
      "riwayat_peminat": {
        "2024": 3480,
        "2023": 3280,
        "2022": 3110
      },
      "keketatan_persen": 3.74,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.1
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "binus-ilmu-komunikasi",
    "kode_ilustratif": "ILU-BINUS-002",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "BINUS",
    "ptn_nama": "Bina Nusantara University",
    "ptn_nama_en": "Bina Nusantara University",
    "ptn_singkatan": "BINUS",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#EA580C",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://binus.ac.id",
    "ptn_spmb_url": "https://binus.ac.id/admissions",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 180,
      "peminat": 4780,
      "riwayat_peminat": {
        "2024": 4780,
        "2023": 4520,
        "2022": 4290
      },
      "keketatan_persen": 3.77,
      "rasio_persaingan": "1 : 27",
      "rasio_angka": 27,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "umy-ilmu-komunikasi",
    "kode_ilustratif": "ILU-UMY-004",
    "nama_prodi": "Ilmu Komunikasi",
    "nama_prodi_en": "Communication Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UMY",
    "ptn_nama": "Universitas Muhammadiyah Yogyakarta",
    "ptn_nama_en": "Muhammadiyah University of Yogyakarta",
    "ptn_singkatan": "UMY",
    "ptn_kota": "Bantul",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#CA8A04",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://umy.ac.id",
    "ptn_spmb_url": "https://admisi.umy.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 120,
      "peminat": 3180,
      "riwayat_peminat": {
        "2024": 3180,
        "2023": 3000,
        "2022": 2850
      },
      "keketatan_persen": 3.77,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Analisis dinamika pesan, media digital, jurnalisme investigatif, public relations strategis, periklanan, dan komunikasi massa kontemporer.",
        "en": "Analysis of message dynamics, digital media, investigative journalism, strategic PR, advertising, and contemporary mass communications."
      },
      "fokus": {
        "id": [
          "Hubungan Masyarakat (PR)",
          "Jurnalistik Multimedia",
          "Komunikasi Pemasaran Terpadu",
          "Produksi Media Digital"
        ],
        "en": [
          "Public Relations (PR)",
          "Multimedia Journalism",
          "Integrated Marketing Comm",
          "Digital Media Production"
        ]
      },
      "karir": {
        "id": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Jurnalis Investigasi"
        ],
        "en": [
          "Corporate PR Specialist",
          "Media Strategist",
          "Content Producer",
          "Brand Communications Lead",
          "Investigative Journalist"
        ]
      }
    }
  },
  {
    "id": "umy-hubungan-internasional",
    "kode_ilustratif": "ILU-UMY-005",
    "nama_prodi": "Hubungan Internasional",
    "nama_prodi_en": "International Relations",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UMY",
    "ptn_nama": "Universitas Muhammadiyah Yogyakarta",
    "ptn_nama_en": "Muhammadiyah University of Yogyakarta",
    "ptn_singkatan": "UMY",
    "ptn_kota": "Bantul",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#CA8A04",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://umy.ac.id",
    "ptn_spmb_url": "https://admisi.umy.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 130,
      "peminat": 3420,
      "riwayat_peminat": {
        "2024": 3420,
        "2023": 3230,
        "2022": 3060
      },
      "keketatan_persen": 3.8,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Kajian diplomasi global, negosiasi multilateral, keamanan regional, ekonomi politik internasional, dan resolusi konflik.",
        "en": "Study of global diplomacy, multilateral negotiations, regional security, international political economy, and conflict resolution."
      },
      "fokus": {
        "id": [
          "Diplomasi & Negosiasi",
          "Ekonomi Politik Global",
          "Keamanan Internasional",
          "Hukum & Organisasi Multilateral"
        ],
        "en": [
          "Diplomacy & Negotiation",
          "Global Political Economy",
          "International Security",
          "International Organizations & Law"
        ]
      },
      "karir": {
        "id": [
          "Diplomat Kementerian Luar Negeri",
          "Petugas Lembaga Internasional (UN/ASEAN)",
          "Risk & Intelligence Analyst",
          "Jurnalis Luar Negeri"
        ],
        "en": [
          "Foreign Service Diplomat",
          "UN/ASEAN International Officer",
          "Risk & Geopolitical Analyst",
          "Foreign Correspondent"
        ]
      }
    }
  },
  {
    "id": "binus-teknik-informatika",
    "kode_ilustratif": "ILU-BINUS-003",
    "nama_prodi": "Teknik Informatika",
    "nama_prodi_en": "Informatics / Computer Science",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "BINUS",
    "ptn_nama": "Bina Nusantara University",
    "ptn_nama_en": "Bina Nusantara University",
    "ptn_singkatan": "BINUS",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#EA580C",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://binus.ac.id",
    "ptn_spmb_url": "https://binus.ac.id/admissions",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 300,
      "peminat": 7850,
      "riwayat_peminat": {
        "2024": 7850,
        "2023": 7440,
        "2022": 7060
      },
      "keketatan_persen": 3.82,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.5
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Studi komputasi modern, algoritma, rekayasa perangkat lunak, kecerdasan buatan, dan arsitektur sistem informasi berskala besar.",
        "en": "Study of modern computing, algorithms, software engineering, artificial intelligence, and large-scale information systems architecture."
      },
      "fokus": {
        "id": [
          "Algoritma & Struktur Data",
          "Rekayasa Perangkat Lunak",
          "Machine Learning & AI",
          "Keamanan Siber & Jaringan"
        ],
        "en": [
          "Algorithms & Data Structures",
          "Software Engineering",
          "Machine Learning & AI",
          "Cybersecurity & Networks"
        ]
      },
      "karir": {
        "id": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ],
        "en": [
          "Software Engineer",
          "AI/ML Engineer",
          "Data Scientist",
          "Solutions Architect",
          "Cybersecurity Analyst"
        ]
      }
    }
  },
  {
    "id": "telkom-manajemen",
    "kode_ilustratif": "ILU-TELKOM-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "TELKOM",
    "ptn_nama": "Telkom University",
    "ptn_nama_en": "Telkom University",
    "ptn_singkatan": "TELKOM",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://telkomuniversity.ac.id",
    "ptn_spmb_url": "https://smb.telkomuniversity.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 200,
      "peminat": 5210,
      "riwayat_peminat": {
        "2024": 5210,
        "2023": 4930,
        "2022": 4680
      },
      "keketatan_persen": 3.84,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "ums-manajemen",
    "kode_ilustratif": "ILU-UMS-006",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UMS",
    "ptn_nama": "Universitas Muhammadiyah Surakarta",
    "ptn_nama_en": "Muhammadiyah University of Surakarta",
    "ptn_singkatan": "UMS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ums.ac.id",
    "ptn_spmb_url": "https://pmb.ums.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 150,
      "peminat": 3890,
      "riwayat_peminat": {
        "2024": 3890,
        "2023": 3670,
        "2022": 3490
      },
      "keketatan_persen": 3.86,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "telkom-sistem-informasi",
    "kode_ilustratif": "ILU-TELKOM-005",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "TELKOM",
    "ptn_nama": "Telkom University",
    "ptn_nama_en": "Telkom University",
    "ptn_singkatan": "TELKOM",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://telkomuniversity.ac.id",
    "ptn_spmb_url": "https://smb.telkomuniversity.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 160,
      "peminat": 4120,
      "riwayat_peminat": {
        "2024": 4120,
        "2023": 3890,
        "2022": 3690
      },
      "keketatan_persen": 3.88,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "trisakti-ilmu-hukum",
    "kode_ilustratif": "ILU-TRISAKTI-005",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "TRISAKTI",
    "ptn_nama": "Universitas Trisakti",
    "ptn_nama_en": "Trisakti University",
    "ptn_singkatan": "TRISAKTI",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://trisakti.ac.id",
    "ptn_spmb_url": "https://spmb.trisakti.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 160,
      "peminat": 4120,
      "riwayat_peminat": {
        "2024": 4120,
        "2023": 3890,
        "2022": 3690
      },
      "keketatan_persen": 3.88,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "trisakti-manajemen",
    "kode_ilustratif": "ILU-TRISAKTI-006",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "TRISAKTI",
    "ptn_nama": "Universitas Trisakti",
    "ptn_nama_en": "Trisakti University",
    "ptn_singkatan": "TRISAKTI",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://trisakti.ac.id",
    "ptn_spmb_url": "https://spmb.trisakti.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 170,
      "peminat": 4350,
      "riwayat_peminat": {
        "2024": 4350,
        "2023": 4110,
        "2022": 3900
      },
      "keketatan_persen": 3.91,
      "rasio_persaingan": "1 : 26",
      "rasio_angka": 26,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "umy-manajemen",
    "kode_ilustratif": "ILU-UMY-006",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UMY",
    "ptn_nama": "Universitas Muhammadiyah Yogyakarta",
    "ptn_nama_en": "Muhammadiyah University of Yogyakarta",
    "ptn_singkatan": "UMY",
    "ptn_kota": "Bantul",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#CA8A04",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://umy.ac.id",
    "ptn_spmb_url": "https://admisi.umy.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 150,
      "peminat": 3780,
      "riwayat_peminat": {
        "2024": 3780,
        "2023": 3570,
        "2022": 3390
      },
      "keketatan_persen": 3.97,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "uii-manajemen",
    "kode_ilustratif": "ILU-UII-005",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UII",
    "ptn_nama": "Universitas Islam Indonesia",
    "ptn_nama_en": "Universitas Islam Indonesia",
    "ptn_singkatan": "UII",
    "ptn_kota": "Sleman",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uii.ac.id",
    "ptn_spmb_url": "https://pmb.uii.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 160,
      "peminat": 3980,
      "riwayat_peminat": {
        "2024": 3980,
        "2023": 3760,
        "2022": 3570
      },
      "keketatan_persen": 4.02,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "uph-sistem-informasi",
    "kode_ilustratif": "ILU-UPH-005",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UPH",
    "ptn_nama": "Universitas Pelita Harapan",
    "ptn_nama_en": "Pelita Harapan University",
    "ptn_singkatan": "UPH",
    "ptn_kota": "Tangerang",
    "ptn_provinsi": "Banten",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uph.edu",
    "ptn_spmb_url": "https://admission.uph.edu",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 80,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1870,
        "2022": 1770
      },
      "keketatan_persen": 4.04,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "petra-teknik-sipil",
    "kode_ilustratif": "ILU-PETRA-005",
    "nama_prodi": "Teknik Sipil",
    "nama_prodi_en": "Civil Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "PETRA",
    "ptn_nama": "Universitas Kristen Petra",
    "ptn_nama_en": "Petra Christian University",
    "ptn_singkatan": "PETRA",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1E40AF",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://petra.ac.id",
    "ptn_spmb_url": "https://admission.petra.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 80,
      "peminat": 1980,
      "riwayat_peminat": {
        "2024": 1980,
        "2023": 1870,
        "2022": 1770
      },
      "keketatan_persen": 4.04,
      "rasio_persaingan": "1 : 25",
      "rasio_angka": 25,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.9
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perencanaan, perancangan struktur, konstruksi, dan pemeliharaan infrastruktur transportasi, jembatan, gedung, dan rekayasa air.",
        "en": "Planning, structural design, construction, and maintenance of transport infrastructure, bridges, buildings, and water engineering."
      },
      "fokus": {
        "id": [
          "Struktur Beton & Baja",
          "Geoteknik & Mekanika Tanah",
          "Manajemen Proyek Konstruksi",
          "Rekayasa Sumber Daya Air"
        ],
        "en": [
          "Concrete & Steel Structures",
          "Geotechnical & Soil Mechanics",
          "Construction Project Management",
          "Water Resources Engineering"
        ]
      },
      "karir": {
        "id": [
          "Structural Engineer",
          "Project Manager Konstruksi",
          "Geotechnical Specialist",
          "Konsultan Infrastruktur"
        ],
        "en": [
          "Structural Engineer",
          "Construction Project Manager",
          "Geotechnical Specialist",
          "Infrastructure Consultant"
        ]
      }
    }
  },
  {
    "id": "uii-ilmu-hukum",
    "kode_ilustratif": "ILU-UII-006",
    "nama_prodi": "Ilmu Hukum",
    "nama_prodi_en": "Law / Legal Studies",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UII",
    "ptn_nama": "Universitas Islam Indonesia",
    "ptn_nama_en": "Universitas Islam Indonesia",
    "ptn_singkatan": "UII",
    "ptn_kota": "Sleman",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uii.ac.id",
    "ptn_spmb_url": "https://pmb.uii.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 180,
      "peminat": 4350,
      "riwayat_peminat": {
        "2024": 4350,
        "2023": 4110,
        "2022": 3900
      },
      "keketatan_persen": 4.14,
      "rasio_persaingan": "1 : 24",
      "rasio_angka": 24,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.8
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Penguasaan sistem hukum nasional dan internasional, litigasi, kontrak bisnis, hukum perdata, pidana, dan tata negara.",
        "en": "Mastery of national and international legal systems, litigation, corporate contracts, civil, criminal, and constitutional law."
      },
      "fokus": {
        "id": [
          "Hukum Bisnis & Korporasi",
          "Hukum Pidana & Acara Pidana",
          "Hukum Perdata & Kontrak",
          "Hukum Tata Negara & HAM"
        ],
        "en": [
          "Business & Corporate Law",
          "Criminal Law & Procedure",
          "Civil & Contract Law",
          "Constitutional Law & Human Rights"
        ]
      },
      "karir": {
        "id": [
          "Corporate Legal Counsel",
          "Advokat / Pengacara",
          "Hakim & Jaksa",
          "Diplomat Hukum",
          "Konsultan Kebijakan Publik"
        ],
        "en": [
          "Corporate Legal Counsel",
          "Advocate / Lawyer",
          "Judge & Public Prosecutor",
          "Legal Diplomat",
          "Public Policy Consultant"
        ]
      }
    }
  },
  {
    "id": "telkom-teknik-industri",
    "kode_ilustratif": "ILU-TELKOM-006",
    "nama_prodi": "Teknik Industri",
    "nama_prodi_en": "Industrial Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "TELKOM",
    "ptn_nama": "Telkom University",
    "ptn_nama_en": "Telkom University",
    "ptn_singkatan": "TELKOM",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#DC2626",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://telkomuniversity.ac.id",
    "ptn_spmb_url": "https://smb.telkomuniversity.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 140,
      "peminat": 3350,
      "riwayat_peminat": {
        "2024": 3350,
        "2023": 3160,
        "2022": 3000
      },
      "keketatan_persen": 4.18,
      "rasio_persaingan": "1 : 24",
      "rasio_angka": 24,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.0
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Optimalisasi sistem terintegrasi yang melibatkan manusia, mesin, material, informasi, dan energi untuk efisiensi produksi maksimal.",
        "en": "Optimization of integrated systems involving people, machinery, materials, information, and energy for peak operational efficiency."
      },
      "fokus": {
        "id": [
          "Manajemen Rantai Pasok (SCM)",
          "Riset Operasi & Optimasi",
          "Ergonomi & Perancangan Kerja",
          "Pengendalian Kualitas (Six Sigma)"
        ],
        "en": [
          "Supply Chain Management",
          "Operations Research",
          "Ergonomics & Work Design",
          "Quality Control (Six Sigma)"
        ]
      },
      "karir": {
        "id": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ],
        "en": [
          "Supply Chain Manager",
          "Operations Research Analyst",
          "Industrial Plant Specialist",
          "Management Consultant"
        ]
      }
    }
  },
  {
    "id": "binus-manajemen",
    "kode_ilustratif": "ILU-BINUS-004",
    "nama_prodi": "Manajemen",
    "nama_prodi_en": "Management",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "BINUS",
    "ptn_nama": "Bina Nusantara University",
    "ptn_nama_en": "Bina Nusantara University",
    "ptn_singkatan": "BINUS",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#EA580C",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://binus.ac.id",
    "ptn_spmb_url": "https://binus.ac.id/admissions",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 260,
      "peminat": 6120,
      "riwayat_peminat": {
        "2024": 6120,
        "2023": 5790,
        "2022": 5490
      },
      "keketatan_persen": 4.25,
      "rasio_persaingan": "1 : 24",
      "rasio_angka": 24,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.7
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Strategi pengelolaan organisasi bisnis, pengambilan keputusan finansial, pemasaran digital, kepemimpinan tim, dan inovasi kewirausahaan.",
        "en": "Strategic management of business organizations, financial decision-making, digital marketing, leadership, and entrepreneurial innovation."
      },
      "fokus": {
        "id": [
          "Manajemen Keuangan Korporasi",
          "Manajemen Pemasaran Strategis",
          "Manajemen SDM & Kepemimpinan",
          "Manajemen Operasional"
        ],
        "en": [
          "Corporate Financial Management",
          "Strategic Marketing",
          "HR Management & Leadership",
          "Operational Management"
        ]
      },
      "karir": {
        "id": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ],
        "en": [
          "Management Consultant",
          "Brand Manager",
          "Financial Analyst",
          "Operations Manager",
          "Business Development Lead"
        ]
      }
    }
  },
  {
    "id": "binus-sistem-informasi",
    "kode_ilustratif": "ILU-BINUS-005",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "BINUS",
    "ptn_nama": "Bina Nusantara University",
    "ptn_nama_en": "Bina Nusantara University",
    "ptn_singkatan": "BINUS",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#EA580C",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://binus.ac.id",
    "ptn_spmb_url": "https://binus.ac.id/admissions",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 220,
      "peminat": 5120,
      "riwayat_peminat": {
        "2024": 5120,
        "2023": 4850,
        "2022": 4600
      },
      "keketatan_persen": 4.3,
      "rasio_persaingan": "1 : 23",
      "rasio_angka": 23,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 5.6
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "unpar-teknik-sipil",
    "kode_ilustratif": "ILU-UNPAR-005",
    "nama_prodi": "Teknik Sipil",
    "nama_prodi_en": "Civil Engineering",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNPAR",
    "ptn_nama": "Universitas Katolik Parahyangan",
    "ptn_nama_en": "Parahyangan Catholic University",
    "ptn_singkatan": "UNPAR",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0369A1",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpar.ac.id",
    "ptn_spmb_url": "https://pmb.unpar.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 100,
      "peminat": 2240,
      "riwayat_peminat": {
        "2024": 2240,
        "2023": 2110,
        "2022": 2000
      },
      "keketatan_persen": 4.46,
      "rasio_persaingan": "1 : 22",
      "rasio_angka": 22,
      "kategori": "Ketat",
      "kategori_en": "Competitive",
      "badge_class": "badge-ketat",
      "tren_pertumbuhan_persen": 6.2
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Perencanaan, perancangan struktur, konstruksi, dan pemeliharaan infrastruktur transportasi, jembatan, gedung, dan rekayasa air.",
        "en": "Planning, structural design, construction, and maintenance of transport infrastructure, bridges, buildings, and water engineering."
      },
      "fokus": {
        "id": [
          "Struktur Beton & Baja",
          "Geoteknik & Mekanika Tanah",
          "Manajemen Proyek Konstruksi",
          "Rekayasa Sumber Daya Air"
        ],
        "en": [
          "Concrete & Steel Structures",
          "Geotechnical & Soil Mechanics",
          "Construction Project Management",
          "Water Resources Engineering"
        ]
      },
      "karir": {
        "id": [
          "Structural Engineer",
          "Project Manager Konstruksi",
          "Geotechnical Specialist",
          "Konsultan Infrastruktur"
        ],
        "en": [
          "Structural Engineer",
          "Construction Project Manager",
          "Geotechnical Specialist",
          "Infrastructure Consultant"
        ]
      }
    }
  },
  {
    "id": "ums-akuntansi",
    "kode_ilustratif": "ILU-UMS-007",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UMS",
    "ptn_nama": "Universitas Muhammadiyah Surakarta",
    "ptn_nama_en": "Muhammadiyah University of Surakarta",
    "ptn_singkatan": "UMS",
    "ptn_kota": "Surakarta",
    "ptn_provinsi": "Jawa Tengah",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#2563EB",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://ums.ac.id",
    "ptn_spmb_url": "https://pmb.ums.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 110,
      "peminat": 1486,
      "riwayat_peminat": {
        "2024": 1486,
        "2023": 1396,
        "2022": 1322
      },
      "keketatan_persen": 7.4,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  },
  {
    "id": "usd-sistem-informasi",
    "kode_ilustratif": "ILU-USD-006",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "USD",
    "ptn_nama": "Universitas Sanata Dharma",
    "ptn_nama_en": "Sanata Dharma University",
    "ptn_singkatan": "USD",
    "ptn_kota": "Sleman / Yogyakarta",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#047857",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://usd.ac.id",
    "ptn_spmb_url": "https://pmb.usd.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 120,
      "peminat": 1621,
      "riwayat_peminat": {
        "2024": 1621,
        "2023": 1523,
        "2022": 1442
      },
      "keketatan_persen": 7.4,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "mercu-akuntansi",
    "kode_ilustratif": "ILU-MERCU-006",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "MERCU",
    "ptn_nama": "Universitas Mercu Buana",
    "ptn_nama_en": "Mercu Buana University",
    "ptn_singkatan": "MERCU",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0369A1",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://mercubuana.ac.id",
    "ptn_spmb_url": "https://pendaftaran.mercubuana.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 130,
      "peminat": 1756,
      "riwayat_peminat": {
        "2024": 1756,
        "2023": 1650,
        "2022": 1562
      },
      "keketatan_persen": 7.4,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  },
  {
    "id": "untar-sistem-informasi",
    "kode_ilustratif": "ILU-UNTAR-006",
    "nama_prodi": "Sistem Informasi",
    "nama_prodi_en": "Information Systems",
    "jenjang": "S1",
    "rumpun": "Saintek",
    "ptn_id": "UNTAR",
    "ptn_nama": "Universitas Tarumanagara",
    "ptn_nama_en": "Tarumanagara University",
    "ptn_singkatan": "UNTAR",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#B91C1C",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://untar.ac.id",
    "ptn_spmb_url": "https://admisi.untar.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 140,
      "peminat": 1891,
      "riwayat_peminat": {
        "2024": 1891,
        "2023": 1777,
        "2022": 1682
      },
      "keketatan_persen": 7.4,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Integrasi teknologi informasi dengan strategi bisnis, tata kelola TI perusahaan, rekayasa kebutuhan, dan analisis data bisnis.",
        "en": "Integration of information technology with business strategy, enterprise IT governance, requirements engineering, and business data analytics."
      },
      "fokus": {
        "id": [
          "Analisis & Perancangan Sistem",
          "Enterprise Resource Planning",
          "Manajemen Basis Data",
          "Business Intelligence"
        ],
        "en": [
          "Systems Analysis & Design",
          "Enterprise Resource Planning",
          "Database Management",
          "Business Intelligence"
        ]
      },
      "karir": {
        "id": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ],
        "en": [
          "Product Manager",
          "Business Analyst",
          "IT Consultant",
          "Database Administrator",
          "Enterprise Architect"
        ]
      }
    }
  },
  {
    "id": "petra-akuntansi",
    "kode_ilustratif": "ILU-PETRA-006",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "PETRA",
    "ptn_nama": "Universitas Kristen Petra",
    "ptn_nama_en": "Petra Christian University",
    "ptn_singkatan": "PETRA",
    "ptn_kota": "Surabaya",
    "ptn_provinsi": "Jawa Timur",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1E40AF",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://petra.ac.id",
    "ptn_spmb_url": "https://admission.petra.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 150,
      "peminat": 2027,
      "riwayat_peminat": {
        "2024": 2027,
        "2023": 1905,
        "2022": 1804
      },
      "keketatan_persen": 7.4,
      "rasio_persaingan": "1 : 14",
      "rasio_angka": 14,
      "kategori": "Sedang",
      "kategori_en": "Moderate",
      "badge_class": "badge-sedang",
      "tren_pertumbuhan_persen": 6.4
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  },
  {
    "id": "uii-akuntansi",
    "kode_ilustratif": "ILU-UII-007",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UII",
    "ptn_nama": "Universitas Islam Indonesia",
    "ptn_nama_en": "Universitas Islam Indonesia",
    "ptn_singkatan": "UII",
    "ptn_kota": "Sleman",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1D4ED8",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://uii.ac.id",
    "ptn_spmb_url": "https://pmb.uii.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 110,
      "peminat": 758,
      "riwayat_peminat": {
        "2024": 758,
        "2023": 720,
        "2022": 682
      },
      "keketatan_persen": 14.51,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  },
  {
    "id": "umy-akuntansi",
    "kode_ilustratif": "ILU-UMY-007",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UMY",
    "ptn_nama": "Universitas Muhammadiyah Yogyakarta",
    "ptn_nama_en": "Muhammadiyah University of Yogyakarta",
    "ptn_singkatan": "UMY",
    "ptn_kota": "Bantul",
    "ptn_provinsi": "D.I. Yogyakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#CA8A04",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://umy.ac.id",
    "ptn_spmb_url": "https://admisi.umy.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 120,
      "peminat": 827,
      "riwayat_peminat": {
        "2024": 827,
        "2023": 785,
        "2022": 744
      },
      "keketatan_persen": 14.51,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 5.4
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  },
  {
    "id": "atmajaya-akuntansi",
    "kode_ilustratif": "ILU-ATMAJAYA-006",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "ATMAJAYA",
    "ptn_nama": "Unika Atma Jaya",
    "ptn_nama_en": "Atma Jaya Catholic University of Indonesia",
    "ptn_singkatan": "ATMAJAYA",
    "ptn_kota": "Jakarta Selatan",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#1E3A8A",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://atmajaya.ac.id",
    "ptn_spmb_url": "https://pmb.atmajaya.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 130,
      "peminat": 896,
      "riwayat_peminat": {
        "2024": 896,
        "2023": 851,
        "2022": 806
      },
      "keketatan_persen": 14.51,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  },
  {
    "id": "trisakti-akuntansi",
    "kode_ilustratif": "ILU-TRISAKTI-007",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "TRISAKTI",
    "ptn_nama": "Universitas Trisakti",
    "ptn_nama_en": "Trisakti University",
    "ptn_singkatan": "TRISAKTI",
    "ptn_kota": "Jakarta Barat",
    "ptn_provinsi": "DKI Jakarta",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0284C7",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://trisakti.ac.id",
    "ptn_spmb_url": "https://spmb.trisakti.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 140,
      "peminat": 965,
      "riwayat_peminat": {
        "2024": 965,
        "2023": 916,
        "2022": 868
      },
      "keketatan_persen": 14.51,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  },
  {
    "id": "unpar-akuntansi",
    "kode_ilustratif": "ILU-UNPAR-006",
    "nama_prodi": "Akuntansi",
    "nama_prodi_en": "Accounting",
    "jenjang": "S1",
    "rumpun": "Soshum",
    "ptn_id": "UNPAR",
    "ptn_nama": "Universitas Katolik Parahyangan",
    "ptn_nama_en": "Parahyangan Catholic University",
    "ptn_singkatan": "UNPAR",
    "ptn_kota": "Bandung",
    "ptn_provinsi": "Jawa Barat",
    "ptn_wilayah": "Jawa",
    "ptn_tipe": "PTS",
    "ptn_warna": "#0369A1",
    "ptn_klaster": "PTS (ilustratif)",
    "ptn_akreditasi": "belum diverifikasi",
    "ptn_website": "https://unpar.ac.id",
    "ptn_spmb_url": "https://pmb.unpar.ac.id",
    "akreditasi_prodi": "belum diverifikasi",
    "data_status": "illustrative_benchmark_v1_prototype",
    "mandiri": {
      "daya_tampung": 150,
      "peminat": 1034,
      "riwayat_peminat": {
        "2024": 1034,
        "2023": 982,
        "2022": 930
      },
      "keketatan_persen": 14.51,
      "rasio_persaingan": "1 : 7",
      "rasio_angka": 7,
      "kategori": "Terbuka",
      "kategori_en": "Open",
      "badge_class": "badge-terbuka",
      "tren_pertumbuhan_persen": 5.3
    },
    "jalur": [
      "mandiri_ilustratif"
    ],
    "profil": {
      "deskripsi": {
        "id": "Pelaporan keuangan berstandar IFRS/PSAK, audit independen, akuntansi manajemen, perpajakan strategis, dan sistem informasi akuntansi.",
        "en": "Financial reporting adhering to IFRS standards, independent audit, management accounting, strategic tax, and accounting information systems."
      },
      "fokus": {
        "id": [
          "Akuntansi Keuangan & IFRS",
          "Auditing & Asurans",
          "Perpajakan Korporasi",
          "Akuntansi Manajemen & Biaya"
        ],
        "en": [
          "Financial Accounting & IFRS",
          "Auditing & Assurance",
          "Corporate Taxation",
          "Management & Cost Accounting"
        ]
      },
      "karir": {
        "id": [
          "Auditor Big Four",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Akuntan Publik (CPA)"
        ],
        "en": [
          "Big Four Auditor",
          "Financial Controller",
          "Tax Specialist",
          "Internal Auditor",
          "Certified Public Accountant"
        ]
      }
    }
  }
];
