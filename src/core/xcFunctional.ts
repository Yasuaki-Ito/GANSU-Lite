/** Exchange-correlation functionals for DFT */

// Input/output for XC evaluation at a single grid point
export interface XCInput {
  rhoA: number;      // alpha density
  rhoB: number;      // beta density
  gammaAA?: number;  // |∇ρα|²  (GGA only)
  gammaBB?: number;  // |∇ρβ|²  (GGA only)
  gammaAB?: number;  // ∇ρα·∇ρβ (GGA only)
  tauA?: number;     // (1/2) Σ_i^occ |∇φ_iα|² (meta-GGA)
  tauB?: number;     // (1/2) Σ_i^occ |∇φ_iβ|² (meta-GGA)
}

export interface XCOutput {
  exc: number;       // energy density ε_xc(r)
  vrhoA: number;     // ∂ε/∂ρα
  vrhoB: number;     // ∂ε/∂ρβ
  vgammaAA?: number; // ∂ε/∂γAA (GGA)
  vgammaBB?: number; // ∂ε/∂γBB (GGA)
  vgammaAB?: number; // ∂ε/∂γAB (GGA)
  vtauA?: number;    // ∂ε/∂τα (meta-GGA, GKS treatment)
  vtauB?: number;    // ∂ε/∂τβ (meta-GGA, GKS treatment)
}

export type FunctionalType = 'LDA' | 'GGA' | 'meta-GGA' | 'hybrid';

/** Range-separation parameters for RSH functionals (e.g. CAM-B3LYP, ωB97X-D).
 *  HF-exchange fraction at distance r:  α + β · erf(ω r) */
export interface RangeSeparation {
  alpha: number;  // HF fraction at r → 0
  beta: number;   // additional HF at r → ∞ (so full HF at infinity is α + β)
  omega: number;  // range-separation parameter (Bohr⁻¹)
}

export interface XCFunctional {
  name: string;
  type: FunctionalType;
  exactExchangeFraction: number; // = α (HF fraction at r=0)
  rangeSeparation?: RangeSeparation; // present for RSH functionals
  evaluate(inp: XCInput): XCOutput;
}

// ── LDA: Slater exchange ──
// ε_x = -C_x * ρ^(1/3), C_x = (3/4)(3/π)^(1/3)
const CX = 0.75 * Math.pow(3 / Math.PI, 1 / 3); // ≈ 0.7386

function slaterExchange(rhoA: number, rhoB: number): XCOutput {
  const rho = rhoA + rhoB;
  if (rho < 1e-20) return { exc: 0, vrhoA: 0, vrhoB: 0 };
  // Spin-polarized: E_x = 2^(1/3) * C_x * (ρα^(4/3) + ρβ^(4/3))
  const fA = rhoA > 1e-20 ? Math.pow(rhoA, 1 / 3) : 0;
  const fB = rhoB > 1e-20 ? Math.pow(rhoB, 1 / 3) : 0;
  // Note: negative rho values are clamped at the integration level (xcIntegration.ts)
  const twoThird = Math.pow(2, 1 / 3);
  const exc = -twoThird * CX * (rhoA * fA + rhoB * fB) / rho;
  const vrhoA = rhoA > 1e-20 ? -(4 / 3) * twoThird * CX * fA : 0;
  const vrhoB = rhoB > 1e-20 ? -(4 / 3) * twoThird * CX * fB : 0;
  return { exc, vrhoA, vrhoB };
}

// ── LDA: VWN5 correlation ──
// Vosko-Wilk-Nusair parameterization V (1980)
function vwn5Correlation(rhoA: number, rhoB: number): XCOutput {
  const rho = rhoA + rhoB;
  if (rho < 1e-20) return { exc: 0, vrhoA: 0, vrhoB: 0 };

  const rs = Math.pow(3 / (4 * Math.PI * rho), 1 / 3);
  const zeta = (rhoA - rhoB) / rho;

  // VWN5 parameters (Hartree): A values are Ry/2 from original paper
  const A0 = 0.0310907, b0 = 3.72744, c0 = 12.9352, x00 = -0.10498;
  const A1 = 0.01554535, b1 = 7.06042, c1 = 18.0578, x01 = -0.32500;
  // Alpha_c parameters
  const Aa = -1 / (6 * Math.PI * Math.PI), ba = 1.13107, ca = 13.0045, x0a = -0.0047584;

  function vwnEps(A: number, b: number, c: number, x0: number, sqrtrs: number): { eps: number; deps: number } {
    const x = sqrtrs;
    const X = x * x + b * x + c;
    const X0 = x0 * x0 + b * x0 + c;
    const Q = Math.sqrt(4 * c - b * b);

    const eps = A * (
      Math.log(x * x / X) +
      2 * b / Q * Math.atan(Q / (2 * x + b)) -
      b * x0 / X0 * (
        Math.log((x - x0) * (x - x0) / X) +
        2 * (b + 2 * x0) / Q * Math.atan(Q / (2 * x + b))
      )
    );

    // Derivative: dε/d(rs) = dε/dx * dx/drs = dε/dx * 1/(2*sqrt(rs))
    //
    // For atan(Q/(2x+b)) the chain rule gives:
    //   d/dx[atan(Q/(2x+b))] = -2Q / ((2x+b)² + Q²) = -2Q / denom1
    // So d/dx[(2b/Q)·atan(...)] = (2b/Q)·(-2Q/denom1) = -4b/denom1  (the Q's cancel)
    // (Earlier code mistakenly carried an extra 1/Q factor, giving V_c errors of ~1e-3.)
    const dXdx = 2 * x + b;
    const denom1 = (2 * x + b) * (2 * x + b) + Q * Q;
    const depsdx = A * (
      2 / x - dXdx / X -
      4 * b / denom1 -
      b * x0 / X0 * (
        2 / (x - x0) - dXdx / X -
        4 * (b + 2 * x0) / denom1
      )
    );

    const deps = depsdx / (2 * sqrtrs); // dε/drs
    return { eps, deps };
  }

  const sqrtrs = Math.sqrt(rs);
  const { eps: ec0, deps: dec0 } = vwnEps(A0, b0, c0, x00, sqrtrs);
  const { eps: ec1, deps: dec1 } = vwnEps(A1, b1, c1, x01, sqrtrs);
  const { eps: ac, deps: dac } = vwnEps(Aa, ba, ca, x0a, sqrtrs);

  // f(ζ) spin-interpolation
  const fzeta_denom = 2 * (Math.pow(2, 1 / 3) - 1);
  const f = ((1 + zeta) > 1e-20 ? Math.pow(1 + zeta, 4 / 3) : 0) +
            ((1 - zeta) > 1e-20 ? Math.pow(1 - zeta, 4 / 3) : 0) - 2;
  const fz = f / fzeta_denom;
  // f''(0) = (8/9) / fzeta_denom = 1.709921... (raw d²/dζ² of the numerator is 8/9)
  const fpp0 = 8 / (9 * fzeta_denom); // f''(0)

  const exc = ec0 + ac * fz / fpp0 * (1 - zeta * zeta * zeta * zeta) +
              (ec1 - ec0) * fz * zeta * zeta * zeta * zeta;

  // dε_c/drs
  const dec_drs = dec0 + dac * fz / fpp0 * (1 - zeta * zeta * zeta * zeta) +
                  (dec1 - dec0) * fz * zeta * zeta * zeta * zeta;

  // df/dζ
  const dfz_A = (1 + zeta) > 1e-20 ? (4 / 3) * Math.pow(1 + zeta, 1 / 3) : 0;
  const dfz_B = (1 - zeta) > 1e-20 ? -(4 / 3) * Math.pow(1 - zeta, 1 / 3) : 0;
  const dfzdz = (dfz_A + dfz_B) / fzeta_denom;

  const dexc_dzeta = dfzdz * (ac / fpp0 * (1 - zeta * zeta * zeta * zeta) +
                     (ec1 - ec0) * zeta * zeta * zeta * zeta) +
                     fz * (-4 * ac / fpp0 * zeta * zeta * zeta +
                     4 * (ec1 - ec0) * zeta * zeta * zeta);

  // V_c = ε_c - rs/3 * dε_c/drs ± (dε_c/dζ) correction
  // dζ/dρα = (1 - ζ)/ρ, dζ/dρβ = -(1 + ζ)/ρ
  const vc_common = exc - rs / 3 * dec_drs;
  const vrhoA = vc_common + dexc_dzeta * (1 - zeta) / (rho > 1e-20 ? 1 : 0);
  const vrhoB = vc_common - dexc_dzeta * (1 + zeta) / (rho > 1e-20 ? 1 : 0);

  return { exc, vrhoA: rho > 1e-20 ? vrhoA : 0, vrhoB: rho > 1e-20 ? vrhoB : 0 };
}

