import axios from 'axios'

const API_BASE_URL = '/api'

// Create axios instance with default config
const authAPI = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to requests if available
authAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authService = {
  // User Registration
  register: (userData) => authAPI.post('/users/register', userData),
  
  // User Login
  login: (credentials) => authAPI.post('/users/login', credentials),
  
  // Get Current User
  getCurrentUser: () => authAPI.get('/users/me'),
  
  // Logout
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    return Promise.resolve()
  },
  
  // Refresh Token
  refreshToken: () => authAPI.post('/users/refresh-token'),
  
  // Forgot Password
  forgotPassword: (email) => authAPI.post('/users/forgot-password', { email }),
  
  // Reset Password
  resetPassword: (token, newPassword) => authAPI.post('/users/reset-password', { token, newPassword })
}

export default authService
