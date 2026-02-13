import { useState, useEffect } from 'react'
import { AlertCircle, CheckCircle, XCircle } from 'lucide-react'

function ServerStatus() {
  const [status, setStatus] = useState('checking')
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    checkServerStatus()
    const interval = setInterval(checkServerStatus, 30000) // Check every 30 seconds
    return () => clearInterval(interval)
  }, [])

  const checkServerStatus = async () => {
    try {
      const response = await fetch('http://localhost:8080/actuator/health', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      })
      
      if (response.ok) {
        setStatus('online')
        setShowBanner(false)
      } else {
        setStatus('error')
        setShowBanner(true)
      }
    } catch (error) {
      setStatus('offline')
      setShowBanner(true)
    }
  }

  if (!showBanner) return null

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 ${
      status === 'offline' ? 'bg-red-600' : 'bg-yellow-600'
    } text-white px-4 py-3 shadow-lg`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center">
          {status === 'offline' ? (
            <XCircle className="h-5 w-5 mr-2" />
          ) : (
            <AlertCircle className="h-5 w-5 mr-2" />
          )}
          <span className="font-medium">
            {status === 'offline' 
              ? 'Backend services are not running. Please start the backend servers.'
              : 'Backend services are experiencing issues.'}
          </span>
        </div>
        <button
          onClick={() => setShowBanner(false)}
          className="text-white hover:text-gray-200"
        >
          ✕
        </button>
      </div>
    </div>
  )
}

export default ServerStatus