// ── LDA: PW92 correlation ──
/** One interpolation function G(rs) of PW92 and its derivative. */
function pw92G(rs: number, A: number, a1: number, b1: number, b2: number, b3: number, b4: number): { g: number; dg: number } {
  const x = Math.sqrt(rs);
  const q = 2 * A * x * (b1 + x * (b2 + x * (b3 + x * b4)));
  const dq = A * (b1 / x + 2 * b2 + 3 * b3 * x + 4 * b4 * rs);
  const L = Math.log1p(1 / q);
  const p = -2 * A * (1 + a1 * rs);
  return { g: p * L, dg: -2 * A * a1 * L - p * dq / (q * (q + 1)) };
}

/** Perdew-Wang 1992 LDA correlation, energy per volume.
 *  PBE and TPSS use the constants with more digits, B97-type functionals the published ones. */
function pw92Correlation(rhoA: number, rhoB: number, moreDigits = false): { e: number; vA: number; vB: number } {
  const rho = rhoA + rhoB;
  if (rho < 1e-20) return { e: 0, vA: 0, vB: 0 };
  const rs = Math.cbrt(3 / (4 * Math.PI * rho));
  const z = (rhoA - rhoB) / rho;
  const c0 = pw92G(rs, moreDigits ? 0.0310907 : 0.031091, 0.21370, 7.5957, 3.5876, 1.6382, 0.49294);
  const c1 = pw92G(rs, moreDigits ? 0.01554535 : 0.015545, 0.20548, 14.1189, 6.1977, 3.3662, 0.62517);
  const mac = pw92G(rs, moreDigits ? 0.0168869 : 0.016887, 0.11125, 10.357, 3.6231, 0.88026, 0.49671); // -α_c
  const FZ20 = moreDigits ? 1.709920934161365617563962776245 : 1.709921;
  const p13 = Math.cbrt(1 + z), m13 = Math.cbrt(1 - z);
  const fDen = 2 * Math.cbrt(2) - 2;
  const f = ((1 + z) * p13 + (1 - z) * m13 - 2) / fDen;
  const df = (4 / 3) * (p13 - m13) / fDen;
  const z3 = z * z * z, z4 = z3 * z;
  const wa = f * (1 - z4) / FZ20;
  const eps = c0.g - mac.g * wa + (c1.g - c0.g) * f * z4;
  const dRs = c0.dg - mac.dg * wa + (c1.dg - c0.dg) * f * z4;
  const dZ = -mac.g * (df * (1 - z4) - 4 * f * z3) / FZ20 + (c1.g - c0.g) * (df * z4 + 4 * f * z3);
  const common = eps - rs * dRs / 3;
  return { e: rho * eps, vA: common + (1 - z) * dZ, vB: common - (1 + z) * dZ };
}

// ── GGA: B88 exchange ──
// ΔE_x^σ = -β ∫ ρ_σ^(4/3) x² / (1 + 6β x arcsinh(x)) dr
// where x = |∇ρ_σ| / ρ_σ^(4/3)
function b88Exchange(rhoA: number, rhoB: number,
                     gammaAA: number, gammaBB: number): XCOutput {
  const slater = slaterExchange(rhoA, rhoB);
  const a = b88Correction(rhoA, gammaAA);
  const b = b88Correction(rhoB, gammaBB);
  const rho = rhoA + rhoB;
  return {
    exc: rho > 1e-20 ? (slater.exc * rho + a.e + b.e) / rho : 0,
    vrhoA: slater.vrhoA + a.vrho,
    vrhoB: slater.vrhoB + b.vrho,
    vgammaAA: a.vgamma,
    vgammaBB: b.vgamma,
    vgammaAB: 0,
  };
}

