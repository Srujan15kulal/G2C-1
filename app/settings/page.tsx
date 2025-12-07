'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signOut } from 'next-auth/react'
import Navbar from '@/components/Navbar'
import BottomNav from '@/components/BottomNav'
import Card from '@/components/Card'
import {
  Settings,
  User,
  Bell,
  Moon,
  Sun,
  LogOut,
  Shield,
  HelpCircle,
  Palette,
  Database
} from 'lucide-react'

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [emailNotifications, setEmailNotifications] = useState(true)
  const router = useRouter()

  const handleSignOut = () => {
    signOut({ callbackUrl: '/' })
  }

  interface SettingsItem {
    id: string
    label: string
    description: string
    action?: () => void
    toggle?: boolean
    value?: boolean
    onChange?: (value: boolean) => void
  }

  interface SettingsSection {
    title: string
    icon: any
    items: SettingsItem[]
  }

  const settingsSections: SettingsSection[] = [
    {
      title: 'Account',
      icon: User,
      items: [
        {
          id: 'profile',
          label: 'Edit Profile',
          description: 'Update your personal information',
          action: () => router.push('/profile')
        },
        {
          id: 'password',
          label: 'Change Password',
          description: 'Update your account password',
          action: () => alert('Password change functionality would be implemented here')
        }
      ]
    },
    {
      title: 'Preferences',
      icon: Palette,
      items: [
        {
          id: 'darkMode',
          label: 'Dark Mode',
          description: 'Toggle dark/light theme',
          toggle: true,
          value: darkMode,
          onChange: setDarkMode
        },
        {
          id: 'notifications',
          label: 'Push Notifications',
          description: 'Receive notifications about your progress',
          toggle: true,
          value: notifications,
          onChange: setNotifications
        },
        {
          id: 'emailNotifications',
          label: 'Email Notifications',
          description: 'Receive email updates',
          toggle: true,
          value: emailNotifications,
          onChange: setEmailNotifications
        }
      ]
    },
    {
      title: 'Data & Privacy',
      icon: Shield,
      items: [
        {
          id: 'export',
          label: 'Export Data',
          description: 'Download your data and progress',
          action: async () => {
            try {
              // Fetch all data from Supabase
              const [profileRes, progressRes, statsRes] = await Promise.all([
                fetch('/api/user/profile'),
                fetch('/api/user/progress'),
                fetch('/api/user/stats')
              ])

              const profileData = profileRes.ok ? await profileRes.json() : {}
              const progressData = progressRes.ok ? await progressRes.json() : {}
              const statsData = statsRes.ok ? await statsRes.json() : {}

              const data = {
                profile: profileData.profile,
                onboarding: progressData.onboarding,
                stats: statsData.stats,
                exportedAt: new Date().toISOString()
              }

              const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
              const url = URL.createObjectURL(blob)
              const a = document.createElement('a')
              a.href = url
              a.download = `career-data-${new Date().toISOString().split('T')[0]}.json`
              a.click()
              URL.revokeObjectURL(url)
            } catch (error) {
              console.error('Export failed:', error)
              alert('Failed to export data. Please try again.')
            }
          }
        },
        {
          id: 'clear',
          label: 'Clear All Data',
          description: 'Delete all your data and start fresh',
          action: () => {
            if (confirm('Are you sure you want to clear all your data? This action cannot be undone.')) {
              alert('To clear all data, please contact support or delete your account.')
              // Note: Actual data deletion should be handled through backend API
              // with proper authentication and confirmation
            }
          }
        }
      ]
    },
    {
      title: 'Support',
      icon: HelpCircle,
      items: [
        {
          id: 'help',
          label: 'Help & FAQ',
          description: 'Get help and find answers',
          action: () => alert('Help section would be implemented here')
        },
        {
          id: 'feedback',
          label: 'Send Feedback',
          description: 'Share your thoughts with us',
          action: () => alert('Feedback form would be implemented here')
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar showSettings={false} showProfile={true} />

      <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Settings
          </h1>
          <p className="text-gray-600">
            Manage your account preferences and settings
          </p>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {settingsSections.map((section) => {
            const Icon = section.icon
            return (
              <Card key={section.title} className="p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900">{section.title}</h2>
                </div>

                <div className="space-y-4">
                  {section.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{item.label}</h3>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>

                      {item.toggle ? (
                        <button
                          onClick={() => item.onChange?.(!item.value)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${item.value ? 'bg-primary-600' : 'bg-gray-200'
                            }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${item.value ? 'translate-x-6' : 'translate-x-1'
                              }`}
                          />
                        </button>
                      ) : (
                        <button
                          onClick={() => item.action?.()}
                          className="text-primary-600 hover:text-primary-700 font-medium"
                        >
                          {item.id === 'clear' ? 'Clear' : 'Manage'}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            )
          })}
        </div>

        {/* Sign Out */}
        <div className="mt-8">
          <Card className="p-6 border-red-200 bg-red-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <LogOut className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-red-900">Sign Out</h3>
                  <p className="text-sm text-red-700">Sign out of your account</p>
                </div>
              </div>
              <button
                onClick={handleSignOut}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Sign Out
              </button>
            </div>
          </Card>
        </div>

        {/* App Info */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Gateway to Career (G2C) v1.0.0
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Built with Next.js, Tailwind CSS, Supabase, and Google Gemini
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

