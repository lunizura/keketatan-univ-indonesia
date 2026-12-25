"""
End-to-end verification and validation test suite for Indonesian Top Universities Selectivity Platform.
Verifies dataset parity, institutional coverage (35 PTN + 15 PTS = 50 total), regional distribution,
metric mathematical formulas, UI element contracts in index.html, and strict zero-emoji compliance.
"""

import os
import json
import csv
import re
import unittest

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT_DIR, "data")
INDEX_HTML = os.path.join(ROOT_DIR, "index.html")
README_MD = os.path.join(ROOT_DIR, "README.md")


class TestDatasetIntegrity(unittest.TestCase):
    """Test data files in data/ directory for consistency and validity."""

    @classmethod
    def setUpClass(cls):
        # Load metadata
        with open(os.path.join(DATA_DIR, "metadata.json"), "r", encoding="utf-8") as f:
            cls.metadata = json.load(f)

        # Load JSON dataset
        with open(os.path.join(DATA_DIR, "ptn_keketatan.json"), "r", encoding="utf-8") as f:
            cls.dataset_json = json.load(f)

        # Load JS dataset
        with open(os.path.join(DATA_DIR, "ptn_keketatan.js"), "r", encoding="utf-8") as f:
            content = f.read()
            match_data = re.search(r"window\.PTN_KEKETATAN_DATA\s*=\s*(\[[\s\S]*?\]);", content)
            assert match_data is not None, "ptn_keketatan.js must define window.PTN_KEKETATAN_DATA"
            cls.dataset_js = json.loads(match_data.group(1))

            match_cat = re.search(r"window\.PTN_CATALOG\s*=\s*(\{[\s\S]*?\});", content)
            assert match_cat is not None, "ptn_keketatan.js must define window.PTN_CATALOG"
            cls.catalog_js = json.loads(match_cat.group(1))

        # Load CSV dataset
        with open(os.path.join(DATA_DIR, "ptn_keketatan.csv"), "r", encoding="utf-8") as f:
            reader = csv.DictReader(f)
            cls.dataset_csv = list(reader)

    def test_total_counts(self):
        """Verify total universities and programs match targets exactly."""
        self.assertEqual(self.metadata["total_universitas"], 50)
        self.assertEqual(self.metadata["total_ptn"], 35)
        self.assertEqual(self.metadata["total_pts"], 15)
        self.assertEqual(self.metadata["total_prodi"], 325)
        self.assertEqual(len(self.dataset_json), 325)
        self.assertEqual(len(self.dataset_js), 325)
        self.assertEqual(len(self.dataset_csv), 325)
        self.assertEqual(len(self.catalog_js), 50)

    def test_institutions_breakdown(self):
        """Verify distinct institutions, types, and regions across all programs."""
        campuses = {}
        regions = set()
        for item in self.dataset_json:
            ptn_id = item["ptn_id"]
            if ptn_id not in campuses:
                campuses[ptn_id] = {
                    "tipe": item["ptn_tipe"],
                    "wilayah": item["ptn_wilayah"],
                    "kota": item["ptn_kota"],
                    "nama": item["ptn_nama"]
                }
            regions.add(item["ptn_wilayah"])

        self.assertEqual(len(campuses), 50, "Must contain exactly 50 distinct campuses")
        ptn_count = sum(1 for c in campuses.values() if c["tipe"] == "PTN")
        pts_count = sum(1 for c in campuses.values() if c["tipe"] == "PTS")
        self.assertEqual(ptn_count, 35, "Must contain exactly 35 PTN")
        self.assertEqual(pts_count, 15, "Must contain exactly 15 PTS")

        expected_regions = {"Jawa", "Sumatera", "Kalimantan", "Sulawesi", "Bali-Nusa Tenggara"}
        self.assertEqual(regions, expected_regions, "Must cover all 5 designated Nusantara regions")

    def test_mathematical_metrics(self):
        """Verify selectivity rate and competition ratio formulas (ratio = round)."""
        for item in self.dataset_json:
            tracks = ["mandiri"] if item["ptn_tipe"] == "PTS" else ["snbp", "snbt"]
            for track in tracks:
                data = item[track]
                kuota = data["daya_tampung"]
                peminat = data["peminat"]
                keketatan = data["keketatan_persen"]
                rasio_str = data["rasio_persaingan"]

                self.assertGreater(kuota, 0, f"{item['id']} {track} kuota must be > 0")
                self.assertGreater(peminat, 0, f"{item['id']} {track} peminat must be > 0")

                expected_rate = round((kuota / peminat) * 100, 2)
                self.assertAlmostEqual(keketatan, expected_rate, places=2)

                expected_ratio_denom = round(peminat / kuota)
                self.assertEqual(rasio_str, f"1 : {expected_ratio_denom}")

    def test_program_profiles(self):
        """Verify qualitative bilingual profile fields exist and are non-empty."""
        for item in self.dataset_json:
            profil = item.get("profil", {})
            deskripsi = profil.get("deskripsi", {})
            self.assertTrue(len(deskripsi.get("id", "")) > 10, f"{item['id']} missing Indonesian description")
            self.assertTrue(len(deskripsi.get("en", "")) > 10, f"{item['id']} missing English description")

            fokus = profil.get("fokus", {})
            self.assertTrue(len(fokus.get("id", [])) >= 2, f"{item['id']} missing Indonesian focus")
            self.assertTrue(len(fokus.get("en", [])) >= 2, f"{item['id']} missing English focus")

            karir = profil.get("karir", {})
            self.assertTrue(len(karir.get("id", [])) >= 2, f"{item['id']} missing Indonesian career prospects")
            self.assertTrue(len(karir.get("en", [])) >= 2, f"{item['id']} missing English career prospects")

            tracks = ["mandiri"] if item["ptn_tipe"] == "PTS" else ["snbp", "snbt"]
            for track in tracks:
                riwayat = item[track].get("riwayat_peminat", {})
                self.assertIn("2024", riwayat)
                self.assertGreater(riwayat["2024"], 0)
                if item["id"] == "ipb-kedokteran":
                    # New program: fabricated 2022-2023 history must not return.
                    self.assertNotIn("2022", riwayat)
                    self.assertNotIn("2023", riwayat)


