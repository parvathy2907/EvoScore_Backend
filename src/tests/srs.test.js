const request = require('supertest');
const app = require('../app');
const { calculateSRW, calculateN_SRW } = require('../utils/srsCalculator');

describe('SRS Calculation Unit Tests', () => {
  test('calculateSRW - returns 0 when IS and RS are equal', () => {
    expect(calculateSRW(8.5, 8.5)).toBe(0);
    expect(calculateSRW(5.0, 5.0)).toBe(0);
  });

  test('calculateSRW - returns 10 when RS is 0 and IS is non-zero', () => {
    expect(calculateSRW(8.5, 0)).toBe(10);
    expect(calculateSRW(2.0, 0)).toBe(10);
  });

  test('calculateSRW - returns correct value for standard cases', () => {
    // IS = 10, RS = 5 -> SRW = (10 / (10 - 5)) * 10 = 20
    expect(calculateSRW(10, 5)).toBe(20);
    // IS = 8.5, RS = 5 -> SRW = (8.5 / (8.5 - 5)) * 10 = 24.2857...
    expect(calculateSRW(8.5, 5)).toBeCloseTo(24.2857, 4);
  });

  test('calculateN_SRW - applies sigmoid formula correctly', () => {
    // SRW = 6 -> N_SRW = 0.9 / (1 + exp(-1.2 * 0)) + 0.1 = 0.9 / 2 + 0.1 = 0.55
    expect(calculateN_SRW(6)).toBeCloseTo(0.55, 4);
  });
});

describe('SRS Calculation Integration Tests', () => {
  test('POST /api/srs/calculate - succeeds with valid camelCase payload', async () => {
    const res = await request(app)
      .post('/api/srs/calculate')
      .send({
        initialSeverity: 8.5,
        reducedSeverity: 5.0
      });
    
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.initialSeverity).toBe(8.5);
    expect(res.body.data.reducedSeverity).toBe(5.0);
    expect(res.body.data.srw).toBeCloseTo(24.2857, 4);
    expect(res.body.data.srs).toBeCloseTo(0.999999998, 4);
  });

  test('POST /api/srs/calculate - succeeds with valid UPPERCASE payload (IS/RS)', async () => {
    const res = await request(app)
      .post('/api/srs/calculate')
      .send({
        IS: 8.5,
        RS: 5.0
      });
    
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.srw).toBeCloseTo(24.2857, 4);
  });

  test('POST /api/srs/calculate - fails if RS > IS', async () => {
    const res = await request(app)
      .post('/api/srs/calculate')
      .send({
        initialSeverity: 5.0,
        reducedSeverity: 8.5
      });
    
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toContain('Reduced severity (RS) cannot be greater than initial severity (IS).');
  });

  test('POST /api/srs/calculate - fails if fields are missing or invalid', async () => {
    const res = await request(app)
      .post('/api/srs/calculate')
      .send({
        initialSeverity: 'invalid'
      });
    
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});
