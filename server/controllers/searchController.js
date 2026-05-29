const { searchAcrossStores } = require('../services/productSearchService');

const searchProducts = async (req, res, next) => {
  try {
    const query = req.query.q || req.query.search || '';
    const result = await searchAcrossStores(query, req.query);

    res.json({
      query,
      count: result.products.length,
      products: result.products,
      source: result.source,
      cached: result.cached,
      providers: result.providerStatus
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { searchProducts };
