const express = require('express');
const router = express.Router();
const {
  getAllCompanies,
  getCompany,
  getIndustries
} = require('../controllers/companyController');

// @desc    Get all unique industries
// @route   GET /api/company/industries
// @access  Public
router.get('/industries', getIndustries);

// @desc    Get all companies
// @route   GET /api/company
// @access  Public
router.get('/', getAllCompanies);

// @desc    Get company count
// @route   GET /api/company/count
// @access  Public
// router.get('/count', getCompanyCount);

// @desc    Get single company
// @route   GET /api/company/:id
// @access  Public
router.get('/:id', getCompany);

module.exports = router;
