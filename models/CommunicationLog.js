const mongoose = require('mongoose');

const CommunicationLogSchema = new mongoose.Schema({
  campaignId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Campaign',
    required: true
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true
  },
  status: {
    type: String,
    enum: ['PENDING', 'SENT', 'FAILED', 'DELIVERED'], // You can add more statuses if needed
    default: 'PENDING'
  },
  // You can store the final personalized message here for auditing
  messageSent: String,
  // Any error message from the vendor API can be stored here
  error: String
}, {
  timestamps: true // 'createdAt' is when we tried to send, 'updatedAt' is when we got the receipt
});

module.exports = mongoose.model('CommunicationLog', CommunicationLogSchema);