class TestUIElements(unittest.TestCase):
    """Test index.html contract and DOM element IDs for filters, modals, and simulators."""

    @classmethod
    def setUpClass(cls):
        with open(INDEX_HTML, "r", encoding="utf-8") as f:
            cls.html = f.read()

    def test_required_dom_ids(self):
        """Ensure all required element IDs for filtering and interactivity exist in HTML."""
        required_ids = [
            # Top Bar & Nav
            "announcement-text",
            "announcement-updated",
                        "nav-title",
            "nav-subtitle",
            # Hero Metrics
            "hero-pill",
            "hero-title",
            "hero-desc",
            "stat-ptn-val",
            "stat-prodi-val",
            "stat-extreme-val",
            # Navigation Tabs
            "tab-btn-leaderboard",
            "tab-btn-compare",
            "tab-btn-simulator",
            "tab-btn-directory",
            # Sections
            "section-leaderboard",
            "section-compare",
            "section-simulator",
            "section-directory",
            # Leaderboard Elements
            "lb-track-snbt",
            "lb-track-snbp",
            "lb-track-mandiri",
            "lb-tipe-select",
            "lb-wilayah-select",
            "lb-rumpun-select",
            "leaderboard-body",
            # Comparison Elements
            "compare-prodi-select",
            "comp-track-snbt",
            "comp-track-snbp",
            "comp-track-mandiri",
            "compare-results-container",
            # Simulator Elements
            "sim-p1-ptn",
            "sim-p1-prodi",
            "sim-p2-ptn",
            "sim-p2-prodi",
            "sim-track-snbt",
            "sim-track-snbp",
            "simulation-output-card",
            # Directory Elements
            "dir-search",
            "dir-wilayah-select",
            "dir-tipe-select",
            "dir-ptn-select",
            "dir-rumpun-select",
            "dir-grid-container",
            "dir-table-container",
            "dir-btn-reset",
            # Modal Dialog
            "prodi-modal",
            "modal-ptn-badge",
            "modal-tipe-badge",
            "modal-wilayah-badge",
            "modal-prodi-name",
            "modal-trend-bars",
            "modal-btn-spmb"
        ]
        for elem_id in required_ids:
            pattern = f'id="{elem_id}"'
            self.assertIn(pattern, self.html, f"Missing required DOM id: {elem_id}")

    def test_bilingual_dictionary_keys(self):
        """Ensure both ID and EN dictionaries contain essential translation keys."""
        for key in ["announcement_text", "nav_title", "hero_title", "tab_leaderboard", "tab_compare", "tab_simulator", "tab_directory"]:
            self.assertIn(f'{key}:', self.html, f"Missing translation key {key} in index.html I18N")