/** B88 gradient correction of one spin (energy per volume) and its derivatives. */
function b88Correction(rho: number, gamma: number): { e: number; vrho: number; vgamma: number } {
  if (rho < 1e-20) return { e: 0, vrho: 0, vgamma: 0 };
  const beta = 0.0042;
  const r13 = Math.cbrt(rho);
  const r43 = rho * r13;
  const x = Math.sqrt(Math.max(0, gamma)) / r43;
  const ash = Math.asinh(x);
  const D = 1 + 6 * beta * x * ash;
  const dD = 6 * beta * (ash + x / Math.sqrt(1 + x * x));
  const g = -beta * x * x / D;                     // e = ρ^(4/3) g(x)
  const dgOverX = -beta * (2 * D - x * dD) / (D * D); // g'(x) / x, finite at x = 0
  return {
    e: r43 * g,
    vrho: (4 / 3) * r13 * (g - x * x * dgOverX),
    vgamma: dgOverX / (2 * r43),
  };
}

// ── GGA: LYP correlation ──
// The energy per volume is linear in the gammas: e = t1 + t4 + cAA γAA + cBB γBB + cAB γAB
function lypCorrelation(rhoA: number, rhoB: number,
                        gammaAA: number, gammaBB: number, gammaAB: number): XCOutput {
  const rho = rhoA + rhoB;
  if (rho < 1e-20) return { exc: 0, vrhoA: 0, vrhoB: 0, vgammaAA: 0, vgammaBB: 0, vgammaAB: 0 };

  const a = 0.04918, b = 0.132, c = 0.2533, d = 0.349;
  const CF = 0.3 * Math.pow(3 * Math.PI * Math.PI, 2 / 3);
  const CFs = Math.pow(2, 11 / 3) * CF; // spin-scaled Thomas-Fermi

  const q = 1 / Math.cbrt(rho);
  const den = 1 + d * q;
  const omega = Math.exp(-c * q) / den * Math.pow(rho, -11 / 3);
  const delta = c * q + d * q / den;
  const dlnOmega = (delta - 11) / (3 * rho);                 // ω'/ω
  const dDelta = -q / (3 * rho) * (c + d / (den * den));     // δ'
  const abw = a * b * omega;
  const ab = rhoA * rhoB;

  const t1 = -4 * a * ab / (rho * den);
  const dlnT1 = -1 / rho + d * q / (3 * rho * den);
  const rA53 = Math.pow(rhoA, 5 / 3), rB53 = Math.pow(rhoB, 5 / 3);
  const S = rA53 * rhoA + rB53 * rhoB;
  const t4 = -abw * CFs * ab * S;

  // Coefficient of the gamma of the spin with density r (the other one has density s)
  const coef = (r: number, s: number) => {
    const k = 1 / 9 - delta / 3 + (11 - delta) / 9 * r / rho;
    const dk = -dDelta / 3 - dDelta / 9 * r / rho;
    const v = -abw * (r * s * k - s * s);
    return {
      v,
      dr: dlnOmega * v - abw * (s * k + r * s * (dk + (11 - delta) / 9 * s / (rho * rho))),
      ds: dlnOmega * v - abw * (r * k + r * s * (dk - (11 - delta) / 9 * r / (rho * rho)) - 2 * s),
    };
  };
  const cA = coef(rhoA, rhoB), cB = coef(rhoB, rhoA);
  const cAB = -abw * (ab * (47 - 7 * delta) / 9 - (4 / 3) * rho * rho);
  const dcAB = (s: number) =>
    dlnOmega * cAB - abw * (s * (47 - 7 * delta) / 9 - ab * 7 * dDelta / 9 - (8 / 3) * rho);

  return {
    exc: (t1 + t4 + cA.v * gammaAA + cB.v * gammaBB + cAB * gammaAB) / rho,
    vrhoA: -4 * a * rhoB / (rho * den) + t1 * dlnT1
      + dlnOmega * t4 - abw * CFs * (rhoB * S + ab * (8 / 3) * rA53)
      + cA.dr * gammaAA + cB.ds * gammaBB + dcAB(rhoB) * gammaAB,
    vrhoB: -4 * a * rhoA / (rho * den) + t1 * dlnT1
      + dlnOmega * t4 - abw * CFs * (rhoA * S + ab * (8 / 3) * rB53)
      + cA.ds * gammaAA + cB.dr * gammaBB + dcAB(rhoA) * gammaAB,
    vgammaAA: cA.v, vgammaBB: cB.v, vgammaAB: cAB,
  };
}

// ── PBE exchange ──
function pbeExchange(rhoA: number, rhoB: number,
                     gammaAA: number, gammaBB: number): XCOutput {
  const slater = slaterExchange(rhoA, rhoB);
  const a = pbeExchangeCorrection(rhoA, gammaAA);
  const b = pbeExchangeCorrection(rhoB, gammaBB);
  const rho = rhoA + rhoB;
  return {
    exc: rho > 1e-20 ? (slater.exc * rho + a.e + b.e) / rho : 0,
    vrhoA: slater.vrhoA + a.vrho,
    vrhoB: slater.vrhoB + b.vrho,
    vgammaAA: a.vgamma,
    vgammaBB: b.vgamma,
    vgammaAB: 0,
  };
}

/** PBE gradient correction to the exchange of one spin (energy per volume) and its derivatives. */
function pbeExchangeCorrection(rho: number, gamma: number): { e: number; vrho: number; vgamma: number } {
  if (rho < 1e-20) return { e: 0, vrho: 0, vgamma: 0 };
  const kappa = 0.8040, mu = 0.2195149727645171;
  const r13 = Math.cbrt(rho);
  const pref = -Math.pow(2, 1 / 3) * CX * rho * r13;
  const kf = Math.cbrt(6 * Math.PI * Math.PI) * r13;
  const s2PerGamma = 1 / (4 * rho * rho * kf * kf);
  const s2 = gamma * s2PerGamma;
  const den = 1 + mu * s2 / kappa;
  const F1 = mu * s2 / den;          // F_x - 1
  const dF = mu / (den * den);       // dF_x / ds²
  return {
    e: pref * F1,
    vrho: pref / rho * ((4 / 3) * F1 - (8 / 3) * s2 * dF),
    vgamma: pref * dF * s2PerGamma,
  };
}

