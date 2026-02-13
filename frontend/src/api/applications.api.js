import axios from 'axios'

const API_BASE_URL = '/api'

const applicationsAPI = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

applicationsAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const applicationsService = {
  // Get all applications (Admin)
  getAll: (params) => applicationsAPI.get('/applications', { params }),
  
  // Get application by ID
  getById: (id) => applicationsAPI.get(`/applications/${id}`),
  
  // Create new application (Apply for job)
  create: (applicationData) => applicationsAPI.post('/applications', applicationData),
  
  // Update application status (Employer/Admin)
  updateStatus: (id, status) => applicationsAPI.put(`/applications/${id}/status`, { status }),
  
  // Delete application
  delete: (id) => applicationsAPI.delete(`/applications/${id}`),
  
  // Get applications by user
  getByUser: (userId) => applicationsAPI.get(`/applications/user/${userId}`),
  
  // Get applications by job
  getByJob: (jobId) => applicationsAPI.get(`/applications/job/${jobId}`),
  
  // Get applications by company (Employer)
  getByCompany: (companyId) => applicationsAPI.get(`/applications/company/${companyId}`),
  
  // Withdraw application
  withdraw: (id) => applicationsAPI.put(`/applications/${id}/withdraw`),
  
  // Get application statistics
  getStatistics: () => applicationsAPI.get('/applications/statistics'),
  
  // Get applications by status
  getByStatus: (status) => applicationsAPI.get('/applications/status', { params: { status } })
}

export default applicationsService
