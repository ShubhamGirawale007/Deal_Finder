const { createAffiliateFeedProvider } = require('./affiliateFeedProviderFactory');

// Use an approved Croma/Retail partner product feed endpoint for this provider.
module.exports = createAffiliateFeedProvider({
  store: 'Croma',
  envPrefix: 'CROMA'
});
