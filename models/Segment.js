const mongoose = require('mongoose');

const RuleSchema = new mongoose.Schema({
  field: String,       // e.g., 'totalSpent'
  operator: String,    // e.g., '>', '<=', '=='
  value: mongoose.Schema.Types.Mixed // The value to compare against (could be Number, String, Date)
});

const SegmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  description: String,
  // This is where you store the rule logic from the UI builder.
  // A simple structure: an array of rules, and a top-level operator (AND/OR)
  rules: {
    operator: { // The operator to combine all conditions with (AND/OR)
      type: String,
      default: 'AND'
    },
    conditions: [RuleSchema] // An array of individual rules
  },
  user: { // To track who created this segment (for when you add auth)
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User' // You might create a User model later for OAuth
  },
  customerCount: Number // You can store the preview count here for display later
}, {
  timestamps: true
});

module.exports = mongoose.model('Segment', SegmentSchema);