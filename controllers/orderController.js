const Order = require('../models/Order');
const Customer = require('../models/Customer');

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('customerId', 'name email').sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  try {
    const order = await Order.create(req.body);
    
    // Update customer's total spent and last activity
    const customer = await Customer.findById(req.body.customerId);
    if (customer) {
      customer.totalSpent += order.amount;
      customer.lastActivityDate = new Date();
      await customer.save();
    }
    
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getOrders,
  createOrder
};