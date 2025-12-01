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

const yearProgress = [
  { year: '1st Year', completed: 7, total: 9, title: 'Foundation Explorer' },
  { year: '2nd Year', completed: 3, total: 9, title: 'Core Builder' },
  { year: '3rd Year', completed: 2, total: 9, title: 'Specialist Explorer' },
  { year: '4th Year', completed: 3, total: 9, title: 'Industry Ready' },
]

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
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState(profile)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/user/profile')
      if (res.ok) {
        const data = await res.json()
        if (data.profile) {
          setProfile(data.profile)
          setEditData(data.profile)
        }
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error)
    } finally {
      setIsLoading(false)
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
            {yearProgress.map((year, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{year.title}</h3>
                    <p className="text-gray-600">{year.year}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary-600">
                      {year.completed}/{year.total}
                    </div>
                    <div className="text-sm text-gray-600">Skills</div>
                  </div>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(year.completed / year.total) * 100}%` }}
                  ></div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Achievements */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Achievements</h2>
          <Card className="p-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Completed Python Basics Mock Test</p>
                  <p className="text-sm text-gray-600">Score: 85% • 2 days ago</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Award className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Uploaded AWS Cloud Practitioner Certificate</p>
                  <p className="text-sm text-gray-600">1 week ago</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Updated roadmap progress for Year 2</p>
                  <p className="text-sm text-gray-600">1 week ago</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">5</div>
            <div className="text-gray-600">Certificates</div>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">8</div>
            <div className="text-gray-600">Tests Completed</div>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">15</div>
            <div className="text-gray-600">Skills Mastered</div>
          </Card>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

