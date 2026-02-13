import axios from 'axios'

const API_BASE_URL = '/api'

const adminAPI = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

adminAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const adminService = {
  // Dashboard Statistics
  getDashboardStats: () => adminAPI.get('/admin/dashboard/stats'),
  
  // User Management
  users: {
    getAll: (params) => adminAPI.get('/admin/users', { params }),
    getById: (id) => adminAPI.get(`/admin/users/${id}`),
    update: (id, userData) => adminAPI.put(`/admin/users/${id}`, userData),
    delete: (id) => adminAPI.delete(`/admin/users/${id}`),
    block: (id) => adminAPI.put(`/admin/users/${id}/block`),
    unblock: (id) => adminAPI.put(`/admin/users/${id}/unblock`),
    updateRole: (id, role) => adminAPI.put(`/admin/users/${id}/role`, { role })
  },
  
  // Job Management
  jobs: {
    getAll: (params) => adminAPI.get('/admin/jobs', { params }),
    approve: (id) => adminAPI.put(`/admin/jobs/${id}/approve`),
    reject: (id) => adminAPI.put(`/admin/jobs/${id}/reject`),
    delete: (id) => adminAPI.delete(`/admin/jobs/${id}`),
    feature: (id) => adminAPI.put(`/admin/jobs/${id}/feature`),
    unfeature: (id) => adminAPI.put(`/admin/jobs/${id}/unfeature`)
  },
  
  // Company Management
  companies: {
    getAll: (params) => adminAPI.get('/admin/companies', { params }),
    approve: (id) => adminAPI.put(`/admin/companies/${id}/approve`),
    reject: (id) => adminAPI.put(`/admin/companies/${id}/reject`),
    delete: (id) => adminAPI.delete(`/admin/companies/${id}`),
    verify: (id) => adminAPI.put(`/admin/companies/${id}/verify`)
  },
  
  // Application Management
  applications: {
    getAll: (params) => adminAPI.get('/admin/applications', { params }),
    getById: (id) => adminAPI.get(`/admin/applications/${id}`),
    delete: (id) => adminAPI.delete(`/admin/applications/${id}`)
  },
  
  // Reports
  reports: {
    getUserReport: (startDate, endDate) => 
      adminAPI.get('/admin/reports/users', { params: { startDate, endDate } }),
    getJobReport: (startDate, endDate) => 
      adminAPI.get('/admin/reports/jobs', { params: { startDate, endDate } }),
    getApplicationReport: (startDate, endDate) => 
      adminAPI.get('/admin/reports/applications', { params: { startDate, endDate } }),
    getRevenueReport: (startDate, endDate) => 
      adminAPI.get('/admin/reports/revenue', { params: { startDate, endDate } })
  },
  
  // System Settings
  settings: {
    get: () => adminAPI.get('/admin/settings'),
    update: (settings) => adminAPI.put('/admin/settings', settings)
  }
}

export default adminService
