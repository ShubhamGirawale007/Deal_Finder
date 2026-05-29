import { api } from './api';
import { fallbackProducts } from '../utils/mockProducts';
import { getProductId } from '../utils/formatters';

const KEY = 'dealfinder:alerts';

const readLocalAlerts = () => JSON.parse(localStorage.getItem(KEY) || '[]');

const writeLocalAlerts = (alerts) => {
  localStorage.setItem(KEY, JSON.stringify(alerts));
};

const hydrateAlerts = () =>
  readLocalAlerts().map((alert) => {
    const product = fallbackProducts.find((item) => getProductId(item) === alert.productId);
    return {
      ...alert,
      product,
      shouldNotify: product ? product.price <= alert.targetPrice : false
    };
  });

export const alertService = {
  async getAlerts() {
    try {
      const { data } = await api.get('/alerts');
      return data;
    } catch (error) {
      return hydrateAlerts();
    }
  },

  async create(payload) {
    try {
      const { data } = await api.post('/alerts', payload);
      return data;
    } catch (error) {
      const alerts = readLocalAlerts().filter((alert) => alert.productId !== payload.productId);
      alerts.unshift({
        id: `local-alert-${Date.now()}`,
        productId: payload.productId,
        targetPrice: Number(payload.targetPrice),
        isActive: true,
        createdAt: new Date().toISOString()
      });
      writeLocalAlerts(alerts);
      return hydrateAlerts();
    }
  },

  async remove(alertId) {
    try {
      const { data } = await api.delete(`/alerts/${alertId}`);
      return data;
    } catch (error) {
      writeLocalAlerts(readLocalAlerts().filter((alert) => alert.id !== alertId));
      return hydrateAlerts();
    }
  },

  async update(alertId, payload) {
    try {
      const { data } = await api.patch(`/alerts/${alertId}`, payload);
      return data;
    } catch (error) {
      writeLocalAlerts(
        readLocalAlerts().map((alert) =>
          alert.id === alertId
            ? {
                ...alert,
                ...payload
              }
            : alert
        )
      );
      return hydrateAlerts();
    }
  }
};
