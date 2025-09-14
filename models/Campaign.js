const mongoose = require('mongoose');

const CampaignSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  segmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Segment',
    required: true
  },
  message: { // The personalized message template that was sent
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['Draft', 'Processing', 'Completed'], // You can track the campaign's progress
    default: 'Draft'
  },
  stats: {
    audienceSize: Number,
    sent: { type: Number, default: 0 },
    failed: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Campaign', CampaignSchema);