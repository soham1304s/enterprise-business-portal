import api from './api';

export const crmService = {
  getLeads: async () => {
    const response = await api.get('/crm/leads');
    return response.data;
  },
  createLead: async (leadData: any) => {
    const response = await api.post('/crm/leads', leadData);
    return response.data;
  },
  updateLeadStatus: async (id: string, status: string) => {
    const response = await api.patch(`/crm/leads/${id}/status`, { status });
    return response.data;
  }
};
