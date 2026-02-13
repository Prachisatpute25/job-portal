import axios from 'axios'

const API_BASE_URL = '/api'

const jobsAPI = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

jobsAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const jobsService = {
  // Get all jobs
  getAll: (params) => jobsAPI.get('/jobs', { params }),
  
  // Get job by ID
  getById: (id) => jobsAPI.get(`/jobs/${id}`),
  
  // Create new job (Employer/Admin)
  create: (jobData) => jobsAPI.post('/jobs', jobData),
  
  // Update job (Employer/Admin)
  update: (id, jobData) => jobsAPI.put(`/jobs/${id}`, jobData),
  
  // Delete job (Employer/Admin)
  delete: (id) => jobsAPI.delete(`/jobs/${id}`),
  
  // Get jobs by company
  getByCompany: (companyId) => jobsAPI.get(`/jobs/company/${companyId}`),
  
  // Search jobs
  search: (searchParams) => jobsAPI.get('/jobs/search', { params: searchParams }),
  
  // Get featured jobs
  getFeatured: () => jobsAPI.get('/jobs/featured'),
  
  // Get recent jobs
  getRecent: (limit = 10) => jobsAPI.get('/jobs/recent', { params: { limit } }),
  
  // Get jobs by location
  getByLocation: (location) => jobsAPI.get('/jobs/location', { params: { location } }),
  
  // Get jobs by category
  getByCategory: (category) => jobsAPI.get('/jobs/category', { params: { category } }),
  
  // Get job statistics (Admin)
  getStatistics: () => jobsAPI.get('/jobs/statistics')
}

export default jobsService
