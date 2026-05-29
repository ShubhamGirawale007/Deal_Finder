import { api } from './api';

const DEMO_AUTH_KEY = 'dealfinder:demo-auth';

const buildDemoSession = ({ name, email }) => ({
  token: `demo-token-${Date.now()}`,
  user: {
    id: 'demo-user',
    name: name || email?.split('@')[0] || 'Demo Shopper',
    email: email || 'demo@dealfinder.local',
    wishlistCount: 0,
    alertCount: 0,
    recentSearches: ['headphones', 'laptop', 'smartwatch']
  }
});

const saveDemoSession = (session) => {
  localStorage.setItem(DEMO_AUTH_KEY, JSON.stringify(session.user));
};

const shouldUseDemoAuth = (error) => !error.response;

export const authService = {
  async login(credentials) {
    try {
      const { data } = await api.post('/auth/login', credentials);
      return data;
    } catch (error) {
      if (!shouldUseDemoAuth(error)) {
        throw error;
      }

      const session = buildDemoSession(credentials);
      saveDemoSession(session);
      return session;
    }
  },

  async register(payload) {
    try {
      const { data } = await api.post('/auth/register', payload);
      return data;
    } catch (error) {
      if (!shouldUseDemoAuth(error)) {
        throw error;
      }

      const session = buildDemoSession(payload);
      saveDemoSession(session);
      return session;
    }
  },

  async getMe() {
    try {
      const { data } = await api.get('/auth/me');
      return data;
    } catch (error) {
      const demoUser = JSON.parse(localStorage.getItem(DEMO_AUTH_KEY) || 'null');

      if (demoUser) {
        return demoUser;
      }

      throw error;
    }
  }
};
