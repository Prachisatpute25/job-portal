import { useQuery } from 'react-query'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { applicationsAPI, jobsAPI } from '../services/api'
import { Briefcase, FileText, Bell, TrendingUp, Clock, CheckCircle } from 'lucide-react'

function Dashboard() {
  const { user } = useAuthStore()
  const { data: applications } = useQuery(['myApplications', user?.id], () =>
    applicationsAPI.getByUser(user.id)
  )
  const { data: jobs } = useQuery('recentJobs', () => jobsAPI.getAll({ limit: 5 }))

  const stats = [
    {
      name: 'Total Applications',
      value: applications?.data?.length || 0,
      icon: FileText,
      color: 'bg-blue-500',
    },
    {
      name: 'Pending',
      value: applications?.data?.filter(a => a.status === 'PENDING').length || 0,
      icon: Clock,
      color: 'bg-yellow-500',
    },
    {
      name: 'Accepted',
      value: applications?.data?.filter(a => a.status === 'ACCEPTED').length || 0,
      icon: CheckCircle,
      color: 'bg-green-500',
    },
    {
      name: 'Profile Views',
      value: '0',
      icon: TrendingUp,
      color: 'bg-purple-500',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.firstName}!
          </h1>
          <p className="text-gray-600">Here's what's happening with your job search</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Applications */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Applications</h2>
              <Link to="/my-applications" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {applications?.data?.slice(0, 5).map((application) => (
                <div key={application.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{application.jobTitle || 'Job Title'}</h3>
                    <p className="text-sm text-gray-600">{application.companyName || 'Company'}</p>
                  </div>
                  <span className={`badge ${
                    application.status === 'ACCEPTED' ? 'badge-success' :
                    application.status === 'PENDING' ? 'badge-warning' :
                    'badge-info'
                  }`}>
                    {application.status}
                  </span>
                </div>
              ))}
              {(!applications?.data || applications.data.length === 0) && (
                <div className="text-center py-8 text-gray-500">
                  <FileText className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                  <p>No applications yet</p>
                  <Link to="/jobs" className="text-primary-600 hover:text-primary-700 text-sm mt-2 inline-block">
                    Browse Jobs
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Recommended Jobs */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recommended Jobs</h2>
              <Link to="/jobs" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {jobs?.data?.slice(0, 5).map((job) => (
                <Link
                  key={job.id}
                  to={`/jobs/${job.id}`}
                  className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                >
                  <h3 className="font-semibold text-gray-900 mb-1">{job.title}</h3>
                  <p className="text-sm text-gray-600">{job.companyName || 'Company'}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="badge badge-info text-xs">{job.location}</span>
                    <span className="badge badge-success text-xs">{job.jobType || 'Full-time'}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/jobs" className="card hover:shadow-lg transition-shadow text-center">
            <Briefcase className="h-12 w-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Browse Jobs</h3>
            <p className="text-gray-600 text-sm">Explore new opportunities</p>
          </Link>
          <Link to="/my-applications" className="card hover:shadow-lg transition-shadow text-center">
            <FileText className="h-12 w-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">My Applications</h3>
            <p className="text-gray-600 text-sm">Track your applications</p>
          </Link>
          <Link to="/profile" className="card hover:shadow-lg transition-shadow text-center">
            <Bell className="h-12 w-12 text-primary-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Update Profile</h3>
            <p className="text-gray-600 text-sm">Keep your profile current</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