class TestHonestyAndSeparation(unittest.TestCase):
    """Illustrative-dataset honesty, PTS separation, canonical thresholds."""

    @classmethod
    def setUpClass(cls):
        with open(os.path.join(DATA_DIR, "ptn_keketatan.json"), encoding="utf-8") as f:
            cls.rows = json.load(f)
        with open(os.path.join(DATA_DIR, "metadata.json"), encoding="utf-8") as f:
            cls.metadata = json.load(f)
        with open(os.path.join(DATA_DIR, "selectivity_deciles.json"), encoding="utf-8") as f:
            cls.deciles = json.load(f)
        with open(INDEX_HTML, encoding="utf-8") as f:
            cls.html = f.read()
        with open(README_MD, encoding="utf-8") as f:
            cls.readme = f.read()

    def test_unique_illustrative_codes(self):
        codes = [r["kode_ilustratif"] for r in self.rows]
        self.assertEqual(len(codes), len(set(codes)), "kode_ilustratif must be unique")
        self.assertTrue(all(c.startswith("ILU-") for c in codes))
        self.assertTrue(all("kode_prodi" not in r for r in self.rows))

    def test_pts_separated_from_snbp_snbt(self):
        for r in self.rows:
            if r["ptn_tipe"] == "PTS":
                self.assertNotIn("snbp", r); self.assertNotIn("snbt", r)
                self.assertIn("mandiri", r)
            else:
                self.assertIn("snbp", r); self.assertIn("snbt", r); self.assertNotIn("mandiri", r)
        self.assertEqual(self.deciles["snbp"]["overall"]["sample_size"], 235)
        self.assertEqual(self.deciles["snbt"]["overall"]["sample_size"], 235)
        self.assertEqual(self.deciles["mandiri_pts_illustrative"]["overall"]["sample_size"], 90)

    def test_canonical_thresholds(self):
        def expected(pct):
            if pct < 2.50: return "Sangat Ketat"
            if pct <= 5.00: return "Ketat"
            if pct <= 10.00: return "Sedang"
            return "Terbuka"
        for r in self.rows:
            for track in (["mandiri"] if r["ptn_tipe"] == "PTS" else ["snbp", "snbt"]):
                d = r[track]
                self.assertEqual(d["kategori"], expected(d["keketatan_persen"]), r["id"])
        for surface in (self.html, self.readme):
            self.assertIn("2.50", surface)
            self.assertNotIn("Ekstrem (&lt; 1.5%)", surface)
            self.assertNotIn("lceil", surface)  # ratio is round, not ceil

    def test_no_official_dataset_claims(self):
        self.assertIn("Illustrative", self.metadata["title"])
        self.assertIn("bukan resmi", self.html)
        self.assertNotIn("Zero emojis policy enforced", self.html)
        self.assertNotIn("Basis Data Resmi", self.html)
        self.assertNotIn("Compiled from official figures", self.readme)
        self.assertTrue(all(r["akreditasi_prodi"] == "belum diverifikasi" for r in self.rows))

        # Cross-check generator & decile script parity
        import sys
        scripts_dir = os.path.join(ROOT_DIR, "scripts")
        if scripts_dir not in sys.path:
            sys.path.insert(0, scripts_dir)
        import build_ptn_dataset
        import export_selectivity_deciles
        self.assertEqual(build_ptn_dataset.build_dataset(), self.rows, "ptn_keketatan.json must match build_ptn_dataset.py output")
        self.assertEqual(export_selectivity_deciles.analyze_selectivity(self.rows), self.deciles, "selectivity_deciles.json must match export_selectivity_deciles.py output")

        with open(os.path.join(DATA_DIR, "ptn_keketatan.js"), encoding="utf-8") as f:
            js_content = f.read()
        meta_match = re.search(r"window\.KEKETATAN_METADATA\s*=\s*(\{[\s\S]*?\});", js_content)
        self.assertIsNotNone(meta_match)
        self.assertEqual(json.loads(meta_match.group(1)), self.metadata)

        # No unverified accreditation/unggul claims in program descriptions; Ilmu Komputer translated consistently.
        for r in self.rows:
            desc_id = r["profil"]["deskripsi"]["id"].lower()
            desc_en = r["profil"]["deskripsi"]["en"].lower()
            self.assertNotIn("unggul", desc_id, f"Unverified 'unggul' claim in {r['id']}")
            self.assertNotIn("accredited", desc_en, f"Unverified 'accredited' claim in {r['id']}")
            if r["nama_prodi"] == "Ilmu Komputer":
                self.assertEqual(r["nama_prodi_en"], "Computer Science", r["id"])

        # All simulator preset IDs must exist in dataset.
        row_ids = {r["id"] for r in self.rows}
        for preset_id in (
            "ui-kedokteran", "ugm-kedokteran", "itb-teknik-informatika", "its-sistem-informasi",
            "ugm-psikologi", "uns-ilmu-administrasi-publik", "ui-ilmu-komputer", "telkom-teknik-informatika", "umy-kedokteran",
        ):
            self.assertIn(preset_id, row_ids)

    def test_simulator_logic_guards(self):
        # Duplicate and inverted checks must precede any hybrid/balanced praise.
        self.assertLess(self.html.index("isDuplicate"), self.html.index("PTN (SNBP/SNBT) + PTS (Pendaftaran Terpisah)"))
        self.assertLess(self.html.index("isInverted"), self.html.index("PTN (SNBP/SNBT) + PTS (Pendaftaran Terpisah)"))
        self.assertIn("uns-ilmu-administrasi-publik", self.html)  # balanced preset, not inverted
        self.assertNotIn("ui-teknik-informatika", self.html)
        self.assertIn("ui-ilmu-komputer", self.html)
        self.assertIn("lintas provinsi", self.html)
        # Equal selectivity is not balanced: backup must be strictly looser (m2 > m1).
        self.assertIn("m2.keketatan_persen <= m1.keketatan_persen", self.html)
        self.assertIn("isEqualSelectivity", self.html)
        self.assertIn("isNotLooser", self.html)
        # PTS output card is labelled separate private admission, not Pilihan 2,
        # and never conflated with official PTN Seleksi Mandiri.
        self.assertIn("PTS (Pendaftaran Terpisah)", self.html)
        self.assertNotIn("Mandiri PTS", self.html)
        self.assertNotIn("mandiri PTS", self.html)
        self.assertIn("Seleksi Mandiri resmi adalah jalur PTN", self.html)
        self.assertIn("bukan Pilihan 2 SNBP/SNBT", self.html)
        # Probability language softened to illustrative ratio, not admission probability.
        self.assertNotIn("semakin kecil probabilitas lolos", self.readme)
        self.assertNotIn("pratinjau lama", self.readme)
        self.assertIn("bukan probabilitas lolos", self.readme)
        with open(os.path.join(ROOT_DIR, "docs", "guides", "portfolio_strategy.md"), encoding="utf-8") as f:
            portfolio = f.read()
        self.assertNotIn("tiga tingkatan probabilitas", portfolio)
        self.assertIn("bukan probabilitas lolos", portfolio)
        # Routing whitelist + lang handling + a11y + security hooks.
        self.assertIn("includes(tab)", self.html)
        self.assertIn("document.documentElement.lang", self.html)
        self.assertIn("debouncedRenderDirectory", self.html)
        self.assertIn('tabindex="0"', self.html)
        self.assertIn("escapeHtml(statusTitle)", self.html)
        self.assertIn("Math.max(1,", self.html)
        self.assertIn("if (!['snbt', 'snbp'].includes(track))", self.html)
        self.assertIn("if (view !== 'grid' && view !== 'table')", self.html)
        self.assertIn("if (event.target.closest && event.target.closest('a')) return;", self.html)
        self.assertIn("jika memilih 1 prodi, boleh di provinsi mana pun", self.html)
        self.assertNotIn("Kampus Terdaftar", self.html)
        self.assertNotIn("remain primarily Indonesian between Indonesian and English", self.readme)
        # Accessibility contracts
        for marker in (
            'role="tablist"', 'role="tab"', 'role="tabpanel"', 'aria-live="polite"',
            'aria-pressed=', 'for="compare-prodi-select"', 'for="sim-p1-ptn"', 'for="dir-search"',
            'aria-label="Filter tipe institusi pada peringkat"', '<h3 id="modal-sec-trend"',
            'lastFocusedElement',
        ):
            self.assertIn(marker, self.html, f"Missing accessibility marker: {marker}")
        # 2026-12-25 ConstructEd fix swarm: honest verdict wording.
        self.assertIn("Lebih Seimbang: Cadangan Lebih Longgar, Bukan Jaminan", self.html)
        self.assertNotIn("Jadi Jaring Pengaman", self.html)
        self.assertIn("selisihnya minimal 1 poin persentase", self.html)
        self.assertIn("bukan aman dan bukan jaminan lolos", self.html)
        # One choice is allowed on both tracks; no forced Pilihan 2 PTN.
        self.assertNotIn("tetap butuh", self.html)
        self.assertNotIn("harus memilih Pilihan 2", self.html)
        self.assertIn("Pilihan 2 PTN tidak wajib", self.html)
        # SNBP lockout + firm 2027 province rule, never suppressed in the
        # balanced case (extraNotes are pushed unconditionally).
        self.assertIn("lulus SNBP 2025, 2026, atau 2027 tidak dapat mendaftar UTBK-SNBT 2027", self.html)
        self.assertIn("Seleksi Mandiri PTN 2027 di PTN mana pun", self.html)
        self.assertIn("SNBP lintas provinsi (aturan 2027)", self.html)
        self.assertIn("recommendations.push(...extraNotes);", self.html)
        self.assertNotIn("if (!(m2.keketatan_persen > m1.keketatan_persen", self.html)
        # SNBT 2027 max-4 composition limits; simulator models 2 main choices.
        self.assertIn("Catatan SNBT 2027: maksimal 4 program studi PTN", self.html)
        self.assertIn("minimal 1 D3", self.html)
        self.assertIn("simulator ini memodelkan 2 pilihan utama", self.html)
        # Supporting subjects: at most 2, set by the PTN; no linearity claim.
        self.assertNotIn("linieritas", self.html)
        self.assertIn("mata pelajaran pendukung maksimal 2 dan ditetapkan oleh PTN", self.html)
        # Jargon expansions + Terbuka gloss on site.
        for gloss in (
            "Seleksi Nasional Berdasarkan Prestasi",
            "Seleksi Nasional Berdasarkan Tes",
            "perguruan tinggi negeri",
            "perguruan tinggi swasta",
            "bukan Universitas Terbuka",
        ):
            self.assertIn(gloss, self.html)
        # Measurable evaluation plan, still no real user testing.
        self.assertIn("12 siswa Kelas 12 / gap-year", self.html)
        self.assertIn("minimal 10 dari 12 siswa", self.html)
        self.assertIn("belum ada user testing", self.html)
        self.assertIn("12 Kelas 12 / gap-year students", self.readme)
        self.assertIn("at least 10 of 12 students", self.readme)
        # Unsupported-claim softening.
        self.assertNotIn("50 top universities", self.readme)
        self.assertNotIn("historical applicant trajectories", self.readme)
        self.assertNotIn("bridges that gap", self.readme)
        self.assertNotIn("Balanced competition", self.readme)


