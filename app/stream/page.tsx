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
  Leaf,
  Calculator,
  Atom,
  Database
} from 'lucide-react'

const streams = [
  {
    id: 'ece',
    name: 'Electronics & Communication',
    icon: Smartphone,
    color: 'bg-blue-500',
    description: 'Focus on electronic devices and communication systems'
  },
  {
    id: 'cse',
    name: 'Computer Science',
    icon: Code,
    color: 'bg-green-500',
    description: 'Software development and computer systems'
  },
  {
    id: 'mech',
    name: 'Mechanical Engineering',
    icon: Car,
    color: 'bg-red-500',
    description: 'Machines, manufacturing, and mechanical systems'
  },
  {
    id: 'civil',
    name: 'Civil Engineering',
    icon: Building2,
    color: 'bg-purple-500',
    description: 'Infrastructure, construction, and urban planning'
  },
  {
    id: 'eee',
    name: 'Electrical Engineering',
    icon: Zap,
    color: 'bg-yellow-500',
    description: 'Electrical systems and power generation'
  },
  {
    id: 'it',
    name: 'Information Technology',
    icon: Database,
    color: 'bg-indigo-500',
    description: 'Information systems and data management'
  },
  {
    id: 'chemical',
    name: 'Chemical Engineering',
    icon: Atom,
    color: 'bg-pink-500',
    description: 'Chemical processes and materials'
  },
  {
    id: 'biotech',
    name: 'Biotechnology',
    icon: Leaf,
    color: 'bg-emerald-500',
    description: 'Biological systems and medical technology'
  },
]

export default function StreamPage() {
  const [selectedStream, setSelectedStream] = useState<string>('')
  const router = useRouter()

  useEffect(() => {
    fetchUserProgress()
  }, [])

  const fetchUserProgress = async () => {
    try {
      const res = await fetch('/api/user/progress')
      if (res.ok) {
        const data = await res.json()
        if (data.onboarding?.stream) {
          setSelectedStream(data.onboarding.stream)
        }
      }
    } catch (error) {
      console.error('Failed to fetch user progress:', error)
    }
  }

  const handleStreamSelect = (streamId: string) => {
    setSelectedStream(streamId)
  }

  const handleContinue = async () => {
    if (selectedStream) {
      try {
        // Find the selected stream object to get the full name
        const streamObj = streams.find(s => s.id === selectedStream)

        await fetch('/api/user/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            stream: streamObj?.name || selectedStream, // Send full name for backend compatibility
            careerPath: 'core' // Defaulting to core as per new flow
          })
        })
        router.push('/companies')
      } catch (error) {
        console.error('Failed to save stream:', error)
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Choose Your Stream
          </h1>
          <p className="text-gray-600 text-lg">
            Select your academic stream to help us personalize your career path.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {streams.map((stream) => {
            const Icon = stream.icon
            const isSelected = selectedStream === stream.id

            return (
              <Card
                key={stream.id}
                onClick={() => handleStreamSelect(stream.id)}
                selected={isSelected}
                className="p-6"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 ${stream.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">{stream.name}</h3>
                    <p className="text-gray-600 text-sm">{stream.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <button
            onClick={handleContinue}
            disabled={!selectedStream}
            className="btn-primary px-8 py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}