// ── PBE correlation ──
function pbeCorrelation(rhoA: number, rhoB: number,
                        gammaAA: number, gammaBB: number, gammaAB: number): XCOutput {
  // PBE correlation on top of PW92: e = ρ (ε + H), H = γ φ³ ln(1 + (β/γ) T),
  // T = t² (1 + y) / (1 + y + y²), y = A t²
  const rho = rhoA + rhoB;
  if (rho < 1e-20) return { exc: 0, vrhoA: 0, vrhoB: 0, vgammaAA: 0, vgammaBB: 0, vgammaAB: 0 };
  const pw = pw92Correlation(rhoA, rhoB, true);
  const eps = pw.e / rho;

  const beta = 0.06672455060314922;
  const gamma = 0.031090690869654895;
  const bg = beta / gamma;

  const zeta = (rhoA - rhoB) / rho;
  const zp = 1 + zeta, zm = 1 - zeta;
  const zp13 = zp > 1e-10 ? Math.cbrt(zp) : 0, zm13 = zm > 1e-10 ? Math.cbrt(zm) : 0;
  const phi = 0.5 * (zp13 * zp13 + zm13 * zm13);
  // dφ/dζ; a term is dropped where its spin is empty (it diverges there), as libxc does
  const dphi = ((zp13 > 0 ? 1 / zp13 : 0) - (zm13 > 0 ? 1 / zm13 : 0)) / 3;
  const gphi3 = gamma * phi * phi * phi;
  const ks2 = 4 * Math.cbrt(3 * Math.PI * Math.PI * rho) / Math.PI;
  const t2PerGamma = 1 / (4 * phi * phi * ks2 * rho * rho);
  const t2 = Math.max(0, gammaAA + gammaBB + 2 * gammaAB) * t2PerGamma;

  // PBE (1996) eq. 8: the exponent is -eps_c^unif / (gamma * phi^3). Dropping phi^3 is
  // invisible for closed shells (phi = 1) but over-binds every spin-polarised density.
  const u = -eps / gphi3;
  const em1 = Math.expm1(u) || 1e-30;
  const A = bg / em1;
  const y = A * t2;
  const den = 1 + y + y * y;
  const T = t2 * (1 + y) / den;
  const H = gphi3 * Math.log1p(bg * T);

  const dH_dT = beta * phi * phi * phi / (1 + bg * T);
  const dT_dt2 = (1 + 2 * y) / (den * den);
  const dT_dA = -t2 * t2 * y * (2 + y) / (den * den);
  const dA_du = -A * (1 + 1 / em1);                          // u = -ε / (γ φ³)
  const dH_du = dH_dT * dT_dA * dA_du;
  const dH_dphi = 3 * H / phi - dH_dT * dT_dt2 * 2 * t2 / phi - 3 * u / phi * dH_du;
  // ρ ∂H/∂ρσ: t² ∝ ρ^(-7/3) at fixed ζ; ρ ∂ε/∂ρσ = v - ε; ρ ∂ζ/∂ρα = 1 - ζ, ρ ∂ζ/∂ρβ = -(1 + ζ)
  const common = H - dH_dT * dT_dt2 * (7 / 3) * t2;
  const vH = (v: number, dz: number) => common - dH_du * (v - eps) / gphi3 + dH_dphi * dphi * dz;
  const vg = rho * dH_dT * dT_dt2 * t2PerGamma;

  return {
    exc: eps + H,
    vrhoA: pw.vA + vH(pw.vA, zm),
    vrhoB: pw.vB + vH(pw.vB, -zp),
    vgammaAA: vg, vgammaBB: vg, vgammaAB: 2 * vg,
  };
}

// ── Functional constructors ──

function makeSVWN(): XCFunctional {
  return {
    name: 'SVWN',
    type: 'LDA',
    exactExchangeFraction: 0,
    evaluate(inp: XCInput): XCOutput {
      const ex = slaterExchange(inp.rhoA, inp.rhoB);
      const ec = vwn5Correlation(inp.rhoA, inp.rhoB);
      return {
        exc: ex.exc + ec.exc,
        vrhoA: ex.vrhoA + ec.vrhoA,
        vrhoB: ex.vrhoB + ec.vrhoB,
      };
    },
  };
}

function makeBLYP(): XCFunctional {
  return {
    name: 'BLYP',
    type: 'GGA',
    exactExchangeFraction: 0,
    evaluate(inp: XCInput): XCOutput {
      const ex = b88Exchange(inp.rhoA, inp.rhoB, inp.gammaAA ?? 0, inp.gammaBB ?? 0);
      const ec = lypCorrelation(inp.rhoA, inp.rhoB, inp.gammaAA ?? 0, inp.gammaBB ?? 0, inp.gammaAB ?? 0);
      return {
        exc: ex.exc + ec.exc,
        vrhoA: ex.vrhoA + ec.vrhoA,
        vrhoB: ex.vrhoB + ec.vrhoB,
        vgammaAA: (ex.vgammaAA ?? 0) + (ec.vgammaAA ?? 0),
        vgammaBB: (ex.vgammaBB ?? 0) + (ec.vgammaBB ?? 0),
        vgammaAB: (ex.vgammaAB ?? 0) + (ec.vgammaAB ?? 0),
      };
    },
  };
}

function makePBE(): XCFunctional {
  return {
    name: 'PBE',
    type: 'GGA',
    exactExchangeFraction: 0,
    evaluate(inp: XCInput): XCOutput {
      const ex = pbeExchange(inp.rhoA, inp.rhoB, inp.gammaAA ?? 0, inp.gammaBB ?? 0);
      const ec = pbeCorrelation(inp.rhoA, inp.rhoB, inp.gammaAA ?? 0, inp.gammaBB ?? 0, inp.gammaAB ?? 0);
      return {
        exc: ex.exc + ec.exc,
        vrhoA: ex.vrhoA + ec.vrhoA,
        vrhoB: ex.vrhoB + ec.vrhoB,
        vgammaAA: (ex.vgammaAA ?? 0) + (ec.vgammaAA ?? 0),
        vgammaBB: (ex.vgammaBB ?? 0) + (ec.vgammaBB ?? 0),
        vgammaAB: (ex.vgammaAB ?? 0) + (ec.vgammaAB ?? 0),
      };
    },
  };
}

function makePBE0(): XCFunctional {
  // E_xc^PBE0 = 0.25 E_x^HF + 0.75 E_x^PBE + E_c^PBE
  return {
    name: 'PBE0',
    type: 'hybrid',
    exactExchangeFraction: 0.25,
    evaluate(inp: XCInput): XCOutput {
      const ax = 0.75; // PBE exchange fraction (0.25 HF replaces the rest)
      const gAA = inp.gammaAA ?? 0, gBB = inp.gammaBB ?? 0, gAB = inp.gammaAB ?? 0;
      const ex = pbeExchange(inp.rhoA, inp.rhoB, gAA, gBB);
      const ec = pbeCorrelation(inp.rhoA, inp.rhoB, gAA, gBB, gAB);
      return {
        exc: ax * ex.exc + ec.exc,
        vrhoA: ax * ex.vrhoA + ec.vrhoA,
        vrhoB: ax * ex.vrhoB + ec.vrhoB,
        vgammaAA: ax * (ex.vgammaAA ?? 0) + (ec.vgammaAA ?? 0),
        vgammaBB: ax * (ex.vgammaBB ?? 0) + (ec.vgammaBB ?? 0),
        vgammaAB: ax * (ex.vgammaAB ?? 0) + (ec.vgammaAB ?? 0),
      };
    },
  };
}

