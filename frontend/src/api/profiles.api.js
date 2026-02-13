import axios from 'axios'

const API_BASE_URL = '/api'

const profilesAPI = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

profilesAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const profilesService = {
  // Job Seeker Profile
  jobSeeker: {
    // Get job seeker profile
    get: (userId) => profilesAPI.get(`/profiles/jobseeker/${userId}`),
    
    // Create job seeker profile
    create: (profileData) => profilesAPI.post('/profiles/jobseeker', profileData),
    
    // Update job seeker profile
    update: (userId, profileData) => profilesAPI.put(`/profiles/jobseeker/${userId}`, profileData),
    
    // Add education
    addEducation: (userId, education) => profilesAPI.post(`/profiles/jobseeker/${userId}/education`, education),
    
    // Update education
    updateEducation: (userId, educationId, education) => 
      profilesAPI.put(`/profiles/jobseeker/${userId}/education/${educationId}`, education),
    
    // Delete education
    deleteEducation: (userId, educationId) => 
      profilesAPI.delete(`/profiles/jobseeker/${userId}/education/${educationId}`),
    
    // Add experience
    addExperience: (userId, experience) => profilesAPI.post(`/profiles/jobseeker/${userId}/experience`, experience),
    
    // Update experience
    updateExperience: (userId, experienceId, experience) => 
      profilesAPI.put(`/profiles/jobseeker/${userId}/experience/${experienceId}`, experience),
    
    // Delete experience
    deleteExperience: (userId, experienceId) => 
      profilesAPI.delete(`/profiles/jobseeker/${userId}/experience/${experienceId}`),
    
    // Add skill
    addSkill: (userId, skill) => profilesAPI.post(`/profiles/jobseeker/${userId}/skills`, { skill }),
    
    // Delete skill
    deleteSkill: (userId, skill) => profilesAPI.delete(`/profiles/jobseeker/${userId}/skills/${skill}`)
  },
  
  // Employer Profile
  employer: {
    // Get employer profile
    get: (userId) => profilesAPI.get(`/profiles/employer/${userId}`),
    
    // Create employer profile
    create: (profileData) => profilesAPI.post('/profiles/employer', profileData),
    
    // Update employer profile
    update: (userId, profileData) => profilesAPI.put(`/profiles/employer/${userId}`, profileData)
  }
}

export default profilesService
