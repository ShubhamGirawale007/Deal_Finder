const { createAffiliateFeedProvider } = require('./affiliateFeedProviderFactory');

// Use an approved Amazon Product Advertising API wrapper or affiliate feed endpoint.
module.exports = createAffiliateFeedProvider({
  store: 'Amazon',
  envPrefix: 'AMAZON'
});
