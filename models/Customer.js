// models/Customer.js
const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  // For the rule: "spend > INR 10,000"
  totalSpent: {
    type: Number,
    default: 0
  },
  // For the rule: "visits < 3" & to track engagement
  visitCount: {
    type: Number,
    default: 0
  },
  // For the rule: "inactive for 90 days"
  // This field must be updated every time the customer places an order or visits the site
  lastActivityDate: {
    type: Date,
    default: Date.now
  },
  // Other potentially useful fields for segmentation and personalization
  tags: [String], // e.g., ['vip', 'tech', 'new-york']
  // ... any other fields you think are relevant
}, {
  timestamps: true
});

module.exports = mongoose.model('Customer', CustomerSchema);