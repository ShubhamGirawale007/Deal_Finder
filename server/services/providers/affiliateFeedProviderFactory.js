const { fetchJson } = require('../providerHttpClient');
const { normalizeExternalProduct } = require('../productNormalizer');

const getPathValue = (value, path) => {
  if (!path) {
    return value;
  }

  return path.split('.').reduce((current, key) => current?.[key], value);
};

const createAffiliateFeedProvider = ({ store, envPrefix }) => {
  const searchUrlKey = `${envPrefix}_SEARCH_URL`;
  const apiKeyKey = `${envPrefix}_API_KEY`;
  const queryParamKey = `${envPrefix}_QUERY_PARAM`;
  const resultsPathKey = `${envPrefix}_RESULTS_PATH`;

  return {
    name: store,

    isConfigured() {
      return Boolean(process.env[searchUrlKey]);
    },

    async search(query) {
      const apiKey = process.env[apiKeyKey];
      const queryParam = process.env[queryParamKey] || 'q';
      const resultsPath = process.env[resultsPathKey] || 'items';

      const headers = apiKey
        ? {
            Authorization: `Bearer ${apiKey}`,
            'x-api-key': apiKey
          }
        : {};

      const data = await fetchJson(process.env[searchUrlKey], {
        headers,
        params: {
          [queryParam]: query
        }
      });

      const rawItems = getPathValue(data, resultsPath);
      const items = Array.isArray(rawItems) ? rawItems : [];

      return items
        .map((item) => normalizeExternalProduct(item, store))
        .filter(Boolean);
    }
  };
};

module.exports = { createAffiliateFeedProvider };
