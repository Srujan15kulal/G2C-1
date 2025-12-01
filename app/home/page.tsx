'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/Navbar'
import BottomNav from '@/components/BottomNav'
import Card from '@/components/Card'
import { 
  TrendingUp, 
  Target, 
  BookOpen, 
  Award, 
  Calendar,
  CheckCircle,
  Clock,
  Star
} from 'lucide-react'

export default function HomePage() {
  const [userData, setUserData] = useState({
    name: 'John Doe',
    college: 'Engineering College',
    year: '3rd Year',
    overallProgress: 15,
    totalSkills: 33,
    completedTests: 8,
    certificates: 5,
    upcomingDeadlines: [
      { id: 1, title: 'Python Certification', date: '2024-02-15', type: 'certificate' },
      { id: 2, title: 'Mock Test - Data Structures', date: '2024-02-20', type: 'test' },
    ]
  })

  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([])
  const router = useRouter()

  useEffect(() => {
    // Load user data from localStorage
    const companies = JSON.parse(localStorage.getItem('selectedCompanies') || '[]')
    setSelectedCompanies(companies)
  }, [])

  const quickActions = [
    {
      id: 'roadmap',
      title: 'View Roadmap',
      description: 'Check your year-wise progress',
      icon: Target,
      color: 'bg-blue-500',
      href: '/roadmap'
    },
    {
      id: 'mocktest',
      title: 'Take Mock Test',
      description: 'Practice with AI-generated questions',
      icon: BookOpen,
      color: 'bg-green-500',
      href: '/mocktest'
    },
    {
      id: 'certificates',
      title: 'Upload Certificate',
      description: 'Add your achievements',
      icon: Award,
      color: 'bg-purple-500',
      href: '/certificates'
    },
    {
      id: 'profile',
      title: 'Update Profile',
      description: 'Edit your information',
      icon: Star,
      color: 'bg-orange-500',
      href: '/profile'
    }
  ]

  const handleQuickAction = (href: string) => {
    router.push(href)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar showSettings={true} showProfile={true} />
      
      <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome back, {userData.name}! 👋
          </h1>
          <p className="text-gray-600">
            {userData.college} • {userData.year}
          </p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Overall Progress</p>
                <p className="text-2xl font-bold text-gray-900">
                  {userData.overallProgress}/{userData.totalSkills}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Tests Completed</p>
                <p className="text-2xl font-bold text-gray-900">{userData.completedTests}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Certificates</p>
                <p className="text-2xl font-bold text-gray-900">{userData.certificates}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Selected Companies */}
        {selectedCompanies.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Target Companies</h2>
            <div className="flex flex-wrap gap-2">
              {selectedCompanies.map((company) => (
                <span
                  key={company}
                  className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {company.charAt(0).toUpperCase() + company.slice(1)}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <Card
                  key={action.id}
                  onClick={() => handleQuickAction(action.href)}
                  className="p-6 cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${action.color} rounded-full flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Deadlines</h2>
          <div className="space-y-3">
            {userData.upcomingDeadlines.map((deadline) => (
              <Card key={deadline.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      deadline.type === 'certificate' ? 'bg-purple-100' : 'bg-green-100'
                    }`}>
                      {deadline.type === 'certificate' ? (
                        <Award className="w-4 h-4 text-purple-600" />
                      ) : (
                        <BookOpen className="w-4 h-4 text-green-600" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{deadline.title}</h3>
                      <p className="text-sm text-gray-600">Due: {deadline.date}</p>
                    </div>
                  </div>
                  <Clock className="w-4 h-4 text-gray-400" />
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <Card className="p-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Completed Python Basics Mock Test</span>
                <span className="text-sm text-gray-500">2 days ago</span>
              </div>
              <div className="flex items-center space-x-3">
                <Award className="w-5 h-5 text-purple-500" />
                <span className="text-gray-700">Uploaded AWS Cloud Practitioner Certificate</span>
                <span className="text-sm text-gray-500">1 week ago</span>
              </div>
              <div className="flex items-center space-x-3">
                <Target className="w-5 h-5 text-blue-500" />
                <span className="text-gray-700">Updated roadmap progress for Year 2</span>
                <span className="text-sm text-gray-500">1 week ago</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
      
      <BottomNav />
    </div>
  )
}

