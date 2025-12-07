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
    name: '',
    college: '',
    year: '',
    overallProgress: 0,
    totalSkills: 0,
    completedTests: 0,
    certificates: 0,
    upcomingDeadlines: [] as any[]
  })
  const [recentAchievements, setRecentAchievements] = useState<any[]>([])
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    fetchUserProgress()
    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    try {
      const [profileRes, statsRes, roadmapRes] = await Promise.all([
        fetch('/api/user/profile'),
        fetch('/api/user/stats'),
        fetch('/api/roadmap')
      ])

      if (profileRes.ok) {
        const profileData = await profileRes.json()
        if (profileData.profile) {
          setUserData(prev => ({
            ...prev,
            name: profileData.profile.name || 'Student',
            college: profileData.profile.college || 'Engineering College',
            year: profileData.profile.year || '1st Year'
          }))
        }
      }

      let completedSkills = 0
      let totalSkills = 0

      // Get roadmap progress from the roadmap API
      if (roadmapRes.ok) {
        const roadmapData = await roadmapRes.json()
        if (roadmapData.roadmap) {
          const roadmap = roadmapData.roadmap
          // Count skills from the roadmap structure
          Object.keys(roadmap).forEach(yearKey => {
            const yearData = roadmap[yearKey]
            if (yearData.skills && Array.isArray(yearData.skills)) {
              totalSkills += yearData.skills.length
              // Count completed skills (those marked as completed: true)
              const completed = yearData.skills.filter((skill: any) => skill.completed === true).length
              completedSkills += completed
            }
          })
        }
      }

      // Get stats for tests and certificates
      if (statsRes.ok) {
        const statsData = await statsRes.json()
        if (statsData.stats) {
          setUserData(prev => ({
            ...prev,
            overallProgress: completedSkills,
            totalSkills: totalSkills || 36, // Default to 36 if roadmap not loaded
            completedTests: statsData.stats.mockTests?.length || 0,
            certificates: statsData.stats.certificates?.length || 0
          }))

          // Set recent achievements
          if (statsData.stats.recentAchievements) {
            setRecentAchievements(statsData.stats.recentAchievements.slice(0, 3))
          }
        }
      }

      // If we didn't get stats but got roadmap, still update progress
      if (!statsRes.ok && roadmapRes.ok) {
        setUserData(prev => ({
          ...prev,
          overallProgress: completedSkills,
          totalSkills: totalSkills || 36
        }))
      }
    } catch (error) {
      console.error('Failed to fetch user data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchUserProgress = async () => {
    try {
      const res = await fetch('/api/user/progress')
      if (res.ok) {
        const data = await res.json()
        const companies = data.onboarding?.companies || []
        setSelectedCompanies(companies)
      }
    } catch (error) {
      console.error('Failed to fetch user progress:', error)
    }
  }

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
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${deadline.type === 'certificate' ? 'bg-purple-100' : 'bg-green-100'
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
          {isLoading ? (
            <Card className="p-6">
              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            </Card>
          ) : recentAchievements.length > 0 ? (
            <Card className="p-6">
              <div className="space-y-4">
                {recentAchievements.map((achievement, index) => {
                  const iconConfig = achievement.type === 'mocktest'
                    ? { Icon: CheckCircle, color: 'text-green-500' }
                    : achievement.type === 'certificate'
                      ? { Icon: Award, color: 'text-purple-500' }
                      : { Icon: Target, color: 'text-blue-500' }
                  const Icon = iconConfig.Icon
                  const timeAgo = new Date(achievement.date).toLocaleDateString()

                  return (
                    <div key={index} className="flex items-center space-x-3">
                      <Icon className={`w-5 h-5 ${iconConfig.color}`} />
                      <span className="text-gray-700 flex-1">{achievement.description}</span>
                      <span className="text-sm text-gray-500">{timeAgo}</span>
                    </div>
                  )
                })}
              </div>
            </Card>
          ) : (
            <Card className="p-6 text-center">
              <p className="text-gray-500">No recent activity yet. Start by taking a mock test or uploading a certificate!</p>
            </Card>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

