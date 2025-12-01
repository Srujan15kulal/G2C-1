'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import BottomNav from '@/components/BottomNav'
import Card from '@/components/Card'
import {
  Award,
  ExternalLink,
  CheckCircle,
  Clock,
  Star,
  Target
} from 'lucide-react'

interface RequiredCertificate {
  id: string
  title: string
  provider: string
  category: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  duration: string
  cost: string
  description: string
  url: string
  priority: 'High' | 'Medium' | 'Low'
  completed?: boolean
}

export default function RequiredCertificatesPage() {
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([])
  const [selectedStream, setSelectedStream] = useState<string>('')
  const [selectedCareer, setSelectedCareer] = useState<string>('')
  const [requiredCerts, setRequiredCerts] = useState<RequiredCertificate[]>([])
  const [filterCategory, setFilterCategory] = useState<string>('all')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchUserPreferences()
  }, [])

  const fetchUserPreferences = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/user/progress')
      let companies: string[] = []
      let stream = ''
      let career = ''

      if (res.ok) {
        const data = await res.json()
        companies = data.onboarding?.companies || []
        stream = data.onboarding?.stream || ''
        career = data.onboarding?.careerPath || ''

        setSelectedCompanies(companies)
        setSelectedStream(stream)
        setSelectedCareer(career)
      }

      const recommendRes = await fetch('/api/recommendations/certificates')
      if (recommendRes.ok) {
        const recommendData = await recommendRes.json()
        if (recommendData.recommendations && recommendData.recommendations.length > 0) {
          setRequiredCerts(recommendData.recommendations)
        } else {
          const fallbackCerts = generateRequiredCertificates(companies, stream, career)
          setRequiredCerts(fallbackCerts)
        }
      } else {
        const fallbackCerts = generateRequiredCertificates(companies, stream, career)
        setRequiredCerts(fallbackCerts)
      }
    } catch (error) {
      console.error('Failed to fetch data:', error)
      try {
        const res = await fetch('/api/user/progress')
        if (res.ok) {
          const data = await res.json()
          const companies = data.onboarding?.companies || []
          const stream = data.onboarding?.stream || ''
          const career = data.onboarding?.careerPath || ''
          const fallbackCerts = generateRequiredCertificates(companies, stream, career)
          setRequiredCerts(fallbackCerts)
          return
        }
      } catch { }
      setRequiredCerts(generateRequiredCertificates([], '', ''))
    } finally {
      setIsLoading(false)
    }
  }

  const generateRequiredCertificates = (
    companies: string[],
    stream: string,
    career: string
  ): RequiredCertificate[] => {
    const baseCertificates: RequiredCertificate[] = [
      {
        id: '1',
        title: 'AWS Cloud Practitioner',
        provider: 'Amazon Web Services',
        category: 'cloud',
        difficulty: 'Beginner',
        duration: '3-4 weeks',
        cost: 'Free',
        description: 'Foundation level certification for AWS cloud services',
        url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
        priority: 'High'
      },
      {
        id: '2',
        title: 'Microsoft Azure Fundamentals',
        provider: 'Microsoft',
        category: 'cloud',
        difficulty: 'Beginner',
        duration: '2-3 weeks',
        cost: 'Free',
        description: 'Basic understanding of cloud concepts and Azure services',
        url: 'https://docs.microsoft.com/en-us/certifications/azure-fundamentals/',
        priority: 'Medium'
      },
      {
        id: '3',
        title: 'Google Cloud Digital Leader',
        provider: 'Google',
        category: 'cloud',
        difficulty: 'Beginner',
        duration: '2-3 weeks',
        cost: 'Free',
        description: 'Digital transformation and Google Cloud fundamentals',
        url: 'https://cloud.google.com/certification/cloud-digital-leader',
        priority: 'Medium'
      },
      {
        id: '4',
        title: 'CompTIA A+',
        provider: 'CompTIA',
        category: 'hardware',
        difficulty: 'Intermediate',
        duration: '3-4 months',
        cost: '$232',
        description: 'IT fundamentals and hardware support certification',
        url: 'https://www.comptia.org/certifications/a',
        priority: 'High'
      },
      {
        id: '5',
        title: 'Cisco CCNA',
        provider: 'Cisco',
        category: 'networking',
        difficulty: 'Intermediate',
        duration: '4-6 months',
        cost: '$300',
        description: 'Cisco networking fundamentals and routing',
        url: 'https://www.cisco.com/c/en/us/training-events/training-certifications/certifications/associate/ccna.html',
        priority: 'High'
      },
      {
        id: '6',
        title: 'Python Programming',
        provider: 'Coursera/edX',
        category: 'programming',
        difficulty: 'Beginner',
        duration: '2-3 months',
        cost: 'Free-$50',
        description: 'Learn Python programming fundamentals',
        url: 'https://www.coursera.org/specializations/python',
        priority: 'High'
      },
      {
        id: '7',
        title: 'Machine Learning Specialization',
        provider: 'Coursera',
        category: 'ai-ml',
        difficulty: 'Advanced',
        duration: '6-8 months',
        cost: '$49/month',
        description: 'Comprehensive machine learning course by Andrew Ng',
        url: 'https://www.coursera.org/specializations/machine-learning-introduction',
        priority: 'Medium'
      },
      {
        id: '8',
        title: 'Data Science Professional',
        provider: 'IBM',
        category: 'data-science',
        difficulty: 'Intermediate',
        duration: '4-6 months',
        cost: '$39/month',
        description: 'Data science and analytics certification',
        url: 'https://www.coursera.org/professional-certificates/ibm-data-science',
        priority: 'Medium'
      }
    ]

    let filteredCerts = baseCertificates

    if (companies.includes('google')) {
      filteredCerts.push({
        id: '9',
        title: 'Google IT Support Professional',
        provider: 'Google',
        category: 'support',
        difficulty: 'Beginner',
        duration: '6 months',
        cost: 'Free',
        description: 'IT support fundamentals and troubleshooting',
        url: 'https://www.coursera.org/professional-certificates/google-it-support',
        priority: 'High'
      })
    }

    if (companies.includes('microsoft')) {
      filteredCerts.push({
        id: '10',
        title: 'Microsoft 365 Certified: Modern Desktop Administrator',
        provider: 'Microsoft',
        category: 'administration',
        difficulty: 'Intermediate',
        duration: '3-4 months',
        cost: '$165',
        description: 'Microsoft 365 administration and management',
        url: 'https://docs.microsoft.com/en-us/certifications/modern-desktop/',
        priority: 'High'
      })
    }

    if (companies.includes('intel') || companies.includes('amd')) {
      filteredCerts.push({
        id: '11',
        title: 'CompTIA Network+',
        provider: 'CompTIA',
        category: 'networking',
        difficulty: 'Intermediate',
        duration: '3-4 months',
        cost: '$338',
        description: 'Networking fundamentals and infrastructure',
        url: 'https://www.comptia.org/certifications/network',
        priority: 'High'
      })
    }

    return filteredCerts
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800'
      case 'Medium': return 'bg-yellow-100 text-yellow-800'
      case 'Low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800'
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'Advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const categories = [
    { id: 'all', name: 'All Certificates' },
    { id: 'cloud', name: 'Cloud Computing' },
    { id: 'programming', name: 'Programming' },
    { id: 'networking', name: 'Networking' },
    { id: 'ai-ml', name: 'AI & Machine Learning' },
    { id: 'data-science', name: 'Data Science' },
    { id: 'hardware', name: 'Hardware' },
    { id: 'support', name: 'IT Support' },
    { id: 'administration', name: 'Administration' }
  ]

  const filteredCertificates = filterCategory === 'all'
    ? requiredCerts
    : requiredCerts.filter(cert => cert.category === filterCategory)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar showSettings={true} showProfile={true} />

      <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Required Certificates
          </h1>
          <p className="text-gray-600">
            Recommended certifications based on your stream and career goals
          </p>
        </div>

        {selectedStream && (
          <Card className="p-6 mb-8 bg-primary-50 border-primary-200">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <Target className="w-8 h-8 text-primary-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Your Profile</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Stream:</span>
                    <span className="ml-2 font-medium text-gray-900">{selectedStream}</span>
                  </div>
                  {selectedCareer && (
                    <div>
                      <span className="text-gray-600">Career Path:</span>
                      <span className="ml-2 font-medium text-gray-900">{selectedCareer}</span>
                    </div>
                  )}
                  {selectedCompanies.length > 0 && (
                    <div>
                      <span className="text-gray-600">Target Companies:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {selectedCompanies.map((company) => (
                          <span
                            key={company}
                            className="inline-block px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-md"
                          >
                            {company}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        )}

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilterCategory(category.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filterCategory === category.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-4" />
            <p className="text-gray-600">Loading certificate recommendations...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCertificates.map((certificate) => (
              <Card key={certificate.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="flex-shrink-0">
                      <Award className="w-8 h-8 text-primary-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 text-lg mb-1">
                        {certificate.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">{certificate.provider}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(certificate.priority)}`}>
                    {certificate.priority}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-4">{certificate.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`px-2 py-1 text-xs font-medium rounded ${getDifficultyColor(certificate.difficulty)}`}>
                    {certificate.difficulty}
                  </span>
                  <span className="px-2 py-1 text-xs font-medium rounded bg-blue-100 text-blue-800 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {certificate.duration}
                  </span>
                  <span className="px-2 py-1 text-xs font-medium rounded bg-purple-100 text-purple-800">
                    {certificate.cost}
                  </span>
                </div>

                <a
                  href={certificate.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  Learn More
                  <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </Card>
            ))}
          </div>
        )}

        {!isLoading && filteredCertificates.length === 0 && (
          <Card className="p-12 text-center">
            <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No certificates found
            </h3>
            <p className="text-gray-600">
              Try selecting a different category or update your profile preferences.
            </p>
          </Card>
        )}
      </div>

      <BottomNav />
    </div>
  )
}
