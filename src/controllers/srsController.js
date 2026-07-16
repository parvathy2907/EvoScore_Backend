const { validationResult } = require('express-validator');
const { calculateSRW, calculateN_SRW } = require('../utils/srsCalculator');

/**
 * Endpoint controller to calculate SRS based on Initial Severity and Reduced Severity
 */
exports.calculateSRS = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  // Support multiple naming conventions for inputs (IS, initialSeverity, initial_severity)
  const IS = req.body.initialSeverity !== undefined ? req.body.initialSeverity :
             (req.body.IS !== undefined ? req.body.IS : req.body.initial_severity);

  const RS = req.body.reducedSeverity !== undefined ? req.body.reducedSeverity :
             (req.body.RS !== undefined ? req.body.RS : req.body.reduced_severity);

  // Parse to float
  const isNum = parseFloat(IS);
  const rsNum = parseFloat(RS);

  // Validation: Reduced severity should not exceed initial severity
  if (rsNum > isNum) {
    return res.status(400).json({
      success: false,
      message: 'Reduced severity (RS) cannot be greater than initial severity (IS).'
    });
  }

  try {
    const srw = calculateSRW(isNum, rsNum);
    const n_srw = calculateN_SRW(srw);

    return res.status(200).json({
      success: true,
      data: {
        initialSeverity: isNum,
        reducedSeverity: rsNum,
        srw: srw,
        srs: n_srw, // Severity Reduction Score (Normalized SRW)
        normalized_srw: n_srw
      }
    });
  } catch (err) {
    next(err);
  }
};
