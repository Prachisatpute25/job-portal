import { useParams, Link } from 'react-router-dom'
import { useQuery } from 'react-query'
import { companiesAPI, jobsAPI } from '../services/api'
import { Building2, MapPin, Globe, Briefcase } from 'lucide-react'

function CompanyDetails() {
  const { id } = useParams()
  const { data: company, isLoading } = useQuery(['company', id], () => companiesAPI.getById(id))
  const { data: jobs } = useQuery(['companyJobs', id], () => jobsAPI.getAll({ companyId: id }))

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  const companyData = company?.data

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card mb-8">
          <div className="flex items-start space-x-6">
            <div className="w-24 h-24 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Building2 className="h-12 w-12 text-primary-600" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{companyData?.name}</h1>
              <div className="flex flex-wrap gap-4 text-gray-600 mb-4">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  {companyData?.location}
                </div>
                {companyData?.website && (
                  <a href={companyData.website} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary-600">
                    <Globe className="h-5 w-5 mr-2" />
                    Website
                  </a>
                )}
              </div>
              <p className="text-gray-700">{companyData?.description}</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Open Positions</h2>
          <div className="space-y-4">
            {jobs?.data?.map((job) => (
              <Link key={job.id} to={`/jobs/${job.id}`} className="card hover:shadow-lg transition-shadow block">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {job.location}
                  </div>
                  <div className="flex items-center">
                    <Briefcase className="h-4 w-4 mr-1" />
                    {job.jobType || 'Full-time'}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CompanyDetails
