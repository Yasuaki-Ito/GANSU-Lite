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
  /** Only exc, for functionals whose evaluate() is much more expensive. */
  energyPerParticle?(inp: XCInput): number;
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

/** TPSS exchange contribution from one spin channel (energy density per volume).
 *  Direct spin convention: e_x^σ = -2^(1/3) C_x ρ_σ^(4/3) · F_x(p_pol, α_pol)
 *  where F_x arguments are computed from the polarised reference (2ρ_σ). */
function tpssExchangeEnergyDensity(rhoSig: number, gammaSig: number, tauSig: number): number {
  if (rhoSig < 1e-20) return 0;
  // Clamp physical inputs: |∇ρ|² and τ are non-negative by definition.
  // FD-perturbed γ in V_xc evaluation can otherwise go slightly negative and
  // propagate as NaN through tauW = sigma/(8ρ) → z = min(1, sigma/0) → -∞ in t3/t5.
  if (gammaSig < 0) gammaSig = 0;
  if (tauSig < 0) tauSig = 0;
  // Polarised reference for F_x evaluation
  const rhoPol = 2 * rhoSig;
  const sigmaPol = 4 * gammaSig;        // |∇(2ρ)|²
  const tauPol = 2 * tauSig;            // 2τ_σ for polarised reference

  // Reduced gradient p = s²
  const denom_p = 4 * Math.pow(3 * Math.PI * Math.PI, 2 / 3) * Math.pow(rhoPol, 8 / 3);
  let p = sigmaPol / denom_p; if (p < 0) p = 0;
  const tauUnif = 0.3 * Math.pow(3 * Math.PI * Math.PI, 2 / 3) * Math.pow(rhoPol, 5 / 3);
  const tauW = sigmaPol / (8 * rhoPol);
  const tauPos = Math.max(tauPol, tauW);
  // z = τ_W/τ_pos ∈ [0, 1]. When tauPos=0 (no kinetic density at all, e.g. when
  // FD-perturbed γ is clamped to 0 and τ is unset), 0/0 is NaN — convention: 0.
  const z = tauPos > 1e-30 ? Math.min(1.0, tauW / tauPos) : 0;
  const alpha = Math.max(0, (tauPos - tauW) / Math.max(tauUnif, 1e-30));

  // TPSS constants
  const KAPPA = 0.804, MU = 0.21951, b = 0.40, c = 1.59096, e = 1.537;

  const safe1 = 1 + b * alpha * (alpha - 1);
  const sqrt_safe = Math.sqrt(Math.max(safe1, 1e-30));
  const qb = (9 / 20) * (alpha - 1) / sqrt_safe + (2 / 3) * p;

  const z2 = z * z;
  const onePz2 = 1 + z2;
  const t1 = (10 / 81 + c * z2 / (onePz2 * onePz2)) * p;
  const t2 = (146 / 2025) * qb * qb;
  // t3: -(73/405) q̃_b · sqrt[(1/2)(3/5)² z² + (1/2) p²]
  const t3 = -(73 / 405) * qb * Math.sqrt(0.18 * z2 + 0.5 * p * p);
  const t4 = (1 / KAPPA) * Math.pow(10 / 81, 2) * p * p;
  // t5: 2√e · (10/81) · (3/5)² · z²   (note: (3/5)² is a plain number, not (3π²)^(2/3))
  const t5 = 2 * Math.sqrt(e) * (10 / 81) * 0.36 * z2;
  const t6 = e * MU * p * p * p;
  const denomX = (1 + Math.sqrt(e) * p);
  const xx = (t1 + t2 + t3 + t4 + t5 + t6) / (denomX * denomX);

  const Fx = 1 + KAPPA - KAPPA / (1 + xx / KAPPA);

  // Direct spin formula matching existing slaterExchange convention:
  //   e_x[ρ_α, ρ_β] = -2^(1/3) C_x (ρ_α^(4/3) + ρ_β^(4/3))   (LDA, F_x=1)
  // → per-spin contribution = -2^(1/3) C_x ρ_σ^(4/3) · F_x_σ
  return -Math.pow(2, 1 / 3) * CX * Math.pow(rhoSig, 4 / 3) * Fx;
}

/** TPSS exchange (sums spin contributions, returns total ε_x at point and density-weighted form). */
function tpssExchange(rhoA: number, rhoB: number,
  gAA: number, gBB: number,
  tauA: number, tauB: number): { excTimesRho: number } {
  const eA = rhoA > 1e-20 ? tpssExchangeEnergyDensity(rhoA, gAA, tauA) : 0;
  const eB = rhoB > 1e-20 ? tpssExchangeEnergyDensity(rhoB, gBB, tauB) : 0;
  return { excTimesRho: eA + eB };
}

