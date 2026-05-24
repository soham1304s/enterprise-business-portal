import api from './api';

export const financeService = {
  getInvoices: async () => {
    const response = await api.get('/finance/invoices');
    return response.data;
  },
  createInvoice: async (invoiceData: any) => {
    const response = await api.post('/finance/invoices', invoiceData);
    return response.data;
  },
  updateInvoiceStatus: async (id: string, status: string) => {
    const response = await api.patch(`/finance/invoices/${id}/status`, { status });
    return response.data;
  },
  getServices: async () => {
    const response = await api.get('/finance/services');
    return response.data;
  }
};
