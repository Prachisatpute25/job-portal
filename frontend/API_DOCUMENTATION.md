# API Documentation

Complete API reference for all microservices endpoints.

## Table of Contents
1. [Authentication API](#authentication-api)
2. [Users API](#users-api)
3. [Jobs API](#jobs-api)
4. [Companies API](#companies-api)
5. [Applications API](#applications-api)
6. [Profiles API](#profiles-api)
7. [Resumes API](#resumes-api)
8. [Notifications API](#notifications-api)
9. [Admin API](#admin-api)

---

## Authentication API

**Base Path:** `/api/users`

### Register User
```javascript
POST /register
Body: {
  firstName: string,
  lastName: string,
  email: string,
  password: string,
  mobile: string
}
```

### Login
```javascript
POST /login
Body: {
  email: string,
  password: string
}
Response: {
  token: string,
  user: UserObject
}
```

### Get Current User
```javascript
GET /me
Headers: { Authorization: "Bearer {token}" }
```

### Forgot Password
```javascript
POST /forgot-password
Body: { email: string }
```

### Reset Password
```javascript
POST /reset-password
Body: {
  token: string,
  newPassword: string
}
```

---

## Users API

**Base Path:** `/api/users`

### Get All Users (Admin)
```javascript
GET /
Query Params: page, size, sort
```

### Get User by ID
```javascript
GET /{id}
```

### Update User Profile
```javascript
PUT /{id}
Body: {
  firstName: string,
  lastName: string,
  email: string,
  mobile: string
}
```

### Delete User (Admin)
```javascript
DELETE /{id}
```

### Search Users
```javascript
GET /search?q={query}
```

### Get User Statistics (Admin)
```javascript
GET /statistics
```

---

## Jobs API

**Base Path:** `/api/jobs`

### Get All Jobs
```javascript
GET /
Query Params: page, size, location, category, type
```

### Get Job by ID
```javascript
GET /{id}
```

### Create Job (Employer/Admin)
```javascript
POST /
Body: {
  title: string,
  description: string,
  location: string,
  salary: number,
  jobType: string,
  experienceLevel: string,
  companyId: number,
  skills: string[]
}
```

### Update Job
```javascript
PUT /{id}
Body: JobObject
```

### Delete Job
```javascript
DELETE /{id}
```

### Search Jobs
```javascript
GET /search
Query Params: q, location, type, salary
```

### Get Featured Jobs
```javascript
GET /featured
```

### Get Recent Jobs
```javascript
GET /recent?limit=10
```

### Get Jobs by Company
```javascript
GET /company/{companyId}
```

### Get Jobs by Location
```javascript
GET /location?location={location}
```

### Get Jobs by Category
```javascript
GET /category?category={category}
```

---

## Companies API

**Base Path:** `/api/companies`

### Get All Companies
```javascript
GET /
Query Params: page, size, location
```

### Get Company by ID
```javascript
GET /{id}
```

### Create Company (Admin)
```javascript
POST /
Body: {
  name: string,
  description: string,
  location: string,
  website: string,
  employeeCount: number
}
```

### Update Company
```javascript
PUT /{id}
Body: CompanyObject
```

### Delete Company
```javascript
DELETE /{id}
```

### Search Companies
```javascript
GET /search?q={query}
```

### Get Featured Companies
```javascript
GET /featured
```

### Get Companies by Location
```javascript
GET /location?location={location}
```

---

## Applications API

**Base Path:** `/api/applications`

### Get All Applications
```javascript
GET /
Query Params: page, size, status
```

### Get Application by ID
```javascript
GET /{id}
```

### Create Application (Apply for Job)
```javascript
POST /
Body: {
  userId: number,
  jobId: number,
  coverLetter: string
}
```

### Update Application Status
```javascript
PUT /{id}/status
Body: { status: "PENDING" | "ACCEPTED" | "REJECTED" | "REVIEWING" }
```

### Delete Application
```javascript
DELETE /{id}
```

### Get Applications by User
```javascript
GET /user/{userId}
```

### Get Applications by Job
```javascript
GET /job/{jobId}
```

### Get Applications by Company
```javascript
GET /company/{companyId}
```

### Withdraw Application
```javascript
PUT /{id}/withdraw
```

### Get Application Statistics
```javascript
GET /statistics
```

---

## Profiles API

**Base Path:** `/api/profiles`

### Job Seeker Profile

#### Get Profile
```javascript
GET /jobseeker/{userId}
```

#### Create Profile
```javascript
POST /jobseeker
Body: {
  userId: number,
  bio: string,
  skills: string[],
  experience: ExperienceObject[],
  education: EducationObject[]
}
```

#### Update Profile
```javascript
PUT /jobseeker/{userId}
Body: ProfileObject
```

#### Add Education
```javascript
POST /jobseeker/{userId}/education
Body: {
  institution: string,
  degree: string,
  fieldOfStudy: string,
  startDate: date,
  endDate: date
}
```

#### Update Education
```javascript
PUT /jobseeker/{userId}/education/{educationId}
Body: EducationObject
```

#### Delete Education
```javascript
DELETE /jobseeker/{userId}/education/{educationId}
```

#### Add Experience
```javascript
POST /jobseeker/{userId}/experience
Body: {
  company: string,
  position: string,
  description: string,
  startDate: date,
  endDate: date
}
```

#### Update Experience
```javascript
PUT /jobseeker/{userId}/experience/{experienceId}
Body: ExperienceObject
```

#### Delete Experience
```javascript
DELETE /jobseeker/{userId}/experience/{experienceId}
```

#### Add Skill
```javascript
POST /jobseeker/{userId}/skills
Body: { skill: string }
```

#### Delete Skill
```javascript
DELETE /jobseeker/{userId}/skills/{skill}
```

### Employer Profile

#### Get Profile
```javascript
GET /employer/{userId}
```

#### Create Profile
```javascript
POST /employer
Body: {
  userId: number,
  companyId: number,
  position: string,
  department: string
}
```

#### Update Profile
```javascript
PUT /employer/{userId}
Body: EmployerProfileObject
```

---

## Resumes API

**Base Path:** `/api/resumes`

### Upload Resume
```javascript
POST /upload
Content-Type: multipart/form-data
Body: {
  file: File,
  userId: number
}
```

### Get Resume by User
```javascript
GET /user/{userId}
```

### Get Resume by ID
```javascript
GET /{id}
```

### Download Resume
```javascript
GET /{id}/download
Response: File (blob)
```

### Delete Resume
```javascript
DELETE /{id}
```

### Update Resume
```javascript
PUT /{id}
Content-Type: multipart/form-data
Body: { file: File }
```

### Parse Resume
```javascript
POST /parse
Content-Type: multipart/form-data
Body: { file: File }
Response: {
  name: string,
  email: string,
  phone: string,
  skills: string[],
  experience: ExperienceObject[],
  education: EducationObject[]
}
```

---

## Notifications API

**Base Path:** `/api/notifications`

### Get Notifications by User
```javascript
GET /user/{userId}
```

### Get Unread Notifications
```javascript
GET /user/{userId}/unread
```

### Mark as Read
```javascript
PUT /{id}/read
```

### Mark All as Read
```javascript
PUT /user/{userId}/read-all
```

### Delete Notification
```javascript
DELETE /{id}
```

### Delete All Notifications
```javascript
DELETE /user/{userId}/all
```

### Get Notification Count
```javascript
GET /user/{userId}/count
```

### Send Notification (Admin)
```javascript
POST /
Body: {
  userId: number,
  title: string,
  message: string,
  type: string
}
```

---

## Admin API

**Base Path:** `/api/admin`

### Dashboard Statistics
```javascript
GET /dashboard/stats
Response: {
  totalUsers: number,
  totalJobs: number,
  totalCompanies: number,
  totalApplications: number
}
```

### User Management

#### Get All Users
```javascript
GET /users
Query Params: page, size, role, status
```

#### Get User by ID
```javascript
GET /users/{id}
```

#### Update User
```javascript
PUT /users/{id}
Body: UserObject
```

#### Delete User
```javascript
DELETE /users/{id}
```

#### Block User
```javascript
PUT /users/{id}/block
```

#### Unblock User
```javascript
PUT /users/{id}/unblock
```

#### Update User Role
```javascript
PUT /users/{id}/role
Body: { role: "USER" | "ADMIN" | "EMPLOYER" }
```

### Job Management

#### Get All Jobs
```javascript
GET /jobs
Query Params: page, size, status
```

#### Approve Job
```javascript
PUT /jobs/{id}/approve
```

#### Reject Job
```javascript
PUT /jobs/{id}/reject
```

#### Delete Job
```javascript
DELETE /jobs/{id}
```

#### Feature Job
```javascript
PUT /jobs/{id}/feature
```

#### Unfeature Job
```javascript
PUT /jobs/{id}/unfeature
```

### Company Management

#### Get All Companies
```javascript
GET /companies
Query Params: page, size, verified
```

#### Approve Company
```javascript
PUT /companies/{id}/approve
```

#### Reject Company
```javascript
PUT /companies/{id}/reject
```

#### Delete Company
```javascript
DELETE /companies/{id}
```

#### Verify Company
```javascript
PUT /companies/{id}/verify
```

### Application Management

#### Get All Applications
```javascript
GET /applications
Query Params: page, size, status
```

#### Get Application by ID
```javascript
GET /applications/{id}
```

#### Delete Application
```javascript
DELETE /applications/{id}
```

### Reports

#### User Report
```javascript
GET /reports/users
Query Params: startDate, endDate
```

#### Job Report
```javascript
GET /reports/jobs
Query Params: startDate, endDate
```

#### Application Report
```javascript
GET /reports/applications
Query Params: startDate, endDate
```

#### Revenue Report
```javascript
GET /reports/revenue
Query Params: startDate, endDate
```

### System Settings

#### Get Settings
```javascript
GET /settings
```

#### Update Settings
```javascript
PUT /settings
Body: SettingsObject
```

---

## Usage Examples

### Authentication Example
```javascript
import { authService } from './api/auth.api'

// Register
const registerUser = async () => {
  try {
    const response = await authService.register({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: 'password123',
      mobile: '1234567890'
    })
    console.log('User registered:', response.data)
  } catch (error) {
    console.error('Registration failed:', error)
  }
}

// Login
const loginUser = async () => {
  try {
    const response = await authService.login({
      email: 'john@example.com',
      password: 'password123'
    })
    localStorage.setItem('token', response.data.token)
    console.log('Login successful:', response.data)
  } catch (error) {
    console.error('Login failed:', error)
  }
}
```

### Jobs Example
```javascript
import { jobsService } from './api/jobs.api'

// Get all jobs
const fetchJobs = async () => {
  try {
    const response = await jobsService.getAll({ page: 0, size: 10 })
    console.log('Jobs:', response.data)
  } catch (error) {
    console.error('Error fetching jobs:', error)
  }
}

// Create job
const createJob = async () => {
  try {
    const response = await jobsService.create({
      title: 'Software Engineer',
      description: 'We are looking for a talented software engineer...',
      location: 'San Francisco, CA',
      salary: 120000,
      jobType: 'Full-time',
      experienceLevel: 'Mid-level',
      companyId: 1,
      skills: ['JavaScript', 'React', 'Node.js']
    })
    console.log('Job created:', response.data)
  } catch (error) {
    console.error('Error creating job:', error)
  }
}
```

### Applications Example
```javascript
import { applicationsService } from './api/applications.api'

// Apply for job
const applyForJob = async () => {
  try {
    const response = await applicationsService.create({
      userId: 1,
      jobId: 5,
      coverLetter: 'I am very interested in this position...'
    })
    console.log('Application submitted:', response.data)
  } catch (error) {
    console.error('Error submitting application:', error)
  }
}

// Get my applications
const getMyApplications = async (userId) => {
  try {
    const response = await applicationsService.getByUser(userId)
    console.log('My applications:', response.data)
  } catch (error) {
    console.error('Error fetching applications:', error)
  }
}
```

---

## Error Handling

All API calls return promises and should be wrapped in try-catch blocks:

```javascript
try {
  const response = await apiService.someMethod()
  // Handle success
} catch (error) {
  if (error.response) {
    // Server responded with error
    console.error('Error:', error.response.data.message)
  } else if (error.request) {
    // Request made but no response
    console.error('No response from server')
  } else {
    // Something else happened
    console.error('Error:', error.message)
  }
}
```

---

## Authentication Token

All authenticated requests automatically include the JWT token from localStorage:

```javascript
// Token is automatically added to headers
const token = localStorage.getItem('token')
// Authorization: Bearer {token}
```

To manually set the token:

```javascript
localStorage.setItem('token', 'your-jwt-token')
```

To remove the token (logout):

```javascript
localStorage.removeItem('token')
localStorage.removeItem('user')
```