/** TPSS correlation (full PKZB form, Tao-Perdew-Staroverov-Scuseria 2003, Eq. 12-14).
 *
 *   ε_c^PKZB = ε_c^PBE · (1 + C(ζ, ξ)·R²)
 *            - (1 + C(ζ, ξ))·R²·Σ_σ (ρ_σ/ρ) · max[ε_c^PBE(ρ_σ, 0, ∇ρ_σ), ε_c^PBE]
 *   ε_c^TPSS = ε_c^PKZB · (1 + d · ε_c^PKZB · R³)
 *
 *   R = τ_W/τ,  τ_W = |∇ρ|²/(8ρ),  τ = τ_α + τ_β
 *   C(ζ, ξ) = C(ζ, 0) / [1 + ξ²·((1+ζ)^{-4/3} + (1-ζ)^{-4/3})/2]^4
 *   C(ζ, 0) = 0.53 + 0.87 ζ² + 0.50 ζ⁴ + 2.26 ζ⁶
 *   ξ = |∇ζ|/(2·(3π²ρ)^{1/3})
 *   d = 2.8
 *
 *   The "self-interaction correction" piece (subtracts spin-isolated PBE) suppresses
 *   correlation in single-orbital regions where R → 1. Returns the per-volume
 *   energy density ε_c·ρ. */
function tpssCorrelationEnergyDensity(rhoA: number, rhoB: number,
  gAA: number, gBB: number, gAB: number,
  tauA: number, tauB: number): number {
  const rho = rhoA + rhoB;
  if (rho < 1e-20) return 0;
  // Clamp non-negative inputs (see tpssExchangeEnergyDensity comment)
  if (gAA < 0) gAA = 0;
  if (gBB < 0) gBB = 0;
  if (tauA < 0) tauA = 0;
  if (tauB < 0) tauB = 0;
  // gAB can legitimately be negative (∇ρ_α · ∇ρ_β); leave it alone.
  const tau = tauA + tauB;
  const gammaTotal = gAA + 2 * gAB + gBB;  // |∇ρ|²
  const tauW = gammaTotal / (8 * rho);
  // R = τ_W / τ; clip to [0, 1] (physical bound; numerical noise may push slightly above)
  let R = tau > 1e-20 ? tauW / tau : 0;
  if (R > 1) R = 1;
  if (R < 0) R = 0;

  // Full system PBE correlation per particle
  const pbeFull = pbeCorrelation(rhoA, rhoB, gAA, gBB, gAB).exc;

  // PBE of each spin on its own (fully polarised), but not below that of the full system
  const pbeA = rhoA > 1e-20 ? Math.max(pbeFull, pbeCorrelation(rhoA, 0, gAA, 0, 0).exc) : 0;
  const pbeB = rhoB > 1e-20 ? Math.max(pbeFull, pbeCorrelation(0, rhoB, 0, gBB, 0).exc) : 0;
  const sumSig = (rhoA / rho) * pbeA + (rhoB / rho) * pbeB;

  // Spin polarization ζ and its reduced gradient ξ
  const zeta = (rhoA - rhoB) / rho;
  // |∇ζ|² = |∇(ρ_α - ρ_β)/ρ - (ρ_α - ρ_β)·∇ρ/ρ²|²
  // For the closed-shell case (ζ=0) this is well-defined; for the polarised case
  // we approximate using the spin-channel gradients:
  //   ∇ρ_σ = (1±ζ)/2 · ∇ρ + ρ/2 · (±)∇ζ  → ∇ζ = 2·(∇ρ_α - ρ_α/ρ·∇ρ)/ρ_total
  // Simpler: use |∇ρ_α - ρ_α/ρ·∇ρ_total|² · (2/ρ)² for |∇ζ|²
  // |∇ρ_α|² = gAA, |∇ρ_β|² = gBB, ∇ρ_α·∇ρ_β = gAB
  // |∇ζ|² = |2/ρ · (∇ρ_α - (ρ_α/ρ)·∇ρ_total)|²
  //       = (4/ρ²) · [|∇ρ_α|² - 2(ρ_α/ρ)·∇ρ_α·∇ρ_total + (ρ_α/ρ)²·|∇ρ_total|²]
  const xa = rhoA / rho;
  const dotAtot = gAA + gAB;     // ∇ρ_α · ∇ρ_total
  const gradZeta2 = (4 / (rho * rho)) * (gAA - 2 * xa * dotAtot + xa * xa * gammaTotal);
  const kF = Math.pow(3 * Math.PI * Math.PI * rho, 1 / 3);
  const xi2 = gradZeta2 / Math.max(4 * kF * kF, 1e-30);

  // C(ζ, 0) — TPSS Eq. 13
  const z2 = zeta * zeta;
  const C0 = 0.53 + 0.87 * z2 + 0.50 * z2 * z2 + 2.26 * z2 * z2 * z2;
  // Spin-symmetry suppression factor for |ζ| ≈ 1 (singular; clip)
  const oneP = 1 + zeta, oneM = 1 - zeta;
  const oneP43 = oneP > 1e-10 ? Math.pow(oneP, -4 / 3) : 1e10;
  const oneM43 = oneM > 1e-10 ? Math.pow(oneM, -4 / 3) : 1e10;
  const denomC4 = Math.pow(1 + xi2 * (oneP43 + oneM43) / 2, 4);
  const C = C0 / Math.max(denomC4, 1e-30);

  const R2 = R * R;
  const R3 = R2 * R;

  // PKZB part
  const pkzb = pbeFull * (1 + C * R2) - (1 + C) * R2 * sumSig;

  // TPSS revision: multiply by (1 + d·PKZB·R³)
  const D_TPSS = 2.8;
  const tpss = pkzb * (1 + D_TPSS * pkzb * R3);

  return tpss * rho;  // per-volume energy density
}

