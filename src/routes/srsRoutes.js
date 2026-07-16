const express = require('express');
const { body, oneOf } = require('express-validator');
const srsController = require('../controllers/srsController');

const router = express.Router();

/**
 * @route   POST /api/srs/calculate
 * @desc    Calculate SRW and SRS from initial and reduced severity score
 * @access  Public
 */
router.post(
  '/calculate',
  [
    // Support and validate Initial Severity (IS) in camelCase, snake_case, or UPPERCASE
    oneOf([
      body('initialSeverity').isFloat({ min: 0 }),
      body('IS').isFloat({ min: 0 }),
      body('initial_severity').isFloat({ min: 0 })
    ], {
      message: 'Initial severity score must be a valid non-negative number (e.g. initialSeverity, IS, or initial_severity).'
    }),

    // Support and validate Reduced Severity (RS) in camelCase, snake_case, or UPPERCASE
    oneOf([
      body('reducedSeverity').isFloat({ min: 0 }),
      body('RS').isFloat({ min: 0 }),
      body('reduced_severity').isFloat({ min: 0 })
    ], {
      message: 'Reduced severity score must be a valid non-negative number (e.g. reducedSeverity, RS, or reduced_severity).'
    })
  ],
  srsController.calculateSRS
);

module.exports = router;
