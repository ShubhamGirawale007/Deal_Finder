const express = require('express');
const {
  getDealOfTheDay,
  getFilterMeta,
  getProductById,
  getProducts,
  getSuggestions
} = require('../controllers/productController');
const { optionalAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', optionalAuth, getProducts);
router.get('/deals/today', getDealOfTheDay);
router.get('/meta/filters', getFilterMeta);
router.get('/suggestions', getSuggestions);
router.get('/:id', getProductById);

module.exports = router;