/** Numerical-derivative helper: returns dF/dx via central FD. */
function fdDeriv(f: () => number, x: number, setX: (v: number) => void, eps: number): number {
  const h = Math.max(eps, Math.abs(x) * 1e-6);
  setX(x + h); const fp = f();
  setX(x - h); const fm = f();
  setX(x);
  return (fp - fm) / (2 * h);
}

function makeTPSS(): XCFunctional {
  return {
    name: 'TPSS',
    type: 'meta-GGA',
    exactExchangeFraction: 0,
    energyPerParticle({ rhoA, rhoB, gammaAA = 0, gammaBB = 0, gammaAB = 0, tauA = 0, tauB = 0 }: XCInput): number {
      if (rhoA + rhoB < 1e-20) return 0;
      return (tpssExchange(rhoA, rhoB, gammaAA, gammaBB, tauA, tauB).excTimesRho
        + tpssCorrelationEnergyDensity(rhoA, rhoB, gammaAA, gammaBB, gammaAB, tauA, tauB)) / (rhoA + rhoB);
    },
    evaluate(inp: XCInput): XCOutput {
      const rho = inp.rhoA + inp.rhoB;
      if (rho < 1e-20) {
        return { exc: 0, vrhoA: 0, vrhoB: 0, vgammaAA: 0, vgammaBB: 0, vgammaAB: 0, vtauA: 0, vtauB: 0 };
      }
      const gAA = inp.gammaAA ?? 0, gBB = inp.gammaBB ?? 0, gAB = inp.gammaAB ?? 0;
      const tA = inp.tauA ?? 0, tB = inp.tauB ?? 0;

      // Local mutable copies for FD
      let rhoA = inp.rhoA, rhoB = inp.rhoB;
      let gammaAA = gAA, gammaBB = gBB, gammaAB = gAB;
      let tauA = tA, tauB = tB;

      // Energy-times-rho (so that ε_xc returned per-electron)
      const ETR = (): number => {
        const ex = tpssExchange(rhoA, rhoB, gammaAA, gammaBB, tauA, tauB).excTimesRho;
        const ec = tpssCorrelationEnergyDensity(rhoA, rhoB, gammaAA, gammaBB, gammaAB, tauA, tauB);
        return ex + ec;
      };

      const etr0 = ETR();
      const exc = etr0 / rho; // per-electron

      // Numerical derivatives w.r.t. each variable.
      // V = ∂(ε·ρ)/∂var = derivative of total energy density.
      //
      // Use a density-relative FD step. fdDeriv internally takes max(eps, |x|·1e-6),
      // so a smaller "eps" floor lets it scale better at low densities. Roundoff
      // floor at 1e-12 (~ sqrt(double precision)).
      const epsRho   = Math.max(1e-12, rho * 1e-6);
      const epsGamma = Math.max(1e-12, Math.max(gammaAA, gammaBB, Math.abs(gammaAB)) * 1e-6);
      const epsTau   = Math.max(1e-12, Math.max(tauA, tauB) * 1e-6);
      const vrhoA    = fdDeriv(ETR, rhoA,    v => { rhoA    = v; }, epsRho);
      const vrhoB    = fdDeriv(ETR, rhoB,    v => { rhoB    = v; }, epsRho);
      const vgammaAA = fdDeriv(ETR, gammaAA, v => { gammaAA = v; }, epsGamma);
      const vgammaBB = fdDeriv(ETR, gammaBB, v => { gammaBB = v; }, epsGamma);
      const vgammaAB = fdDeriv(ETR, gammaAB, v => { gammaAB = v; }, epsGamma);
      const vtauA    = fdDeriv(ETR, tauA,    v => { tauA    = v; }, epsTau);
      const vtauB    = fdDeriv(ETR, tauB,    v => { tauB    = v; }, epsTau);

      // Clamp: at low-density basis-set artifact points the reduced gradient
      // s = √γ/(2k_F ρ) can become unphysically large (~150), making the
      // TPSS F_x formula nearly singular and FD-derivative magnitudes blow up
      // (10^10+ for vγ). Clamp to a generous physical bound to avoid SCF
      // divergence — these points contribute weight·V·D ≈ tiny anyway.
      const VMAX = 1e3;
      const safe = (v: number) => Math.abs(v) > VMAX ? Math.sign(v) * VMAX : v;
      return {
        exc,
        vrhoA: safe(vrhoA), vrhoB: safe(vrhoB),
        vgammaAA: safe(vgammaAA), vgammaBB: safe(vgammaBB), vgammaAB: safe(vgammaAB),
        vtauA: safe(vtauA), vtauB: safe(vtauB),
      };
    },
  };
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