// ── TPSS meta-GGA (Tao, Perdew, Staroverov, Scuseria, PRL 91, 146401, 2003) ──

/** (3π²)^(2/3) */
const K_TF = Math.pow(3 * Math.PI * Math.PI, 2 / 3);

/** TPSS exchange of one spin, -2^(1/3) C_x ρσ^(4/3) F_x(p, z, α) with the arguments of the
 *  polarised reference (2ρσ): energy per volume and derivatives. */
function tpssExchange(rho: number, gamma: number, tau: number): { e: number; vrho: number; vgamma: number; vtau: number } {
  if (rho < 1e-20) return { e: 0, vrho: 0, vgamma: 0, vtau: 0 };
  const KAPPA = 0.804, MU = 0.21951, b = 0.40, c = 1.59096, e = 1.537;
  const sqrtE = Math.sqrt(e);

  const rho53 = Math.pow(2 * rho, 5 / 3);
  const pPerGamma = 1 / (K_TF * rho53 * 2 * rho);
  const p = gamma * pPerGamma;                                 // s²
  const tauUnif = 0.3 * K_TF * rho53;
  const z = tau > 0 ? gamma / (8 * rho * tau) : 0;             // τ_W/τ
  const alpha = (2 * tau - gamma / (4 * rho)) / tauUnif;

  const S2 = 1 + b * alpha * (alpha - 1);                      // at least 0.9
  const S = Math.sqrt(S2);
  const qb = (9 / 20) * (alpha - 1) / S + (2 / 3) * p;
  const dqb_dalpha = (9 / 20) * (1 - b * (alpha - 1) * (2 * alpha - 1) / (2 * S2)) / S;

  const z2 = z * z, onePz2 = 1 + z2;
  const c1 = 10 / 81 + c * z2 / (onePz2 * onePz2);
  const dc1_dz = 2 * c * z * (1 - z2) / (onePz2 * onePz2 * onePz2);
  const Q = Math.sqrt(0.18 * z2 + 0.5 * p * p);
  const c4 = (10 / 81) * (10 / 81) / KAPPA;
  const c5 = 2 * sqrtE * (10 / 81) * 0.36;
  const num = c1 * p + (146 / 2025) * qb * qb - (73 / 405) * qb * Q + c4 * p * p + c5 * z2 + e * MU * p * p * p;
  const dnum_dqb = (292 / 2025) * qb - (73 / 405) * Q;
  const dnum_dp = c1 + dnum_dqb * (2 / 3) - (Q > 0 ? (73 / 405) * qb * 0.5 * p / Q : 0) + 2 * c4 * p + 3 * e * MU * p * p;
  const dnum_dz = dc1_dz * p - (Q > 0 ? (73 / 405) * qb * 0.18 * z / Q : 0) + 2 * c5 * z;

  const D = 1 + sqrtE * p;
  const x = num / (D * D);
  const q = 1 + x / KAPPA;
  const F = 1 + KAPPA - KAPPA / q;
  const dF = 1 / (q * q * D * D);                              // dF/d(num)
  const Fp = dF * (dnum_dp - 2 * sqrtE * num / D);
  const Fz = dF * dnum_dz;
  const Falpha = dF * dnum_dqb * dqb_dalpha;

  const r13 = Math.cbrt(rho);
  const ex = -Math.pow(2, 1 / 3) * CX * rho * r13;             // LDA
  return {
    e: ex * F,
    vrho: ex * ((4 / 3) * F - (8 / 3) * p * Fp - z * Fz + (gamma / (4 * rho * tauUnif) - (5 / 3) * alpha) * Falpha) / rho,
    vgamma: ex * (Fp * pPerGamma + (tau > 0 ? Fz / (8 * rho * tau) : 0) - Falpha / (4 * rho * tauUnif)),
    vtau: ex * ((tau > 0 ? -z * Fz / tau : 0) + 2 * Falpha / tauUnif),
  };
}

/** TPSS correlation (Tao-Perdew-Staroverov-Scuseria 2003, Eqs. 11-14), energy per volume:
 *
 *   e = P (1 + d P R³/ρ),  P = E (1 + C R²) - (1 + C) R² Σ_σ M_σ
 *
 *   E = PBE correlation;  M_σ = ρσ max[ε_c^PBE(ρσ, 0, ∇ρσ), ε_c^PBE]
 *   R = τ_W/τ,  τ_W = |∇ρ|²/(8ρ),  τ = τ_α + τ_β,  d = 2.8
 *   C(ζ, ξ) = (0.53 + 0.87 ζ² + 0.50 ζ⁴ + 2.26 ζ⁶) / (1 + U)⁴
 *   U = ξ² [(1+ζ)^(-4/3) + (1-ζ)^(-4/3)] / 2,  ξ = |∇ζ| / (2 (3π²ρ)^(1/3))
 *
 *   The M term takes out the self-interaction where a single orbital dominates (R → 1). */