class TestMissBothEstimate(unittest.TestCase):
    """Rough miss-both estimate (1-p1)(1-p2) shown on every pair verdict."""

    @classmethod
    def setUpClass(cls):
        with open(INDEX_HTML, encoding="utf-8") as f:
            cls.html = f.read()

    @staticmethod
    def miss_both(p1_percent, p2_percent):
        # Mirror of estimateMissBothPercent() in index.html.
        return (1 - p1_percent / 100) * (1 - p2_percent / 100) * 100

    def test_miss_both_formula_and_caveats_present(self):
        self.assertIn("function estimateMissBothPercent(p1Percent, p2Percent)", self.html)
        self.assertIn("(1 - p1Percent / 100) * (1 - p2Percent / 100) * 100", self.html)
        self.assertIn("Estimasi kasar tidak lolos keduanya", self.html)
        self.assertIn("asumsi kedua hasil independen", self.html)
        self.assertIn("bukan peluang pribadi kamu: rasio keketatan ≠ probabilitas lolos", self.html)
        # Indonesian percent formatting (comma decimal separator).
        self.assertIn("replace('.', ',')", self.html)
        # Duplicate slots must not be treated as two independent chances.
        self.assertIn("bukan dua peluang terpisah", self.html)

    def test_miss_both_numeric_examples(self):
        # Default Lebih Seimbang preset (SNBT illustrative): 2.15% + 7.20%.
        self.assertAlmostEqual(self.miss_both(2.15, 7.20), 90.8048, places=4)
        self.assertEqual(f"{self.miss_both(2.15, 7.20):.1f}".replace(".", ","), "90,8")
        # Extreme pair, both Sangat Ketat: 1.00% + 2.00% -> 97.02% miss both.
        self.assertAlmostEqual(self.miss_both(1.00, 2.00), 97.02, places=4)
        # Looser backup lowers the estimate but never to a guarantee:
        # 2.00% + 20.00% -> 78.40% miss both.
        self.assertAlmostEqual(self.miss_both(2.00, 20.00), 78.40, places=4)
        self.assertGreater(self.miss_both(2.00, 20.00), 0)


