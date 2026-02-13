import { toast } from 'react-toastify'

export const handleApiError = (error, customMessage = null) => {
  console.error('API Error:', error)

  if (error.response) {
    // Server responded with error status
    const status = error.response.status
    const message = error.response.data?.message || error.response.data?.error || 'An error occurred'

    switch (status) {
      case 400:
        toast.error(customMessage || message || 'Invalid request')
        break
      case 401:
        toast.error('Please login to continue')
        // Redirect to login
        window.location.href = '/login'
        break
      case 403:
        toast.error('You do not have permission to perform this action')
        break
      case 404:
        toast.error(customMessage || 'Resource not found')
        break
      case 500:
        toast.error(customMessage || 'Server error. Please try again later.')
        break
      case 503:
        toast.error('Service temporarily unavailable. Please try again later.')
        break
      default:
        toast.error(customMessage || message || 'An unexpected error occurred')
    }

    return {
      status,
      message,
      data: error.response.data
    }
  } else if (error.request) {
    // Request made but no response received
    toast.error('Cannot connect to server. Please check if backend services are running.')
    return {
      status: 0,
      message: 'Network error - no response from server',
      data: null
    }
  } else {
    // Something else happened
    toast.error(customMessage || error.message || 'An unexpected error occurred')
    return {
      status: -1,
      message: error.message,
      data: null
    }
  }
}

export const isServerRunning = async () => {
  try {
    const response = await fetch('http://localhost:8080/actuator/health', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    })
    return response.ok
  } catch (error) {
    return false
  }
}

export default handleApiError
