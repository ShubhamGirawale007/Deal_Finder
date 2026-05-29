const { createAffiliateFeedProvider } = require('./affiliateFeedProviderFactory');

// Use an approved Flipkart affiliate/feed API endpoint for this provider.
module.exports = createAffiliateFeedProvider({
  store: 'Flipkart',
  envPrefix: 'FLIPKART'
});
