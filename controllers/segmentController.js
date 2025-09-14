const Segment = require('../models/Segment');
const Customer = require('../models/Customer');

// @desc    Get all segments
// @route   GET /api/segments
// @access  Private
const getSegments = async (req, res) => {
  try {
    const segments = await Segment.find().sort({ createdAt: -1 });
    res.status(200).json(segments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new segment
// @route   POST /api/segments
// @access  Private
const createSegment = async (req, res) => {
  try {
    const segment = await Segment.create(req.body);
    res.status(201).json(segment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Preview segment size
// @route   POST /api/segments/preview
// @access  Private
const previewSegment = async (req, res) => {
  try {
    const { rules } = req.body;
    
    // Build MongoDB query from rules
    const query = buildQueryFromRules(rules);
    
    // Count customers matching the query
    const count = await Customer.countDocuments(query);
    
    res.status(200).json({ count });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Helper function to convert rules to MongoDB query
const buildQueryFromRules = (rules) => {
  const { operator, conditions } = rules;
  const query = {};
  
  if (conditions.length === 0) {
    return query; // Empty query matches all documents
  }
  
  if (operator === 'AND') {
    query.$and = conditions.map(conditionToMongoQuery);
  } else {
    query.$or = conditions.map(conditionToMongoQuery);
  }
  
  return query;
};

// Helper function to convert a single condition to MongoDB query format
const conditionToMongoQuery = (condition) => {
  const { field, operator, value } = condition;
  const mongoOperator = getMongoOperator(operator);
  
  return { [field]: { [mongoOperator]: value } };
};

// Helper function to convert human-readable operators to MongoDB operators
const getMongoOperator = (operator) => {
  const operatorMap = {
    '>': '$gt',
    '>=': '$gte',
    '<': '$lt',
    '<=': '$lte',
    '==': '$eq',
    '!=': '$ne'
  };
  
  return operatorMap[operator] || '$eq';
};

module.exports = {
  getSegments,
  createSegment,
  previewSegment
};