const Campaign = require('../models/Campaign');
const Segment = require('../models/Segment');
const Customer = require('../models/Customer');
const CommunicationLog = require('../models/CommunicationLog');

// @desc    Get all campaigns
// @route   GET /api/campaigns
// @access  Private
const getCampaigns = async (req, res) => {
  try {
    const campaigns = await Campaign.find()
      .populate('segmentId', 'name')
      .sort({ createdAt: -1 });
    res.status(200).json(campaigns);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new campaign
// @route   POST /api/campaigns
// @access  Private
const createCampaign = async (req, res) => {
  try {
    const { segmentId, message, name } = req.body;
    
    // Get the segment with its rules
    const segment = await Segment.findById(segmentId);
    if (!segment) {
      return res.status(404).json({ message: 'Segment not found' });
    }
    
    // Build query from segment rules
    const query = buildQueryFromRules(segment.rules);
    
    // Find customers matching the segment
    const customers = await Customer.find(query);
    
    // Create the campaign
    const campaign = await Campaign.create({
      name,
      segmentId,
      message,
      status: 'Processing',
      stats: {
        audienceSize: customers.length,
        sent: 0,
        failed: 0
      }
    });
    
    // Create communication logs for each customer
    const communicationLogs = customers.map(customer => ({
      campaignId: campaign._id,
      customerId: customer._id,
      status: 'PENDING',
      messageSent: personalizeMessage(message, customer)
    }));
    
    await CommunicationLog.insertMany(communicationLogs);
    
    // Start processing the campaign asynchronously
    processCampaign(campaign._id);
    
    res.status(201).json(campaign);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Helper function to personalize message
const personalizeMessage = (template, customer) => {
  return template
    .replace(/{name}/g, customer.name)
    .replace(/{email}/g, customer.email);
};

// Process campaign asynchronously
const processCampaign = async (campaignId) => {
  try {
    const campaign = await Campaign.findById(campaignId);
    const pendingLogs = await CommunicationLog.find({ 
      campaignId, 
      status: 'PENDING' 
    }).populate('customerId');
    
    for (const log of pendingLogs) {
      try {
        // Simulate calling a vendor API
        const success = await callMockVendorAPI(log.messageSent, log.customerId);
        
        if (success) {
          log.status = 'SENT';
          campaign.stats.sent += 1;
        } else {
          log.status = 'FAILED';
          campaign.stats.failed += 1;
        }
        
        await log.save();
      } catch (error) {
        log.status = 'FAILED';
        campaign.stats.failed += 1;
        await log.save();
      }
    }
    
    campaign.status = 'Completed';
    await campaign.save();
  } catch (error) {
    console.error('Error processing campaign:', error);
  }
};

// Mock vendor API call
const callMockVendorAPI = async (message, customer) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  // 90% success rate, 10% failure rate
  return Math.random() < 0.9;
};

module.exports = {
  getCampaigns,
  createCampaign
};