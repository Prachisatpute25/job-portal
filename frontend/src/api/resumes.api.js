import axios from 'axios'

const API_BASE_URL = '/api'

const resumesAPI = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'multipart/form-data'
  }
})

resumesAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const resumesService = {
  // Upload resume
  upload: (userId, file) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('userId', userId)
    return resumesAPI.post('/resumes/upload', formData)
  },
  
  // Get resume by user ID
  getByUser: (userId) => resumesAPI.get(`/resumes/user/${userId}`),
  
  // Get resume by ID
  getById: (id) => resumesAPI.get(`/resumes/${id}`),
  
  // Download resume
  download: (id) => resumesAPI.get(`/resumes/${id}/download`, { responseType: 'blob' }),
  
  // Delete resume
  delete: (id) => resumesAPI.delete(`/resumes/${id}`),
  
  // Update resume
  update: (id, file) => {
    const formData = new FormData()
    formData.append('file', file)
    return resumesAPI.put(`/resumes/${id}`, formData)
  },
  
  // Parse resume (Extract information)
  parse: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return resumesAPI.post('/resumes/parse', formData)
  }
}

export default resumesService
