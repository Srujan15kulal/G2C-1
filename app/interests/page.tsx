'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Card from '@/components/Card'
import {
  Cpu,
  Smartphone,
  Car,
  Building2,
  Globe,
  Heart,
  Palette,
  Music,
  BookOpen,
  Code,
  Zap,
  Leaf
} from 'lucide-react'

const interests = [
  { id: 'tech', name: 'Technology', icon: Cpu, color: 'bg-blue-500' },
  { id: 'mobile', name: 'Mobile Apps', icon: Smartphone, color: 'bg-green-500' },
  { id: 'automotive', name: 'Automotive', icon: Car, color: 'bg-red-500' },
  { id: 'architecture', name: 'Architecture', icon: Building2, color: 'bg-purple-500' },
  { id: 'travel', name: 'Travel', icon: Globe, color: 'bg-yellow-500' },
  { id: 'health', name: 'Healthcare', icon: Heart, color: 'bg-pink-500' },
  { id: 'design', name: 'Design', icon: Palette, color: 'bg-indigo-500' },
  { id: 'music', name: 'Music', icon: Music, color: 'bg-orange-500' },
  { id: 'education', name: 'Education', icon: BookOpen, color: 'bg-teal-500' },
  { id: 'programming', name: 'Programming', icon: Code, color: 'bg-gray-500' },
  { id: 'energy', name: 'Energy', icon: Zap, color: 'bg-yellow-600' },
  { id: 'environment', name: 'Environment', icon: Leaf, color: 'bg-emerald-500' },
]

export default function InterestsPage() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const router = useRouter()

  useEffect(() => {
    fetchUserProgress()
  }, [])

  const fetchUserProgress = async () => {
    try {
      const res = await fetch('/api/user/progress')
      if (res.ok) {
        const data = await res.json()
        if (data.onboarding?.interests) {
          setSelectedInterests(data.onboarding.interests)
        }
      }
    } catch (error) {
      console.error('Failed to fetch user progress:', error)
    }
  }

  const handleInterestToggle = (interestId: string) => {
    setSelectedInterests(prev =>
      prev.includes(interestId)
        ? prev.filter(id => id !== interestId)
        : [...prev, interestId]
    )
  }

  const handleContinue = async () => {
    try {
      await fetch('/api/user/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ interests: selectedInterests })
      })
      router.push('/stream')
    } catch (error) {
      console.error('Failed to save interests:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Pick Your Interest
          </h1>
          <p className="text-gray-600 text-lg">
            Select the areas that interest you most. You can choose multiple interests.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {interests.map((interest) => {
            const Icon = interest.icon
            const isSelected = selectedInterests.includes(interest.id)

            return (
              <Card
                key={interest.id}
                onClick={() => handleInterestToggle(interest.id)}
                selected={isSelected}
                className="text-center p-6"
              >
                <div className={`w-12 h-12 ${interest.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-medium text-gray-900">{interest.name}</h3>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <button
            onClick={handleContinue}
            disabled={selectedInterests.length === 0}
            className="btn-primary px-8 py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue ({selectedInterests.length} selected)
          </button>
        </div>
      </div>
    </div>
  )
}

