const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId, // Links to the Customer who made the order
    ref: 'Customer',                      // This is the name of the model it references
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  // You can add more fields like 'items', 'status', etc., but 'amount' is the minimum for the assignment.
}, {
  timestamps: true // Adds 'createdAt' which is the order date
});

module.exports = mongoose.model('Order', OrderSchema);