import { useQuery } from 'react-query'
import { usersAPI, jobsAPI, companiesAPI, applicationsAPI } from '../../services/api'
import { Users, Briefcase, Building2, FileText, TrendingUp, Activity } from 'lucide-react'
import { Link } from 'react-router-dom'

function AdminDashboard() {
  const { data: users } = useQuery('allUsers', () => usersAPI.getAll())
  const { data: jobs } = useQuery('allJobs', () => jobsAPI.getAll())
  const { data: companies } = useQuery('allCompanies', () => companiesAPI.getAll())
  const { data: applications } = useQuery('allApplications', () => applicationsAPI.getAll())

  const stats = [
    {
      name: 'Total Users',
      value: users?.data?.length || 0,
      icon: Users,
      color: 'bg-blue-500',
      link: '/admin/users'
    },
    {
      name: 'Total Jobs',
      value: jobs?.data?.length || 0,
      icon: Briefcase,
      color: 'bg-green-500',
      link: '/admin/jobs'
    },
    {
      name: 'Total Companies',
      value: companies?.data?.length || 0,
      icon: Building2,
      color: 'bg-purple-500',
      link: '/admin/companies'
    },
    {
      name: 'Total Applications',
      value: applications?.data?.length || 0,
      icon: FileText,
      color: 'bg-yellow-500',
      link: '/admin/applications'
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your job portal platform</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <Link key={stat.name} to={stat.link} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <Activity className="h-6 w-6 mr-2 text-primary-600" />
              Recent Applications
            </h2>
            <div className="space-y-3">
              {applications?.data?.slice(0, 5).map((app) => (
                <div key={app.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium text-gray-900">Application #{app.id}</p>
                    <p className="text-sm text-gray-600">User ID: {app.userId}</p>
                  </div>
                  <span className={`badge ${
                    app.status === 'ACCEPTED' ? 'badge-success' :
                    app.status === 'PENDING' ? 'badge-warning' : 'badge-info'
                  }`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <TrendingUp className="h-6 w-6 mr-2 text-primary-600" />
              Recent Jobs
            </h2>
            <div className="space-y-3">
              {jobs?.data?.slice(0, 5).map((job) => (
                <div key={job.id} className="p-3 bg-gray-50 rounded">
                  <p className="font-medium text-gray-900">{job.title}</p>
                  <p className="text-sm text-gray-600">{job.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <Link to="/admin/users" className="card hover:shadow-lg transition text-center">
            <Users className="h-10 w-10 text-primary-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900">Manage Users</h3>
          </Link>
          <Link to="/admin/jobs" className="card hover:shadow-lg transition text-center">
            <Briefcase className="h-10 w-10 text-primary-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900">Manage Jobs</h3>
          </Link>
          <Link to="/admin/companies" className="card hover:shadow-lg transition text-center">
            <Building2 className="h-10 w-10 text-primary-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900">Manage Companies</h3>
          </Link>
          <Link to="/admin/applications" className="card hover:shadow-lg transition text-center">
            <FileText className="h-10 w-10 text-primary-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900">Manage Applications</h3>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
