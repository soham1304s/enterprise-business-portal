import api from './api';

export const hrService = {
  getJobs: async () => {
    const response = await api.get('/hr/jobs');
    return response.data;
  },
  getJobById: async (id: string) => {
    const response = await api.get(`/hr/jobs/${id}`);
    return response.data;
  },
  createJob: async (jobData: any) => {
    const response = await api.post('/hr/jobs', jobData);
    return response.data;
  },
  applyToJob: async (jobId: string, applicationData: any) => {
    const response = await api.post(`/hr/jobs/${jobId}/apply`, applicationData);
    return response.data;
  },
  getJobApplications: async (jobId: string) => {
    const response = await api.get(`/hr/jobs/${jobId}/applications`);
    return response.data;
  }
};
