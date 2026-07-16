/**
 * Calculates Severity Reduction Weightage (SRW)
 * Formula: SRW = IF(IS = RS, 0, IF(RS = 0, 10, (IS / (IS - RS)) * 10))
 * 
 * @param {number} IS - Initial Severity Score
 * @param {number} RS - Reduced Severity Score
 * @returns {number} Severity Reduction Weightage
 */
function calculateSRW(IS, RS) {
  const isNum = parseFloat(IS);
  const rsNum = parseFloat(RS);

  // If initial and reduced scores are equal, weightage is 0
  if (isNum === rsNum) {
    return 0;
  }

  // If severity is reduced to 0, weightage is 10
  if (rsNum === 0) {
    return 10;
  }

  const denominator = isNum - rsNum;

  // Prevent division by zero (should mathematically not occur if IS !== RS, but good practice)
  if (denominator === 0) {
    return 10;
  }

  return (isNum / denominator) * 10;
}

/**
 * Calculates Normalised SRW (also called SRS or N_SRW) via a logistic sigmoid function
 * Formula: N_SRW = 0.9 / (1 + exp(-1.2 * (SRW - 6))) + 0.1
 * 
 * @param {number} SRW - Severity Reduction Weightage
 * @returns {number} Normalized SRW / Severity Reduction Score (SRS)
 */
function calculateN_SRW(SRW) {
  const srwNum = parseFloat(SRW);
  return 0.9 / (1 + Math.exp(-1.2 * (srwNum - 6))) + 0.1;
}

module.exports = {
  calculateSRW,
  calculateN_SRW,
};
