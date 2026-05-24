import api from './api';

export const employeeService = {
  getEmployees: async () => {
    const response = await api.get('/employees');
    return response.data;
  },
  getStats: async () => {
    const response = await api.get('/employees/stats');
    return response.data;
  },
  createEmployee: async (data: any) => {
    const response = await api.post('/employees', data);
    return response.data;
  },
  deleteEmployee: async (id: string) => {
    const response = await api.delete(`/employees/${id}`);
    return response.data;
  },
  getProfile: async () => {
    const response = await api.get('/employees/profile/me');
    return response.data;
  },
  updateProfile: async (id: string, data: any) => {
    const response = await api.put(`/employees/profile/${id}`, data);
    return response.data;
  }
};
