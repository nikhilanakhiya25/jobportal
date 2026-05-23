 const Company = require('../models/Company');
const Job = require('../models/Job');

// @desc    Get all unique industries
// @route   GET /api/company/industries
// @access  Public
const getIndustries = async (req, res) => {
  try {
    const industries = await Company.distinct('industry');
    res.json(industries.sort());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all companies
// @route   GET /api/company
// @access  Public
const getAllCompanies = async (req, res) => {
  try {
const { search, industry, location, page = 1, limit = 20, sizeMin, sizeMax } = req.query;
    const skip = (page - 1) * parseInt(limit);

    let query = {};
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (industry && industry !== 'all') {
      query.industry = { $regex: industry, $options: 'i' };
    }
    
    if (location && location !== 'all') {
      query.location = { $regex: location, $options: 'i' };
    }

    // Size filter
    const sizeMinParsed = parseInt(sizeMin);
    const sizeMaxParsed = parseInt(sizeMax);
    if (!isNaN(sizeMinParsed) || !isNaN(sizeMaxParsed)) {
      const ranges = {
        '1-10': [1, 10],
        '11-50': [11, 50],
        '51-200': [51, 200],
        '201-500': [201, 500],
        '501-1000': [501, 1000],
        '1000+': [1001, Infinity]
      };
      const matchingSizes = Object.keys(ranges).filter(key => {
        const [min, max] = ranges[key];
        return (!isNaN(sizeMinParsed) ? sizeMinParsed <= max : true) && (!isNaN(sizeMaxParsed) ? sizeMaxParsed >= min : true);
      });
      if (matchingSizes.length > 0 && matchingSizes.length < Object.keys(ranges).length) {
        query.size = { $in: matchingSizes };
      }
    }

// Get total count first
    const totalCount = await Company.countDocuments(query);

    const companies = await Company.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    // Get job count for each company
    const companiesWithJobCount = await Promise.all(
      companies.map(async (company) => {
        const jobCount = await Job.countDocuments({ company: company.name });
        return {
          ...company.toObject(),
          jobCount
        };
      })
    );

    const totalPages = Math.ceil(totalCount / parseInt(limit));

    res.json({
      data: companiesWithJobCount,
      totalPages,
      totalCount,
      rawCompaniesLength: companiesWithJobCount.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get company count
// @route   GET /api/company/count
// @access  Public
const getCompanyCount = async (req, res) => {
  try {
    const { search, industry, location, sizeMin, sizeMax } = req.query;
    const sizeMinParsed = parseInt(sizeMin) || 1;
    const sizeMaxParsed = parseInt(sizeMax) || 10000;
    if (sizeMinParsed !== 1 || sizeMaxParsed !== 10000) {
      const sizeRanges = {
        '1-10': [1, 10],
        '11-50': [11, 50],
        '51-200': [51, 200],
        '201-500': [201, 500],
        '501-1000': [501, 1000],
        '1000+': [1001, Number.MAX_SAFE_INTEGER]
      };
      const matchingSizes = Object.keys(sizeRanges).filter((sizeKey) => {
        const [rMin, rMax] = sizeRanges[sizeKey];
        return sizeMinParsed <= rMax && sizeMaxParsed >= rMin;
      });
      if (matchingSizes.length > 0) {
        query.size = { $in: matchingSizes };
      }
    }

    let query = {};
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (industry && industry !== 'all') {
      query.industry = { $regex: industry, $options: 'i' };
    }
    
    if (location && location !== 'all') {
      query.location = { $regex: location, $options: 'i' };
    }

    const count = await Company.countDocuments(query);
    res.json(count);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single company
// @route   GET /api/company/:id
// @access  Public
const getCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id)
      .populate('createdBy', 'name email');

    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    // Get company's jobs
    const jobs = await Job.find({ company: company.name })
      .populate('postedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      ...company.toObject(),
      jobs
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllCompanies,
  getCompany,
  getIndustries,
  getCompanyCount
};
