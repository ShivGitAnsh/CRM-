const express = require('express');
const router = express.Router();
const {
  updateDeliveryStatus
} = require('../controllers/deliveryReceiptController');

router.route('/')
  .post(updateDeliveryStatus);

module.exports = router;