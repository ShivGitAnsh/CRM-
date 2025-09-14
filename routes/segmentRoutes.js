const express = require('express');
const router = express.Router();
const {
  getSegments,
  createSegment,
  previewSegment
} = require('../controllers/segmentController');

// Apply authentication middleware later
// const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(/* protect, */ getSegments)
  .post(/* protect, */ createSegment);

router.route('/preview')
  .post(/* protect, */ previewSegment);

module.exports = router;