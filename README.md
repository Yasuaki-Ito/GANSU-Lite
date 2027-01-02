# GANSU Lite — Quantum Chemistry in Your Browser

A client-side, zero-install quantum-chemistry playground that runs Hartree–Fock, DFT, post-HF, excited-state, gradient and Hessian calculations directly in your browser. Built with TypeScript + Vite, accelerated by WebAssembly (optionally SIMD).

**Live demo:** https://yasuaki-ito.github.io/GANSU-Lite/

**Paper:** Y. Ito, H. Fujii, S. Tsuji, K. Nakano, A. Kasagi, "GANSU lite: A zero-install, browser-based quantum chemistry platform," *SoftwareX* **36**, 103046 (2026). [doi:10.1016/j.softx.2026.103046](https://doi.org/10.1016/j.softx.2026.103046)

No server, no upload, no install — all computations run locally in JavaScript / WebAssembly.

## Features

- **SCF:** RHF / UHF / ROHF, RKS / UKS / ROKS
- **DFT functionals:**
  - LDA: SVWN
  - GGA: BLYP, PBE
  - meta-GGA: TPSS
  - Hybrid: B3LYP, PBE0
  - Range-separated hybrid: CAM-B3LYP, ωB97X-D (with its own D2 damping)
- **Dispersion:** Grimme D2, D3(BJ)-lite (Becke-Johnson rational damping with C8 term)
- **Post-HF:** MP2, MP3, CCSD (R / U / RO variants)
- **Excited states:** CIS, ADC(2), TDDFT-TDA, Full Casida (B-coupled RPA)
- **Derivatives:**
  - Analytic nuclear gradient — RHF / RKS (DFT)
  - Numerical Hessian via analytic gradient + TR-mode projection
  - Vibrational frequencies, IR intensities, thermochemistry
- **Geometry optimisation:** SD, CG (FR/PR/HS/DY), BFGS, DFP, SR1, GDIIS
- **Properties:** Mulliken / Löwdin charges, Wiberg bond orders, dipole moment, ⟨S²⟩, energy decomposition, Molden export
- **Basis sets:** STO-3G, 3-21G, 6-31G, cc-pVDZ, aug-cc-pVDZ, def2-SVP, def2-TZVP
- **d/f functions:** spherical (5d/7f) or Cartesian (6d/10f). By default each basis set follows its own
  convention — cc-pVXZ and def2 spherical, Pople and STO sets Cartesian — and the Calculator can override it
- **RI-J:** automatic for pure DFT (def2-universal-jkfit auxiliary basis; generated from the primary basis from Sc on)
- **Performance:** WebAssembly + SIMD acceleration, Web Worker for non-blocking UI

## Pages

Every page provides a **Theory selector** to switch between HF and the DFT functionals listed above.

| Page | Description |
|------|-------------|
| **Calculator** (`index.html`) | Full HF/DFT/post-HF analysis on any XYZ molecule |
| **PES Scan** (`optimize.html`) | 1-D potential-energy surface scans (stretch, bend, dihedral); RHF/UHF + DFT |
| **Walsh** (`walsh.html`) | Orbital energies vs. bend angle (e.g. why H₂O bends to 104.5°) |
| **Accuracy** (`accuracy.html`) | Compare HF + MP2 + MP3 + CCSD + DFT side-by-side |
| **Charges** (`charges.html`) | Mulliken/Löwdin atomic charges and dipole on the 3D structure |
| **Basis Set** (`convergence.html`) | Energy convergence vs. basis-set size (STO-3G → def2-TZVP) |
| **Geometry Opt.** (`geomopt.html`) | Interactive optimisation with 3D force arrows; HF + DFT |
| **Vibrations** (`freqanalysis.html`) | Frequencies, IR spectrum, thermochemistry; HF + DFT |

### Heavy-combination guards
- Iterative DFT pages (Geom Opt, Freq, PES Scan, Walsh, Basis Set) hide TPSS — its FD-based V_xc is too slow for many SCF runs.
- Basis Set page auto-skips def2-TZVP for DFT (~1 min per basis × molecule).
- Freq Analysis disables ≥4-atom scenarios for DFT (6N grad evals × DFT × big molecule = several minutes).
- PES Scan warns before starting DFT × UHF × ≥15 points.

## Validation

PySCF cross-check (17 cases; PySCF grid level 5, GANSU-Lite medium grid):

| Functional family | ΔE (vs PySCF) | ΔHOMO (vs PySCF) |
|-------------------|--------------:|-----------------:|
| SVWN, BLYP, PBE, B3LYP, PBE0, TPSS | < 0.01 mH (LiH: 0.11 mH) | < 0.01 eV |
| CAM-B3LYP, ωB97X-D (without the dispersion term) | < 0.05 mH | < 0.02 eV |

ωB97X-D is more sensitive to the integration grid than the others (HCl/STO-3G: 0.5 mH off with the
medium grid, 0.05 mH with the fine one); avoid the coarse grid for its forces and frequencies.

PBE, PBE0 and TPSS follow the published definitions (PW92 local correlation) and agree with libxc to
machine precision point by point.

TDDFT excitation energies (TDA and full Casida, singlet and triplet; lowest five states of H2O and
H2CO/6-31G, medium grid) agree with PySCF to about 0.001 eV for SVWN,
BLYP, PBE, PBE0, B3LYP and CAM-B3LYP, 0.002 eV for TPSS and 0.006 eV for ωB97X-D.

The PySCF reference set is closed-shell only. Spin-polarised correlation is checked
separately against libxc point by point (PBE, PBE0, TPSS, CAM-B3LYP, ωB97X-D),
and the TypeScript and WebAssembly kernels are checked against each other on
open-shell UKS runs.

## Performance

Hot paths are compiled to **WebAssembly (Rust)** with optional **SIMD** (`f64x2`). The runtime auto-detects SIMD support and loads the appropriate binary.

| Kernel | JS | WASM | WASM+SIMD |
|--------|:--:|:----:|:---------:|
| ERI (4-index 2-electron integrals) | ✔ | ✔ | ✔ |
| Fock matrix (RHF/UHF) | ✔ | ✔ | ✔ |
| MP2 / MP3 / CCSD (R/U/RO) | ✔ | ✔ | ✔ |
| RI-J / RI-K / RI-MP2 | ✔ | ✔ | ✔ |
| Nuclear gradient (2-electron + V_xc) | ✔ | ✔ | ✔ |
| Analytical Hessian (2-electron, RHF) | ✔ | ✔ | ✔ |
| CPHF (MO-ERI transform + CG solver) | ✔ | ✔ | ✔ |
| XC numerical integration (Becke grid) | ✔ | ✔ | ✔ |

The SCF pipeline (including post-HF) runs inside a **Web Worker** so the UI thread stays responsive.

## Privacy

GANSU Lite is fully client-side. **No data is sent anywhere** — no analytics, no server-side computation, no tracking. Open the browser DevTools network tab to verify: every calculation runs locally.

## Repository layout

This repository contains both the full source and the deployed build.

```
.
├── index.html, optimize.html, walsh.html, ...   Vite entry points (one per page)
├── validate.html           comparison with PySCF (dev server only, not published)
├── src/                    TypeScript sources
│   ├── core/               SCF driver, integrals, DFT (grid + functionals),
│   │                       post-HF (MP2/MP3/CCSD), gradients, Hessian, workers
│   ├── linalg/             eigensolver / linear algebra
│   ├── data/               element data, basis-set tables
│   └── ui/                 page controllers, 3D viewer, charts, i18n, styles
├── wasm-eri/               Rust crate compiled to WebAssembly
│   ├── Cargo.toml / Cargo.lock
│   ├── build-wasm.sh       builds both the plain and the SIMD binary
│   └── src/                ERI (MD/OS/Rys), Fock, MP2/MP3/CCSD, RI,
│                           gradient, Hessian, CPHF, XC integration, Boys
├── public/                 static assets copied verbatim into the build
│   ├── wasm/               pre-built .wasm binaries (committed)
│   ├── basis/              basis-set files (.gbs)
│   ├── xyz/                sample geometries
│   └── tests/              reference values for validation
├── docs/                   >>> BUILD OUTPUT — served by GitHub Pages <<<
├── package.json / package-lock.json
├── tsconfig.json
└── vite.config.ts
```

`docs/` is generated by `npm run build` and is committed only so that GitHub Pages
can serve it (Settings → Pages → *Deploy from a branch* → `main` / `/docs`).
**Do not edit `docs/` by hand** — edit `src/` and rebuild.

## Building from source

Requirements: **Node.js 20+** (tested on 24) and npm.
A Rust toolchain is needed *only* if you want to rebuild the WebAssembly kernels —
the pre-built `.wasm` binaries are committed under `public/wasm/`.

### 1. Web application

```bash
npm ci            # install exact dependency versions from package-lock.json
npm run dev       # dev server (http://localhost:5173/)
npm run build     # type-check (tsc -b) + bundle (vite build) -> docs/
# validation against PySCF: npm run dev, then http://localhost:5173/validate.html
npm run preview   # serve docs/ locally at http://localhost:4173/GANSU-Lite/
```

`vite.config.ts` sets `base` to `/GANSU-Lite/` for production builds (matching the
GitHub Pages URL) and `/` for the dev server. Override with the `VITE_BASE`
environment variable if you deploy under a different path:

```bash
VITE_BASE=/ npm run build
```

### 2. WebAssembly kernels (optional)

```bash
rustup target add wasm32-unknown-unknown
cargo install wasm-pack

cd wasm-eri
./build-wasm.sh   # -> ../public/wasm/wasm_eri_bg.wasm  (baseline)
                  # -> ../public/wasm/wasm_eri_simd_bg.wasm  (-C target-feature=+simd128)
```

The runtime feature-detects SIMD support and loads the appropriate binary.
After rebuilding the wasm, re-run `npm run build` so the new binaries are copied
into `docs/`.

### 3. Deployment

`docs/` is the published site. After `npm run build`, commit the regenerated
`docs/` together with your source changes and push to `main`; GitHub Pages picks
it up automatically.

## Citation

If you use GANSU Lite in your work, please cite:

> Yasuaki Ito, Haruto Fujii, Satoki Tsuji, Koji Nakano, Akihiko Kasagi.
> GANSU lite: A zero-install, browser-based quantum chemistry platform.
> *SoftwareX* **36**, 103046 (2026). https://doi.org/10.1016/j.softx.2026.103046

```bibtex
@article{ITO2026103046,
  title    = {{GANSU lite: A zero-install, browser-based quantum chemistry platform}},
  author   = {Yasuaki Ito and Haruto Fujii and Satoki Tsuji and Koji Nakano and Akihiko Kasagi},
  journal  = {SoftwareX},
  volume   = {36},
  pages    = {103046},
  year     = {2026},
  issn     = {2352-7110},
  doi      = {10.1016/j.softx.2026.103046},
  url      = {https://www.sciencedirect.com/science/article/pii/S2352711026005376},
}
```

## License

BSD 3-Clause License. See [LICENSE](LICENSE).

## Acknowledgements

- Reference values cross-checked against [PySCF](https://pyscf.org/).
- Auxiliary basis sets (cc-pVxZ-RIFIT) derived from PySCF's bundled Weigend / Hattig basis tables.
- Boys function tables derived from standard quantum-chemistry literature.

## Companion textbook

GANSU Lite is used in the exercises of a companion textbook: [日本語](https://yasuaki-ito.github.io/book/qcbook/) · [English](https://yasuaki-ito.github.io/book/en/qcbook/)
