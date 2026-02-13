import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation } from 'react-query'
import { toast } from 'react-toastify'
import { jobsAPI, applicationsAPI } from '../services/api'
import { useAuthStore } from '../store/authStore'
import { MapPin, Briefcase, DollarSign, Clock, Building2, Calendar } from 'lucide-react'

function JobDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated, user } = useAuthStore()
  const [showApplyModal, setShowApplyModal] = useState(false)
  const [coverLetter, setCoverLetter] = useState('')

  const { data: job, isLoading } = useQuery(['job', id], () => jobsAPI.getById(id))

  const applyMutation = useMutation(
    (data) => applicationsAPI.create(data),
    {
      onSuccess: () => {
        toast.success('Application submitted successfully!')
        setShowApplyModal(false)
        setCoverLetter('')
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || 'Failed to submit application')
      }
    }
  )

  const handleApply = () => {
    if (!isAuthenticated) {
      toast.info('Please login to apply for this job')
      navigate('/login')
      return
    }
    setShowApplyModal(true)
  }

  const submitApplication = () => {
    if (!coverLetter.trim()) {
      toast.error('Please write a cover letter')
      return
    }

    applyMutation.mutate({
      userId: user.id,
      jobId: parseInt(id),
      coverLetter
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  const jobData = job?.data

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card mb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{jobData?.title}</h1>
              <p className="text-xl text-gray-600">{jobData?.companyName || 'Company Name'}</p>
            </div>
            <button onClick={handleApply} className="btn btn-primary">
              Apply Now
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="flex items-center text-gray-600">
              <MapPin className="h-5 w-5 mr-2" />
              <span>{jobData?.location}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Briefcase className="h-5 w-5 mr-2" />
              <span>{jobData?.jobType || 'Full-time'}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Clock className="h-5 w-5 mr-2" />
              <span>{jobData?.experienceLevel || 'Mid-level'}</span>
            </div>
            {jobData?.salary && (
              <div className="flex items-center text-gray-600">
                <DollarSign className="h-5 w-5 mr-2" />
                <span>${jobData.salary.toLocaleString()}</span>
              </div>
            )}
          </div>

          <div className="border-t pt-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Job Description</h2>
            <p className="text-gray-700 whitespace-pre-line">{jobData?.description}</p>
          </div>

          {jobData?.skills && jobData.skills.length > 0 && (
            <div className="border-t pt-6 mt-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {jobData.skills.map((skill, index) => (
                  <span key={index} className="badge badge-info">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Apply for {jobData?.title}</h2>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cover Letter
              </label>
              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows="8"
                className="input"
                placeholder="Tell us why you're a great fit for this position..."
              />
            </div>

            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowApplyModal(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={submitApplication}
                disabled={applyMutation.isLoading}
                className="btn btn-primary"
              >
                {applyMutation.isLoading ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default JobDetails
