const express = require('express');
const router = express.Router();

// GET /time - returns server time
router.get('/time', (req, res) => {
  res.json({ time: new Date().toISOString() });
});

// POST /echo - echoes back the received body and method type
router.post('/echo', express.json(), (req, res) => {
  res.json({ method: req.method, body: req.body });
});

module.exports = router;
