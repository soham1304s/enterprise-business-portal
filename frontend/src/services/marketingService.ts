import api from './api';

export const marketingService = {
  getStats: async () => {
    const response = await api.get('/marketing/stats');
    return response.data;
  },
  getCampaigns: async () => {
    const response = await api.get('/marketing/campaigns');
    return response.data;
  },
  createCampaign: async (data: any) => {
    const response = await api.post('/marketing/campaigns', data);
    return response.data;
  }
};
