const express = require('express');
const { searchProducts } = require('../controllers/searchController');
const { optionalAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', optionalAuth, searchProducts);

module.exports = router;
