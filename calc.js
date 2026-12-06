/*
 * Vet Calculator - calculation formulas
 *
 * BSA   : same formula as https://chemopet.co.uk/bsa-calculator/
 *         BSA(m²) = K × (weight_g)^(2/3) / 10000, K = 10.1 (dog) / 10 (cat), rounded to 3 decimals
 * LVIDd : same formula as https://www.vetartis.co.uk/left-ventricular-enlargement-calculator-for-mvd/
 *         Abnormal LVIDd(mm) = 10 × round2(1.7 × weight^0.294)   (Cornell allometric scaling, cut-off LVIDDN 1.7)
 *         LVIDDN = LVIDd(cm) / weight^0.294
 */
(function (root) {
  const BSA_K = { dog: 10.1, cat: 10 };
  const LVIDDN_CUTOFF = 1.7;
  const LVIDD_EXP = 0.294;

  function toNumber(v) {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : NaN;
  }

  /** Body surface area in m² (3 decimals), NaN if invalid */
  function bsa(weightKg, species) {
    const w = toNumber(weightKg);
    const k = BSA_K[species];
    if (!k || !(w > 0)) return NaN;
    const raw = (k * Math.pow(w * 1000, 2 / 3)) / 10000;
    return Number(raw.toFixed(3));
  }

  /** LVIDd (mm) equal to LVIDDN cut-off 1.7 for the given body weight */
  function abnormalLvidd(weightKg) {
    const w = toNumber(weightKg);
    if (!(w > 0)) return NaN;
    return 10 * (LVIDDN_CUTOFF * Math.pow(w, LVIDD_EXP)).toFixed(2);
  }

  /** Normalised LVIDd from measured LVIDd (mm) and weight (kg) */
  function lviddn(lviddMm, weightKg) {
    const mm = toNumber(lviddMm);
    const w = toNumber(weightKg);
    if (!(mm > 0) || !(w > 0)) return NaN;
    return (mm / 10) / Math.pow(w, LVIDD_EXP); // raw value; UI rounds for display
  }

  const api = { bsa, abnormalLvidd, lviddn, BSA_K, LVIDDN_CUTOFF, LVIDD_EXP };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.VetCalc = api;
})(typeof window !== 'undefined' ? window : globalThis);
