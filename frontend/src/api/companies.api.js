import axios from 'axios'

const API_BASE_URL = '/api'

const companiesAPI = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

companiesAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const companiesService = {
  // Get all companies
  getAll: (params) => companiesAPI.get('/companies', { params }),
  
  // Get company by ID
  getById: (id) => companiesAPI.get(`/companies/${id}`),
  
  // Create new company (Admin)
  create: (companyData) => companiesAPI.post('/companies', companyData),
  
  // Update company (Admin/Company Owner)
  update: (id, companyData) => companiesAPI.put(`/companies/${id}`, companyData),
  
  // Delete company (Admin)
  delete: (id) => companiesAPI.delete(`/companies/${id}`),
  
  // Search companies
  search: (query) => companiesAPI.get('/companies/search', { params: { q: query } }),
  
  // Get company by name
  getByName: (name) => companiesAPI.get('/companies/name', { params: { name } }),
  
  // Get featured companies
  getFeatured: () => companiesAPI.get('/companies/featured'),
  
  // Get company statistics (Admin)
  getStatistics: () => companiesAPI.get('/companies/statistics'),
  
  // Get companies by location
  getByLocation: (location) => companiesAPI.get('/companies/location', { params: { location } })
}

export default companiesService
