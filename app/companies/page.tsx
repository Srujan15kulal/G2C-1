'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Card from '@/components/Card'
import { Building2, Star, Check } from 'lucide-react'

const CompaniesContent = () => {
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([])
  const [companyType, setCompanyType] = useState<'core' | 'passion'>('core')
  const router = useRouter()
  const searchParams = useSearchParams()

  const [companies, setCompanies] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUserProgress()
  }, [])

  const fetchUserProgress = async () => {
    try {
      const res = await fetch('/api/user/progress')
      if (res.ok) {
        const data = await res.json()
        if (data.onboarding?.companies) {
          setSelectedCompanies(data.onboarding.companies)
        }

        // Fetch companies based on stream
        if (data.onboarding?.stream) {
          fetchCompanies(data.onboarding.stream)
        } else {
          setLoading(false)
        }
      } else {
        setLoading(false)
      }
    } catch (error) {
      console.error('Failed to fetch user progress:', error)
      setLoading(false)
    }
  }

  const fetchCompanies = async (stream: string) => {
    try {
      const res = await fetch('/api/onboarding/companies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stream })
      })

      if (res.ok) {
        const data = await res.json()
        if (data.companies) {
          setCompanies(data.companies)
        }
      }
    } catch (error) {
      console.error('Failed to fetch companies:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCompanyToggle = (companyId: string) => {
    setSelectedCompanies(prev => {
      if (prev.includes(companyId)) {
        return prev.filter(id => id !== companyId)
      } else if (prev.length < 3) {
        return [...prev, companyId]
      }
      return prev
    })
  }

  const handleContinue = async () => {
    if (selectedCompanies.length > 0) {
      try {
        await fetch('/api/user/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            companies: selectedCompanies,
            companyType: companyType
          })
        })
        router.push('/skills')
      } catch (error) {
        console.error('Failed to save companies:', error)
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Select Your Dream Companies
          </h1>
          <p className="text-gray-600 text-lg mb-4">
            Choose up to 3 companies you'd like to work for. We'll help you build the skills needed.
          </p>
          <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-800 px-4 py-2 rounded-full">
            <span className="text-sm font-medium">
              {companyType === 'core' ? 'Core Engineering' : 'Passion-Based'} Companies
            </span>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Selected: {selectedCompanies.length}/3
            </h2>
            {selectedCompanies.length === 3 && (
              <span className="text-sm text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                Maximum selection reached
              </span>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="overflow-x-auto pb-4">
            <div className="flex space-x-4 min-w-max">
              {companies.map((company) => {
                const isSelected = selectedCompanies.includes(company.id)
                const isDisabled = !isSelected && selectedCompanies.length >= 3

                return (
                  <Card
                    key={company.id}
                    onClick={() => !isDisabled && handleCompanyToggle(company.id)}
                    selected={isSelected}
                    className={`p-6 w-64 flex-shrink-0 ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="text-center">
                      <div className="text-4xl mb-3">{company.logo}</div>
                      <h3 className="font-semibold text-gray-900 mb-2">{company.name}</h3>
                      <p className="text-gray-600 text-sm mb-3">{company.description}</p>

                      <div className="flex items-center justify-center space-x-1 mb-4">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{company.rating}</span>
                      </div>

                      {isSelected && (
                        <div className="flex items-center justify-center space-x-2 text-primary-600">
                          <Check className="w-4 h-4" />
                          <span className="text-sm font-medium">Selected</span>
                        </div>
                      )}
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        <div className="text-center mt-8">
          <button
            onClick={handleContinue}
            disabled={selectedCompanies.length === 0}
            className="btn-primary px-8 py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue with {selectedCompanies.length} {selectedCompanies.length === 1 ? 'company' : 'companies'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function CompaniesPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CompaniesContent />
    </Suspense>
  )
}
