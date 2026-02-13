import { Link } from 'react-router-dom'
import { Briefcase, Github, Linkedin, Twitter } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Briefcase className="h-8 w-8 text-primary-500" />
              <span className="text-xl font-bold text-white">JobPortal</span>
            </div>
            <p className="text-sm text-gray-400">
              Find your dream job with our comprehensive job portal platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/jobs" className="hover:text-primary-500 transition">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link to="/companies" className="hover:text-primary-500 transition">
                  Companies
                </Link>
              </li>
              <li>
                <Link to="/my-applications" className="hover:text-primary-500 transition">
                  My Applications
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  Career Advice
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  Resume Tips
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-500 transition">
                  Interview Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-500 transition">
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-primary-500 transition">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="#" className="hover:text-primary-500 transition">
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} JobPortal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