function tpssCorrelation(rhoA: number, rhoB: number, gAA: number, gBB: number, gAB: number, tau: number) {
  const rho = rhoA + rhoB;
  const full = pbeCorrelation(rhoA, rhoB, gAA, gBB, gAB);
  const E = full.exc * rho;
  const vgFull = full.vgammaAA!;

  // M_σ and its derivatives: PBE of the spin on its own, but not below that of the full system
  const own = (r: number, g: number) => {
    if (r < 1e-20) return null;
    const o = pbeCorrelation(r, 0, g, 0, 0);
    return o.exc > full.exc ? o : null;
  };
  const a = own(rhoA, gAA), bb = own(rhoB, gBB);
  const xa = rhoA / rho, xb = rhoB / rho;
  const M = (a ? rhoA * a.exc : xa * E) + (bb ? rhoB * bb.exc : xb * E);
  const shared = (a ? 0 : xa) + (bb ? 0 : xb);                 // the part of M that is E itself
  const dM_dA = (a ? a.vrhoA : full.exc) + shared * (full.vrhoA - full.exc);
  const dM_dB = (bb ? bb.vrhoA : full.exc) + shared * (full.vrhoB - full.exc);
  const dM_gAA = (a ? a.vgammaAA! : 0) + shared * vgFull;
  const dM_gBB = (bb ? bb.vgammaAA! : 0) + shared * vgFull;

  // C(ζ, ξ). |∇ζ|² = 4 Y/ρ²; an empty spin has no gradient, so its divergent power is dropped
  const zeta = xa - xb, zz = zeta * zeta;
  const C0 = 0.53 + zz * (0.87 + zz * (0.50 + zz * 2.26));
  const dC0 = zeta * (1.74 + zz * (2 + zz * 13.56));
  const pw = (v: number) => v > 1e-10 ? Math.pow(2 * v, -4 / 3) : 0;
  const pa = pw(xa), pb = pw(xb);
  const Y = xb * xb * gAA - 2 * xa * xb * gAB + xa * xa * gBB;
  const h = 1 / (2 * K_TF * Math.pow(rho, 8 / 3));
  const hG = h * (pa + pb);
  const U = Math.max(0, hG * Y);
  const C = C0 / Math.pow(1 + U, 4);
  const dC_dU = -4 * C / (1 + U);
  const dU_dxa = hG * 2 * (xa * gBB - xb * gAA + (xa - xb) * gAB)
    - (4 / 3) * h * Y * ((pa > 0 ? pa / xa : 0) - (pb > 0 ? pb / xb : 0));
  const dC_dxa = 2 * dC0 / Math.pow(1 + U, 4) + dC_dU * dU_dxa;

  const gTotal = Math.max(0, gAA + 2 * gAB + gBB);
  const R = tau > 0 ? gTotal / (8 * rho * tau) : 0;
  const R2 = R * R;
  const dR_dg = tau > 0 ? 1 / (8 * rho * tau) : 0;

  const P = E * (1 + C * R2) - (1 + C) * R2 * M;
  const d = 2.8;
  const e = P + d * P * P * R2 * R / rho;

  const e_P = 1 + 2 * d * P * R2 * R / rho;
  const e_R = e_P * 2 * R * (C * E - (1 + C) * M) + 3 * d * P * P * R2 / rho;
  const e_C = e_P * R2 * (E - M);
  const wE = e_P * (1 + C * R2), wM = -e_P * (1 + C) * R2;
  // At fixed ζ: R ∝ 1/ρ, U ∝ ρ^(-8/3). ρ ∂x_a/∂ρ_α = x_b, ρ ∂x_a/∂ρ_β = -x_a
  const common = -e_R * R / rho - d * P * P * R2 * R / (rho * rho) - e_C * dC_dU * (8 / 3) * U / rho;
  const vg = wE * vgFull + e_R * dR_dg;
  const gC = e_C * dC_dU * hG;
  return {
    e,
    vrhoA: wE * full.vrhoA + wM * dM_dA + common + e_C * dC_dxa * xb / rho,
    vrhoB: wE * full.vrhoB + wM * dM_dB + common - e_C * dC_dxa * xa / rho,
    vgammaAA: vg + wM * dM_gAA + gC * xb * xb,
    vgammaBB: vg + wM * dM_gBB + gC * xa * xa,
    vgammaAB: 2 * vg + wM * shared * 2 * vgFull - 2 * gC * xa * xb,
    vtau: tau > 0 ? -e_R * R / tau : 0,
  };
}

function makeTPSS(): XCFunctional {
  const evaluate = ({ rhoA, rhoB, gammaAA = 0, gammaBB = 0, gammaAB = 0, tauA = 0, tauB = 0 }: XCInput): XCOutput => {
    const rho = rhoA + rhoB;
    if (rho < 1e-20) {
      return { exc: 0, vrhoA: 0, vrhoB: 0, vgammaAA: 0, vgammaBB: 0, vgammaAB: 0, vtauA: 0, vtauB: 0 };
    }
    // τσ ≥ |∇ρσ|²/(8ρσ), with equality for a single orbital. Leave room above that: rounding goes
    // past it, and so do the steps of the second derivatives in xcKernel.ts, which a cut would spoil
    const LIMIT = 8 * 1.05;
    const tA = Math.max(0, tauA), tB = Math.max(0, tauB);
    const gAA = Math.min(Math.max(0, gammaAA), LIMIT * rhoA * tA);
    const gBB = Math.min(Math.max(0, gammaBB), LIMIT * rhoB * tB);
    const gMax = Math.sqrt(gAA * gBB);
    const gAB = Math.max(-gMax, Math.min(gMax, gammaAB));

    const xA = tpssExchange(rhoA, gAA, tA), xB = tpssExchange(rhoB, gBB, tB);
    const c = tpssCorrelation(rhoA, rhoB, gAA, gBB, gAB, tA + tB);
    return {
      exc: (xA.e + xB.e + c.e) / rho,
      vrhoA: xA.vrho + c.vrhoA, vrhoB: xB.vrho + c.vrhoB,
      vgammaAA: xA.vgamma + c.vgammaAA, vgammaBB: xB.vgamma + c.vgammaBB, vgammaAB: c.vgammaAB,
      vtauA: xA.vtau + c.vtau, vtauB: xB.vtau + c.vtau,
    };
  };
  return { name: 'TPSS', type: 'meta-GGA', exactExchangeFraction: 0, evaluate };
}

