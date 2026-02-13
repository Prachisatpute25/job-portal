import axios from 'axios'

const API_BASE_URL = '/api'

const notificationsAPI = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

notificationsAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const notificationsService = {
  // Get all notifications for user
  getByUser: (userId) => notificationsAPI.get(`/notifications/user/${userId}`),
  
  // Get unread notifications
  getUnread: (userId) => notificationsAPI.get(`/notifications/user/${userId}/unread`),
  
  // Mark notification as read
  markAsRead: (id) => notificationsAPI.put(`/notifications/${id}/read`),
  
  // Mark all as read
  markAllAsRead: (userId) => notificationsAPI.put(`/notifications/user/${userId}/read-all`),
  
  // Delete notification
  delete: (id) => notificationsAPI.delete(`/notifications/${id}`),
  
  // Delete all notifications
  deleteAll: (userId) => notificationsAPI.delete(`/notifications/user/${userId}/all`),
  
  // Get notification count
  getCount: (userId) => notificationsAPI.get(`/notifications/user/${userId}/count`),
  
  // Send notification (Admin)
  send: (notificationData) => notificationsAPI.post('/notifications', notificationData)
}

export default notificationsService
