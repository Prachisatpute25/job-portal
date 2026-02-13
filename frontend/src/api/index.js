// Central API export file
export { authService } from './auth.api'
export { usersService } from './users.api'
export { jobsService } from './jobs.api'
export { companiesService } from './companies.api'
export { applicationsService } from './applications.api'
export { profilesService } from './profiles.api'
export { resumesService } from './resumes.api'
export { notificationsService } from './notifications.api'
export { adminService } from './admin.api'

// Default export with all services
export default {
  auth: authService,
  users: usersService,
  jobs: jobsService,
  companies: companiesService,
  applications: applicationsService,
  profiles: profilesService,
  resumes: resumesService,
  notifications: notificationsService,
  admin: adminService
}