function makeB3LYP(): XCFunctional {
  // E_xc = (1-a0)*E_x^Slater + a0*E_x^HF + ax*ΔE_x^B88 + (1-ac)*E_c^VWN + ac*E_c^LYP
  // a0 = 0.20, ax = 0.72, ac = 0.81
  return {
    name: 'B3LYP',
    type: 'hybrid',
    exactExchangeFraction: 0.20,
    evaluate(inp: XCInput): XCOutput {
      const a0 = 0.20, ax = 0.72, ac = 0.81;
      const gAA = inp.gammaAA ?? 0, gBB = inp.gammaBB ?? 0, gAB = inp.gammaAB ?? 0;

      const slater = slaterExchange(inp.rhoA, inp.rhoB);
      const b88 = b88Exchange(inp.rhoA, inp.rhoB, gAA, gBB);
      // B88 GGA correction = b88 total - slater
      const b88corr_exc = b88.exc - slater.exc;
      const b88corr_vrhoA = b88.vrhoA - slater.vrhoA;
      const b88corr_vrhoB = b88.vrhoB - slater.vrhoB;

      const vwn = vwn5Correlation(inp.rhoA, inp.rhoB);
      const lyp = lypCorrelation(inp.rhoA, inp.rhoB, gAA, gBB, gAB);

      return {
        exc: (1 - a0) * slater.exc + ax * b88corr_exc + (1 - ac) * vwn.exc + ac * lyp.exc,
        vrhoA: (1 - a0) * slater.vrhoA + ax * b88corr_vrhoA + (1 - ac) * vwn.vrhoA + ac * lyp.vrhoA,
        vrhoB: (1 - a0) * slater.vrhoB + ax * b88corr_vrhoB + (1 - ac) * vwn.vrhoB + ac * lyp.vrhoB,
        vgammaAA: ax * (b88.vgammaAA ?? 0) + ac * (lyp.vgammaAA ?? 0),
        vgammaBB: ax * (b88.vgammaBB ?? 0) + ac * (lyp.vgammaBB ?? 0),
        vgammaAB: ac * (lyp.vgammaAB ?? 0),
      };
    },
  };
}

// ── Range-Separated Hybrids ──

/** erf(x)·√π for x ≥ 0, by the all-positive series 2 e^{-x²} Σ 2ⁿ x^(2n+1) / (2n+1)!! */
function sqrtPiErf(x: number): number {
  if (x > 6) return Math.sqrt(Math.PI);
  let term = x, sum = x;
  for (let n = 1; term > 1e-17 * sum; n++) {
    term *= 2 * x * x / (2 * n + 1);
    sum += term;
  }
  return 2 * Math.exp(-x * x) * sum;
}

/** Short-range attenuation of LDA exchange: F(a), the fraction that remains with the
 *  erfc(ωr)/r operator, and a·dF/da.
 *    F = 1 - (8/3) a [√π·erf(1/(2a)) + (2a - 4a³) exp(-1/(4a²)) - 3a + 4a³],  a = ω / (2 k_σ) */
function srAttenuation(a: number): { F: number; aDeriv: number } {
  const u = 1 / (2 * a);
  let F: number, aDeriv: number;
  if (u < 1) {
    // Low density: the closed form cancels badly, so expand in u² (leading term u²/9)
    F = 0; aDeriv = 0;
    let pow = 1, fact = 1; // (-u²)^k, k!
    for (let k = 1; k <= 18; k++) {
      pow *= -u * u;
      fact *= k;
      const c = (1 / (2 * k + 1) - 1 / (2 * (k + 1)) - 1 / (4 * (k + 1) * (k + 2))) / fact;
      F -= (8 / 3) * c * pow;
      aDeriv += (8 / 3) * c * pow * 2 * k;
    }
  } else {
    const spErf = sqrtPiErf(u);
    const e = Math.exp(-u * u);
    const a3 = a * a * a;
    F = 1 - (8 / 3) * a * (spErf + (2 * a - 4 * a3) * e - 3 * a + 4 * a3);
    aDeriv = -(8 / 3) * a * (spErf + (2 * a - 16 * a3) * e - 6 * a + 16 * a3);
  }
  return { F, aDeriv };
}

/** Spin densities below this do not contribute to the range-separated functionals. */
const RSH_RHO_MIN = 1e-14;

/** One spin's exchange: energy per volume and derivatives. */
interface SpinTerm { e: number; vrho: number; vgamma: number }
const ZERO_TERM: SpinTerm = { e: 0, vrho: 0, vgamma: 0 };

/** Spin-polarised LDA exchange of one spin, -(3/2)(3/(4π))^(1/3) ρσ^(4/3). */
const CX_SPIN = 1.5 * Math.cbrt(3 / (4 * Math.PI));

/** B88 exchange of one spin with the erfc(ωr)/r operator weighted by srWeight, plus
 *  fullWeight times the ordinary B88 exchange.
 *  Range separation of a GGA after Iikura, Tsuneda, Yanai, Hirao, JCP 115, 3540 (2001):
 *  with e = -½ K_σ ρσ^(4/3), the wave vector in F(a) is k_σ = (9π/K_σ)^(1/2) ρσ^(1/3). */
function rangeSeparatedB88(
  rho: number, gamma: number, omega: number, fullWeight: number, srWeight: number,
): SpinTerm {
  if (rho < RSH_RHO_MIN) return ZERO_TERM;
  const corr = b88Correction(rho, gamma);
  const r13 = Math.cbrt(rho);
  const e = -CX_SPIN * rho * r13 + corr.e;
  const vrho = -(4 / 3) * CX_SPIN * r13 + corr.vrho;
  const K = -2 * e / (rho * r13);
  const { F, aDeriv } = srAttenuation(omega / (2 * r13) * Math.sqrt(K / (9 * Math.PI)));
  // d ln a/dρ = vρ/(2e) - 1/ρ,  d ln a/dγ = vγ/(2e)
  return {
    e: (fullWeight + srWeight * F) * e,
    vrho: (fullWeight + srWeight * F) * vrho + srWeight * aDeriv * (vrho / 2 - e / rho),
    vgamma: (fullWeight + srWeight * (F + aDeriv / 2)) * corr.vgamma,
  };
}

/** CAM-B3LYP: Yanai, Tew, Handy, Chem. Phys. Lett. 393, 51 (2004). α=0.19, β=0.46, ω=0.33.
 *  Exchange: B88 weighted by 1 - α - β·erf(ωr) = (1-α-β) + β·erfc(ωr), HF exchange by the rest.
 *  Correlation: 0.19 VWN5 + 0.81 LYP. */
