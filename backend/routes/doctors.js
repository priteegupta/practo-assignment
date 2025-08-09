const express = require('express');
const router = express.Router();
const doctors = require('../data/doctors.json');

router.get('/', (req, res) => {
  const { location, specialty } = req.query;
  let filtered = doctors;
  if (location) {
    filtered = filtered.filter(doc =>
      doc.location.toLowerCase().includes(location.toLowerCase())
    );
  }
  if (specialty) {
    filtered = filtered.filter(doc =>
      doc.specialty.toLowerCase().includes(specialty.toLowerCase())
    );
  }
  res.json(filtered);
});

module.exports = router;