class TestEmojiExclusion(unittest.TestCase):
    """Strictly verify zero emojis in codebase, data, and documentation."""

    def test_no_emojis_in_critical_files(self):
        files_to_check = [
            INDEX_HTML,
            README_MD,
            os.path.join(DATA_DIR, "metadata.json"),
            os.path.join(DATA_DIR, "ptn_keketatan.json"),
            os.path.join(DATA_DIR, "ptn_keketatan.js"),
            os.path.join(DATA_DIR, "ptn_keketatan.csv")
        ]
        for file_path in files_to_check:
            with open(file_path, "r", encoding="utf-8") as f:
                content = f.read()
            # Test for emoji characters (surrogate pairs / high code points above 0x1F000 or specific emoji ranges)
            emoji_chars = [c for c in content if ord(c) in range(0x1F300, 0x1FAFF) or ord(c) in range(0x2600, 0x27BF)]
            self.assertEqual(len(emoji_chars), 0, f"Emoji detected in {file_path}: {emoji_chars}")


if __name__ == "__main__":
    unittest.main()


class TestJudgeFixes(unittest.TestCase):
    def test_category_coverage_and_unique_ids(self):
        import json, collections, pathlib
        rows=json.loads(pathlib.Path('data/ptn_keketatan.json').read_text())
        self.assertEqual(len({r['id'] for r in rows}), len(rows))
        for track, exp in [('snbp',{'Sedang':14,'Terbuka':10}),('snbt',{'Sedang':10,'Terbuka':10}),('mandiri',{'Sedang':5,'Terbuka':5})]:
            c=collections.Counter(r[track]['kategori'] for r in rows if r.get(track))
            for k,v in exp.items(): self.assertEqual(c[k],v,(track,k))
    def test_no_apology_or_fake_claims(self):
        import pathlib; html=pathlib.Path('index.html').read_text()
        self.assertNotIn('hampir tidak ada prodi >5%',html)
        self.assertNotIn('Rasio Terbesar',html)
        self.assertIn('Simulasikan Pasangan Saya',html)
        self.assertIn('Rasio keketatan ≠ probabilitas lolos',html)

class TestReauditFixes(unittest.TestCase):
    def test_default_simulator_balanced_and_disclosure(self):
        import pathlib; html=pathlib.Path('index.html').read_text()
        self.assertIn("let currentTab = 'simulator'",html)
        self.assertIn('ugm-psikologi',html); self.assertIn('uns-ilmu-administrasi-publik',html)
        self.assertIn('Dibuat dengan bantuan AI',html)
        self.assertIn('Rencana Evaluasi (Belum Ada User Testing)',html)
        self.assertIn('BUKAN Pilihan 2 SNBP atau SNBT',html)
        self.assertIn('Perguruan Tinggi Indonesia',html)
    def test_loose_pool_diverse(self):
        import json,pathlib,collections
        rows=json.loads(pathlib.Path('data/ptn_keketatan.json').read_text())
        loose=[r for r in rows if r.get('snbt') and r['snbt']['keketatan_persen']>5]
        self.assertGreaterEqual(len({r['nama_prodi'] for r in loose}),15)
        self.assertEqual({r['rumpun'] for r in loose},{'Saintek','Soshum'})
