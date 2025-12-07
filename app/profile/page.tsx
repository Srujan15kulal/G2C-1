'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import BottomNav from '@/components/BottomNav'
import Card from '@/components/Card'
import {
  User,
  Edit,
  Calendar,
  MapPin,
  Award,
  TrendingUp,
  CheckCircle
} from 'lucide-react'

interface UserProfile {
  name: string
  college: string
  year: string
  tagline: string
  avatarUrl?: string
  overallProgress: number
  totalSkills: number
}

interface UserStats {
  mockTests: Array<{
    topic: string
    score: number
    totalQuestions: number
    correctAnswers: number
    date: string
    stream: string
  }>
  certificates: Array<{
    title: string
    provider: string
    uploadedAt: string
  }>
  roadmapProgress: {
    year1: { completed: number; total: number }
    year2: { completed: number; total: number }
    year3: { completed: number; total: number }
    year4: { completed: number; total: number }
  }
  recentAchievements: Array<{
    type: 'mocktest' | 'certificate' | 'roadmap'
    description: string
    score?: number
    date: string
  }>
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    college: '',
    year: '',
    tagline: '',
    avatarUrl: '',
    overallProgress: 0,
    totalSkills: 0
  })
  const [stats, setStats] = useState<UserStats | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState(profile)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchProfile()
    fetchStats()
  }, [])

  const fetchProfile = async () => {
    try {
      const [profileRes, progressRes] = await Promise.all([
        fetch('/api/user/profile'),
        fetch('/api/user/progress')
      ])

      let userName = 'Student'
      let userInterests: string[] = []

      // Get interests from progress
      if (progressRes.ok) {
        const progressData = await progressRes.json()
        if (progressData.onboarding?.interests) {
          userInterests = progressData.onboarding.interests
        }
      }

      // Create bio from interests
      const interestBio = userInterests.length > 0
        ? `Interested in ${userInterests.join(', ')}`
        : 'Building my career path'

      if (profileRes.ok) {
        const data = await profileRes.json()

        // Get name from users table via profile API
        const fetchedName = data.name || data.profile?.name

        if (data.profile) {
          setProfile(prev => ({
            ...prev,
            ...data.profile,
            name: fetchedName || userName,
            college: data.profile.college || 'Engineering College',
            year: data.profile.year || '1st Year',
            tagline: interestBio
          }))
          setEditData(prev => ({
            ...prev,
            ...data.profile,
            name: fetchedName || userName,
            college: data.profile.college || 'Engineering College',
            year: data.profile.year || '1st Year',
            tagline: interestBio
          }))
        } else {
          // If no profile exists, set defaults with name and interests
          setProfile(prev => ({
            ...prev,
            name: fetchedName || userName,
            college: 'Engineering College',
            year: '1st Year',
            tagline: interestBio
          }))
          setEditData(prev => ({
            ...prev,
            name: fetchedName || userName,
            college: 'Engineering College',
            year: '1st Year',
            tagline: interestBio
          }))
        }
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const [statsRes, roadmapRes] = await Promise.all([
        fetch('/api/user/stats'),
        fetch('/api/roadmap')
      ])

      let fetchedStats: any = {}

      if (statsRes.ok) {
        const data = await statsRes.json()
        fetchedStats = data.stats || {}
      }

      // Get roadmap data and convert to roadmapProgress format
      if (roadmapRes.ok) {
        const roadmapData = await roadmapRes.json()
        if (roadmapData.roadmap) {
          const roadmap = roadmapData.roadmap
          const roadmapProgress: any = {}

          // Convert roadmap structure to progress format
          Object.keys(roadmap).forEach(yearKey => {
            const yearData = roadmap[yearKey]
            if (yearData.skills && Array.isArray(yearData.skills)) {
              const total = yearData.skills.length
              const completed = yearData.skills.filter((skill: any) => skill.completed === true).length

              roadmapProgress[yearKey.toLowerCase().replace(' ', '')] = {
                completed,
                total,
                title: yearData.focus || yearKey,
                subtitle: yearKey
              }
            }
          })

          fetchedStats.roadmapProgress = roadmapProgress
        }
      }

      setStats(fetchedStats)

      // Calculate and update overall progress
      if (fetchedStats.roadmapProgress) {
        const totalCompleted = Object.values(fetchedStats.roadmapProgress).reduce(
          (sum: number, year: any) => sum + (year.completed || 0), 0
        )
        const totalSkills = Object.values(fetchedStats.roadmapProgress).reduce(
          (sum: number, year: any) => sum + (year.total || 0), 0
        )

        setProfile(prev => ({
          ...prev,
          overallProgress: totalCompleted,
          totalSkills: totalSkills || 36
        }))
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }

  const handleSave = async () => {
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData)
      })

      if (res.ok) {
        setProfile(editData)
        setIsEditing(false)
      }
    } catch (error) {
      console.error('Failed to update profile:', error)
    }
  }

  const handleCancel = () => {
    setEditData(profile)
    setIsEditing(false)
  }

  const handleInputChange = (field: keyof UserProfile, value: string) => {
    setEditData(prev => ({ ...prev, [field]: value }))
  }

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar showSettings={true} showProfile={false} />

      <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
        {/* Profile Header */}
        <div className="text-center mb-8">
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-24 h-24 rounded-full object-cover"
                />
              ) : (
                <User className="w-12 h-12 text-primary-600" />
              )}
            </div>
            {isEditing && (
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white hover:bg-primary-700">
                <Edit className="w-4 h-4" />
              </button>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <input
                type="text"
                value={editData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="text-2xl font-bold text-gray-900 bg-transparent border-b border-gray-300 focus:outline-none focus:border-primary-500 text-center"
              />
              <input
                type="text"
                value={editData.college}
                onChange={(e) => handleInputChange('college', e.target.value)}
                className="text-gray-600 bg-transparent border-b border-gray-300 focus:outline-none focus:border-primary-500 text-center"
              />
              <input
                type="text"
                value={editData.year}
                onChange={(e) => handleInputChange('year', e.target.value)}
                className="text-gray-600 bg-transparent border-b border-gray-300 focus:outline-none focus:border-primary-500 text-center"
              />
              <textarea
                value={editData.tagline}
                onChange={(e) => handleInputChange('tagline', e.target.value)}
                className="text-gray-500 bg-transparent border-b border-gray-300 focus:outline-none focus:border-primary-500 text-center resize-none"
                rows={2}
              />
            </div>
          ) : (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{profile.name}</h1>
              <p className="text-gray-600 mb-1">{profile.college}</p>
              <p className="text-gray-600 mb-3">{profile.year}</p>
              <p className="text-gray-500 italic">"{profile.tagline}"</p>
            </div>
          )}

          <div className="mt-6">
            {isEditing ? (
              <div className="flex items-center justify-center space-x-3">
                <button
                  onClick={handleSave}
                  className="btn-primary"
                >
                  Save Changes
                </button>
                <button
                  onClick={handleCancel}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="btn-primary flex items-center space-x-2 mx-auto"
              >
                <Edit className="w-4 h-4" />
                <span>Edit Profile</span>
              </button>
            )}
          </div>
        </div>

        {/* Overall Progress */}
        <Card className="p-6 mb-8">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Overall Progress</h2>
            <div className="text-3xl font-bold text-primary-600 mb-2">
              {profile.overallProgress}/{profile.totalSkills}
            </div>
            <p className="text-gray-600 mb-4">Skills Completed</p>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-primary-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${(profile.overallProgress / profile.totalSkills) * 100}%` }}
              ></div>
            </div>
          </div>
        </Card>

        {/* Year-wise Progress */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Year-wise Progress</h2>
          <div className="space-y-4">
            {stats ? [
              { key: 'year1', year: '1st Year', title: 'Foundation Explorer', ...stats.roadmapProgress.year1 },
              { key: 'year2', year: '2nd Year', title: 'Core Builder', ...stats.roadmapProgress.year2 },
              { key: 'year3', year: '3rd Year', title: 'Specialist Explorer', ...stats.roadmapProgress.year3 },
              { key: 'year4', year: '4th Year', title: 'Industry Ready', ...stats.roadmapProgress.year4 }
            ].map((yearData) => (
              <Card key={yearData.key} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{yearData.title}</h3>
                    <p className="text-gray-600">{yearData.year}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-600">
                      {yearData.completed}/{yearData.total}
                    </div>
                    <div className="text-sm text-gray-600">Skills</div>
                  </div>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(yearData.completed / yearData.total) * 100}%` }}
                  ></div>
                </div>
              </Card>
            )) : <p className="text-gray-500">Loading progress...</p>}
          </div>
        </div>

        {/* Recent Achievements */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Achievements</h2>
          <Card className="p-6">
            {stats && stats.recentAchievements.length > 0 ? (
              <div className="space-y-4">
                {stats.recentAchievements.map((achievement, index) => {
                  const iconConfig = achievement.type === 'mocktest'
                    ? { Icon: CheckCircle, bgColor: 'bg-green-100', iconColor: 'text-green-600' }
                    : achievement.type === 'certificate'
                      ? { Icon: Award, bgColor: 'bg-purple-100', iconColor: 'text-purple-600' }
                      : { Icon: TrendingUp, bgColor: 'bg-blue-100', iconColor: 'text-blue-600' }
                  const Icon = iconConfig.Icon
                  const timeAgo = new Date(achievement.date).toLocaleDateString()

                  return (
                    <div key={index} className="flex items-center space-x-3">
                      <div className={`w-8 h-8 ${iconConfig.bgColor} rounded-full flex items-center justify-center`}>
                        <Icon className={`w-4 h-4 ${iconConfig.iconColor}`} />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{achievement.description}</p>
                        <p className="text-sm text-gray-600">
                          {achievement.score ? `Score: ${achievement.score}% • ` : ''}{timeAgo}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className="text-gray-500 text-center">No recent achievements yet. Take a mock test or upload a certificate to get started!</p>
            )}
          </Card>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {stats ? stats.certificates.length : 0}
            </div>
            <div className="text-gray-600">Certificates</div>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {stats ? stats.mockTests.length : 0}
            </div>
            <div className="text-gray-600">Tests Completed</div>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {stats ? Object.values(stats.roadmapProgress).reduce((sum, year) => sum + year.completed, 0) : 0}
            </div>
            <div className="text-gray-600">Skills Mastered</div>
          </Card>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

