const mockProducts = require('../../utils/mockProducts');

const search = async (query) => {
  const normalized = query.toLowerCase();

  return mockProducts.filter((product) =>
    [
      product.title,
      product.description,
      product.category,
      product.brand,
      product.store
    ]
      .join(' ')
      .toLowerCase()
      .includes(normalized)
  );
};

module.exports = {
  name: 'Demo',
  isConfigured() {
    return process.env.INCLUDE_DEMO_PROVIDER === 'true';
  },
  search
};
