import { Link } from 'react-router-dom'
import { Search, Briefcase, Building2, Users, TrendingUp } from 'lucide-react'
import { useQuery } from 'react-query'
import { jobsAPI, companiesAPI } from '../services/api'

function Home() {
  const { data: jobs } = useQuery('featuredJobs', () => jobsAPI.getAll({ limit: 6 }))
  const { data: companies } = useQuery('featuredCompanies', () => companiesAPI.getAll({ limit: 4 }))

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find Your Dream Job Today
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Thousands of jobs in technology, marketing, customer support and more
            </p>
            
            {/* Search Bar */}
            <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-2 flex flex-col md:flex-row gap-2">
              <div className="flex-1 flex items-center px-4">
                <Search className="h-5 w-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Job title or keyword"
                  className="w-full py-2 text-gray-900 focus:outline-none"
                />
              </div>
              <div className="flex-1 flex items-center px-4 border-t md:border-t-0 md:border-l border-gray-200">
                <Building2 className="h-5 w-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Location"
                  className="w-full py-2 text-gray-900 focus:outline-none"
                />
              </div>
              <Link to="/jobs" className="btn btn-primary md:w-auto">
                Search Jobs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <Briefcase className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900">1000+</h3>
              <p className="text-gray-600">Active Jobs</p>
            </div>
            <div>
              <Building2 className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900">500+</h3>
              <p className="text-gray-600">Companies</p>
            </div>
            <div>
              <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900">10K+</h3>
              <p className="text-gray-600">Candidates</p>
            </div>
            <div>
              <TrendingUp className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900">5K+</h3>
              <p className="text-gray-600">Jobs Filled</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Jobs</h2>
            <p className="text-gray-600">Explore the latest job opportunities</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {jobs?.data?.slice(0, 6).map((job) => (
              <Link
                key={job.id}
                to={`/jobs/${job.id}`}
                className="card hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                <p className="text-gray-600 mb-4">{job.companyName || 'Company'}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="badge badge-info">{job.location}</span>
                  <span className="badge badge-success">{job.jobType || 'Full-time'}</span>
                </div>
                <p className="text-gray-700 line-clamp-2">{job.description}</p>
              </Link>
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/jobs" className="btn btn-primary">
              View All Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Top Companies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Top Companies</h2>
            <p className="text-gray-600">Join the best companies in the industry</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {companies?.data?.slice(0, 4).map((company) => (
              <Link
                key={company.id}
                to={`/companies/${company.id}`}
                className="card text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-10 w-10 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{company.name}</h3>
                <p className="text-gray-600 text-sm">{company.location}</p>
              </Link>
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/companies" className="btn btn-outline">
              View All Companies
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Create your account and start applying to jobs today
          </p>
          <Link to="/register" className="btn bg-white text-primary-600 hover:bg-gray-100">
            Sign Up Now
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
