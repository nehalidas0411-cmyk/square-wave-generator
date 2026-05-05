const express = require('express');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(express.json());

// Security headers (no heavy dependencies needed)
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Serve everything in /public as static files
app.use(express.static(path.join(__dirname, 'public')));

// ── API Routes ──────────────────────────────────────────────────────────────

/**
 * GET /api/project
 * Returns the project metadata as JSON.
 * Useful if you ever want to display project info
 * dynamically or integrate with another frontend.
 */
app.get('/api/project', (req, res) => {
  res.json({
    title:        'Square Wave Generator Using µA741 Op-Amp',
    year:         '2025–2026',
    component:    'µA741 / LM741',
    targetFreq:   968,       // Hz
    measuredFreq: 962,       // Hz
    percentError: 0.62,      // %
    supply:       '±12 V',
    R:            '4.7 kΩ',
    C:            '0.1 µF',
    R1:           '10 kΩ',
    R2:           '10 kΩ',
    beta:         0.5,
    dutyCycle:    50,         // %
    simulationUrl: 'https://is.gd/NcH756',
    team: [
      { name: 'Tanishka Bajpai', regNo: 'RA2411060010004' },
      { name: 'Nehali Das',      regNo: 'RA2411060010007' },
      { name: 'Kamya Sharma',    regNo: 'RA2411060010009' },
    ],
    faculty: {
      name:       'Dr. Anishiya P',
      designation:'Assistant Professor, Biomedical Engineering',
    },
  });
});

/**
 * GET /api/results
 * Returns the experimental observation table as JSON.
 */
app.get('/api/results', (req, res) => {
  res.json({
    observations: [
      { trial: 1, period_ms: 1.042, frequency_hz: 960, vpp_v: 20.5 },
      { trial: 2, period_ms: 1.038, frequency_hz: 963, vpp_v: 20.6 },
      { trial: 3, period_ms: 1.040, frequency_hz: 962, vpp_v: 20.5 },
    ],
    average: {
      period_ms:    1.040,
      frequency_hz: 962,
      vpp_v:        20.53,
    },
    theoretical: {
      period_ms:    1.033,
      frequency_hz: 968,
      vsat_pos:     10.5,
      vsat_neg:    -10.5,
      dutyCycle:    50.0,
    },
    experimental: {
      period_ms:    1.040,
      frequency_hz: 962,
      vsat_pos:     10.3,
      vsat_neg:    -10.2,
      dutyCycle:    49.5,
    },
    percentErrors: {
      frequency:  0.62,
      period:     0.68,
      vsatPos:    1.90,
      vsatNeg:    2.86,
      dutyCycle:  1.00,
    },
  });
});

/**
 * GET /api/health
 * Simple health-check endpoint for deployment monitoring.
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// ── Catch-all: serve index.html for any non-API route ──────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Start ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  Square Wave Generator — server running`);
  console.log(`  http://localhost:${PORT}\n`);
});

module.exports = app; // for testing
