import axios from 'axios'

const API_BASE_URL = '/api'

const usersAPI = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

usersAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const usersService = {
  // Get all users (Admin)
  getAll: (params) => usersAPI.get('/users', { params }),
  
  // Get user by ID
  getById: (id) => usersAPI.get(`/users/${id}`),
  
  // Update user profile
  updateProfile: (id, userData) => usersAPI.put(`/users/${id}`, userData),
  
  // Delete user (Admin)
  delete: (id) => usersAPI.delete(`/users/${id}`),
  
  // Get user by email
  getByEmail: (email) => usersAPI.get(`/users/email/${email}`),
  
  // Update user role (Admin)
  updateRole: (id, role) => usersAPI.put(`/users/${id}/role`, { role }),
  
  // Get user statistics (Admin)
  getStatistics: () => usersAPI.get('/users/statistics'),
  
  // Search users
  search: (query) => usersAPI.get('/users/search', { params: { q: query } })
}

export default usersService
