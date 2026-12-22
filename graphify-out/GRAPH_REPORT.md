# Graph Report - wealthly-capital  (2026-12-18)

## Corpus Check
- 46 files · ~31,053 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 270 nodes · 522 edges · 16 communities (13 shown, 3 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `61498b8c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app/page.tsx
- package.json
- react
- Beranda.tsx
- compilerOptions
- Tombol.tsx
- Langkah per bagian
- LevelKeanggotaan.tsx
- Invest.tsx
- Jaringan.tsx
- Roadmap Frontend — Wealthly Capital
- Wealthly Capital — Frontend
- Roadmap Perbaikan — Wealthly Capital
- AGENTS.md
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `Tombol()` - 34 edges
2. `Ikon()` - 25 edges
3. `InvestApp()` - 24 edges
4. `apiFetch()` - 23 edges
5. `react` - 22 edges
6. `compilerOptions` - 16 edges
7. `KolomIsian()` - 11 edges
8. `Langkah per bagian` - 11 edges
9. `Roadmap Frontend — Wealthly Capital` - 11 edges
10. `lucide-react` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Langkah 2 — Beranda (dikerjakan, menunggu review)` --references--> `Tombol()`  [INFERRED]
  plan-desain.md → app/components/ui/Tombol.tsx
- `Fase 3 — Struktur dan kualitas (4–6 hari)` --references--> `apiFetch()`  [INFERRED]
  roadmap.md → app/lib/apiClient.ts
- `Kelompok B — Autentikasi dan data (butuh backend hidup untuk uji)` --references--> `apiFetch()`  [INFERRED]
  roadmap-frontend.md → app/lib/apiClient.ts
- `Kelompok C — Data pembayaran (butuh backend baru)` --references--> `apiFetch()`  [INFERRED]
  roadmap-frontend.md → app/lib/apiClient.ts
- `Kelompok D — Struktur (kerjakan setelah A dan B)` --references--> `apiFetch()`  [INFERRED]
  roadmap-frontend.md → app/lib/apiClient.ts

## Import Cycles
- None detected.

## Communities (16 total, 3 thin omitted)

### Community 45 - "app/page.tsx"
Cohesion: 0.13
Nodes (33): BottomNav(), AlertModal(), AlertModalProps, InvestConfirmModal(), InvestConfirmModalProps, InvestmentProduct, UserData, LogoutModal() (+25 more)

### Community 46 - "package.json"
Cohesion: 0.06
Nodes (33): eslintConfig, dependencies, lucide-react, next, react, react-dom, devDependencies, eslint (+25 more)

### Community 84 - "react"
Cohesion: 0.11
Nodes (21): API_BASE_URL, BottomNavProps, TAB, KolomIsian(), KolomIsianProps, PilihOpsi(), PilihOpsiProps, Merek() (+13 more)

### Community 103 - "Beranda.tsx"
Cohesion: 0.15
Nodes (19): BeritaModal(), BeritaModalProps, Berita, DAFTAR_BERITA, formatTanggal(), teksPencairan(), waktuRelatif(), Beranda() (+11 more)

### Community 169 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 177 - "Tombol.tsx"
Cohesion: 0.10
Nodes (20): GayaKategori, kategoriNotif(), NotifikasiItem, NotifikasiPanelProps, KONTAK_EMAIL, KONTAK_WHATSAPP, ProfileFormState, ProfileModalProps (+12 more)

### Community 211 - "Langkah per bagian"
Cohesion: 0.12
Nodes (15): Aturan kerja, Fondasi desain (dikerjakan sekali di awal), Keputusan (dari Anda), Langkah 1 — Login & Daftar ✅, Langkah 2 — Beranda (dikerjakan, menunggu review), Langkah 3 — Invest, Langkah 4 — Portofolio, Langkah 5 — Jaringan (+7 more)

### Community 229 - "LevelKeanggotaan.tsx"
Cohesion: 0.22
Nodes (13): DAFTAR_LEVEL, DataLevel, hitungKeanggotaan(), hitungProgres(), keAngka(), NamaLevel, ProgresSyarat, StatusKeanggotaan (+5 more)

### Community 283 - "Invest.tsx"
Cohesion: 0.22
Nodes (11): DetailProdukProps, Invest(), InvestProps, Kerangka(), LABEL_DURASI, PILIHAN_DURASI, Produk, Status (+3 more)

### Community 284 - "Jaringan.tsx"
Cohesion: 0.21
Nodes (12): Anggota, DataJaringan, Jaringan(), JaringanProps, KerangkaBaris(), keteranganAnggota(), KOMISI, PESAN_KOSONG (+4 more)

### Community 299 - "Roadmap Frontend — Wealthly Capital"
Cohesion: 0.17
Nodes (11): Daftar uji manual (E2), Di luar cakupan dokumen ini, Hasil uji manual (E2) — 14 Desember 2026, Keadaan awal (13 Des 2026), Kelompok A — Bug cepat (paling aman, ± 2 jam), Kelompok B — Autentikasi dan data (butuh backend hidup untuk uji), Kelompok C — Data pembayaran (butuh backend baru), Kelompok D — Struktur (kerjakan setelah A dan B) (+3 more)

### Community 353 - "Wealthly Capital — Frontend"
Cohesion: 0.20
Nodes (9): Aturan bisnis, Backend, Catatan, Halaman, Konfigurasi API, Menjalankan, Status keamanan, Teknologi (+1 more)

### Community 354 - "Roadmap Perbaikan — Wealthly Capital"
Cohesion: 0.20
Nodes (9): Fase 0 — Verifikasi backend — ✅ SELESAI (13 Des 2026), Fase 1 — Keamanan dan uang (3–5 hari), Fase 2 — Bug dan kebenaran (1–2 hari), Fase 3 — Struktur dan kualitas (4–6 hari), Fase 4 — Rilis (1–2 hari), Prinsip, Roadmap Perbaikan — Wealthly Capital, Temuan baru dari verifikasi backend (+1 more)

## Knowledge Gaps
- **6 isolated node(s):** `react-dom`, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom` (+1 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 150 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `LevelKeanggotaan.tsx`, `Beranda.tsx`, `app/page.tsx`, `package.json`, `Tombol.tsx`, `Invest.tsx`, `Jaringan.tsx`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Tombol()` (e.g. with `Langkah 2 — Beranda (dikerjakan, menunggu review)` and `Tambahan — Verifikasi pendaftaran (dipilih: C)`) actually correct?**
  _`Tombol()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `react-dom`, `@tailwindcss/postcss`, `@types/node` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `app/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1329268292682927 - nodes in this community are weakly interconnected._
- **Why does `apiFetch()` connect `app/page.tsx` to `Tombol.tsx`, `Roadmap Perbaikan — Wealthly Capital`, `Roadmap Frontend — Wealthly Capital`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `apiFetch()` (e.g. with `Fase 3 — Struktur dan kualitas (4–6 hari)` and `Kelompok B — Autentikasi dan data (butuh backend hidup untuk uji)`) actually correct?**
  _`apiFetch()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._