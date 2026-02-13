import { useQuery } from 'react-query'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { applicationsAPI } from '../services/api'
import { FileText, Calendar, Building2, MapPin, Clock, CheckCircle, XCircle } from 'lucide-react'
import { format } from 'date-fns'

function MyApplications() {
  const { user } = useAuthStore()
  const { data: applications, isLoading } = useQuery(
    ['myApplications', user?.id],
    () => applicationsAPI.getByUser(user.id)
  )

  const getStatusBadge = (status) => {
    const badges = {
      PENDING: 'badge-warning',
      ACCEPTED: 'badge-success',
      REJECTED: 'badge-danger',
      REVIEWING: 'badge-info'
    }
    return badges[status] || 'badge-info'
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ACCEPTED':
        return <CheckCircle className="h-5 w-5" />
      case 'REJECTED':
        return <XCircle className="h-5 w-5" />
      default:
        return <Clock className="h-5 w-5" />
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  const applicationsData = applications?.data || []

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Applications</h1>
          <p className="text-gray-600">
            Track and manage your job applications
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Total Applications</p>
            <p className="text-2xl font-bold text-gray-900">{applicationsData.length}</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Pending</p>
            <p className="text-2xl font-bold text-yellow-600">
              {applicationsData.filter(a => a.status === 'PENDING').length}
            </p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Accepted</p>
            <p className="text-2xl font-bold text-green-600">
              {applicationsData.filter(a => a.status === 'ACCEPTED').length}
            </p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Rejected</p>
            <p className="text-2xl font-bold text-red-600">
              {applicationsData.filter(a => a.status === 'REJECTED').length}
            </p>
          </div>
        </div>

        {/* Applications List */}
        <div className="space-y-4">
          {applicationsData.map((application) => (
            <div key={application.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <Link
                        to={`/jobs/${application.jobId}`}
                        className="text-xl font-semibold text-gray-900 hover:text-primary-600"
                      >
                        {application.jobTitle || 'Job Title'}
                      </Link>
                      <div className="flex items-center text-gray-600 mt-1">
                        <Building2 className="h-4 w-4 mr-1" />
                        <span className="mr-4">{application.companyName || 'Company'}</span>
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>{application.location || 'Location'}</span>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className={`badge ${getStatusBadge(application.status)} flex items-center`}>
                        {getStatusIcon(application.status)}
                        <span className="ml-1">{application.status}</span>
                      </span>
                    </div>
                  </div>

                  {application.coverLetter && (
                    <div className="mb-3">
                      <p className="text-sm font-medium text-gray-700 mb-1">Cover Letter:</p>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {application.coverLetter}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>
                      Applied on {application.appliedDate 
                        ? format(new Date(application.appliedDate), 'MMM dd, yyyy')
                        : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {applicationsData.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No applications yet
            </h3>
            <p className="text-gray-600 mb-6">
              Start applying to jobs to see them here
            </p>
            <Link to="/jobs" className="btn btn-primary">
              Browse Jobs
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default MyApplications