function makeCAMB3LYP(): XCFunctional {
  const ALPHA = 0.19, BETA = 0.46, OMEGA = 0.33;
  return {
    name: 'CAM-B3LYP',
    type: 'hybrid',
    exactExchangeFraction: ALPHA,
    rangeSeparation: { alpha: ALPHA, beta: BETA, omega: OMEGA },
    evaluate(inp: XCInput): XCOutput {
      const rho = inp.rhoA + inp.rhoB;
      if (rho < 1e-20) return { exc: 0, vrhoA: 0, vrhoB: 0, vgammaAA: 0, vgammaBB: 0, vgammaAB: 0 };
      const ac = 0.81;
      const gAA = inp.gammaAA ?? 0, gBB = inp.gammaBB ?? 0, gAB = inp.gammaAB ?? 0;
      const xA = rangeSeparatedB88(inp.rhoA, gAA, OMEGA, 1 - ALPHA - BETA, BETA);
      const xB = rangeSeparatedB88(inp.rhoB, gBB, OMEGA, 1 - ALPHA - BETA, BETA);
      const vwn = vwn5Correlation(inp.rhoA, inp.rhoB);
      const lyp = lypCorrelation(inp.rhoA, inp.rhoB, gAA, gBB, gAB);
      return {
        exc: (xA.e + xB.e) / rho + (1 - ac) * vwn.exc + ac * lyp.exc,
        vrhoA: xA.vrho + (1 - ac) * vwn.vrhoA + ac * lyp.vrhoA,
        vrhoB: xB.vrho + (1 - ac) * vwn.vrhoB + ac * lyp.vrhoB,
        vgammaAA: xA.vgamma + ac * (lyp.vgammaAA ?? 0),
        vgammaBB: xB.vgamma + ac * (lyp.vgammaBB ?? 0),
        vgammaAB: ac * (lyp.vgammaAB ?? 0),
      };
    },
  };
}

/** B97 enhancement factor Σ c_i uⁱ, u = γ s²/(1 + γ s²), and its derivative with respect to s². */
function b97Factor(c: readonly number[], gam: number, s2: number): { g: number; dg: number } {
  const den = 1 + gam * s2;
  const u = gam * s2 / den;
  let g = 0, dgdu = 0;
  for (let i = c.length - 1; i >= 0; i--) {
    dgdu = dgdu * u + g;
    g = g * u + c[i];
  }
  return { g, dg: dgdu * gam / (den * den) };
}

/** ωB97X-D: Chai, Head-Gordon, Phys. Chem. Chem. Phys. 10, 6615 (2008). ω=0.2.
 *  HF exchange 0.222036 at short range and 1 at long range; re-optimised B97 short-range
 *  exchange and B97 correlation (on PW92, split into spin channels after Stoll).
 *  The empirical dispersion term, part of the definition, is the D2 option (see dispersion.ts). */
function makeWB97XD(): XCFunctional {
  const ALPHA = 0.222036, OMEGA = 0.2;
  const C_X = [7.77964e-1, 6.61160e-1, 5.74541e-1, -5.25671, 1.16386e1];
  const C_SS = [1, -6.90539, 3.13343e1, -5.10533e1, 2.64423e1];
  const C_AB = [1, 1.79413, -1.20477e1, 1.40847e1, -8.50809];

  /** Short-range exchange and same-spin correlation of one spin */
  const spin = (rho: number, gamma: number) => {
    if (rho < RSH_RHO_MIN) return { ...ZERO_TERM, s2: 0, ec: 0, vc: 0 };
    const r13 = Math.cbrt(rho);
    const s2 = Math.max(0, gamma) / (rho * r13) ** 2;
    const ds2dRho = -(8 / 3) * s2 / rho, ds2dGamma = 1 / (rho * r13) ** 2;

    const { F, aDeriv } = srAttenuation(OMEGA / (2 * Math.cbrt(6 * Math.PI * Math.PI) * r13));
    const ex = -CX_SPIN * rho * r13;
    const x = b97Factor(C_X, 0.004, s2);

    const pw = pw92Correlation(rho, 0);
    const c = b97Factor(C_SS, 0.2, s2);
    return {
      e: ex * F * x.g + pw.e * c.g,
      vrho: ex / rho * (4 * F - aDeriv) / 3 * x.g + pw.vA * c.g + (ex * F * x.dg + pw.e * c.dg) * ds2dRho,
      vgamma: (ex * F * x.dg + pw.e * c.dg) * ds2dGamma,
      s2, ec: pw.e, vc: pw.vA,
    };
  };

  return {
    name: 'ωB97X-D',
    type: 'hybrid',
    exactExchangeFraction: ALPHA,
    rangeSeparation: { alpha: ALPHA, beta: 1 - ALPHA, omega: OMEGA },
    evaluate(inp: XCInput): XCOutput {
      const { rhoA, rhoB } = inp;
      const rho = rhoA + rhoB;
      if (rho < 1e-20) return { exc: 0, vrhoA: 0, vrhoB: 0, vgammaAA: 0, vgammaBB: 0, vgammaAB: 0 };
      const A = spin(rhoA, inp.gammaAA ?? 0), B = spin(rhoB, inp.gammaBB ?? 0);
      const out = {
        exc: A.e + B.e, vrhoA: A.vrho, vrhoB: B.vrho,
        vgammaAA: A.vgamma, vgammaBB: B.vgamma, vgammaAB: 0,
      };
      if (rhoA >= RSH_RHO_MIN && rhoB >= RSH_RHO_MIN) {
        // Opposite-spin correlation
        const pw = pw92Correlation(rhoA, rhoB);
        const e = pw.e - A.ec - B.ec;
        const { g, dg } = b97Factor(C_AB, 0.006, (A.s2 + B.s2) / 2);
        out.exc += e * g;
        out.vrhoA += (pw.vA - A.vc) * g - e * dg * (4 / 3) * A.s2 / rhoA;
        out.vrhoB += (pw.vB - B.vc) * g - e * dg * (4 / 3) * B.s2 / rhoB;
        out.vgammaAA += e * dg / 2 * Math.pow(rhoA, -8 / 3);
        out.vgammaBB += e * dg / 2 * Math.pow(rhoB, -8 / 3);
      }
      out.exc /= rho;
      return out;
    },
  };
}

export type FunctionalName = 'SVWN' | 'BLYP' | 'PBE' | 'PBE0' | 'TPSS' | 'B3LYP'
  | 'CAM-B3LYP' | 'ωB97X-D';

const FUNCTIONAL_REGISTRY: Record<FunctionalName, () => XCFunctional> = {
  SVWN: makeSVWN,
  BLYP: makeBLYP,
  PBE: makePBE,
  PBE0: makePBE0,
  TPSS: makeTPSS,
  B3LYP: makeB3LYP,
  'CAM-B3LYP': makeCAMB3LYP,
  'ωB97X-D': makeWB97XD,
};

export function createFunctional(name: FunctionalName): XCFunctional {
  return FUNCTIONAL_REGISTRY[name]();
}

export const FUNCTIONAL_NAMES: FunctionalName[] = ['SVWN', 'BLYP', 'PBE', 'PBE0', 'TPSS', 'B3LYP', 'CAM-B3LYP', 'ωB97X-D'];
