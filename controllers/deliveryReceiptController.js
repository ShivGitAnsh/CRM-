const CommunicationLog = require('../models/CommunicationLog');
const Campaign = require('../models/Campaign');

// @desc    Update delivery status
// @route   POST /api/delivery-receipt
// @access  Public (would be secured with API key in production)
const updateDeliveryStatus = async (req, res) => {
  try {
    const { customerId, status, campaignId } = req.body;
    
    // Find the communication log
    const log = await CommunicationLog.findOne({
      customerId,
      campaignId,
      status: 'PENDING'
    });
    
    if (!log) {
      return res.status(404).json({ message: 'Pending communication log not found' });
    }
    
    // Update the log status
    log.status = status;
    await log.save();
    
    // Update campaign stats
    await Campaign.findByIdAndUpdate(campaignId, {
      $inc: {
        'stats.sent': status === 'SENT' ? 1 : 0,
        'stats.failed': status === 'FAILED' ? 1 : 0
      }
    });
    
    res.status(200).json({ message: 'Delivery status updated' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  updateDeliveryStatus
};