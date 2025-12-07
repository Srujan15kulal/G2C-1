'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import BottomNav from '@/components/BottomNav'
import Card from '@/components/Card'
import {
  Upload,
  FolderOpen,
  FileText,
  Award,
  Calendar,
  Download,
  Trash2,
  Plus
} from 'lucide-react'

interface Certificate {
  id: string
  title: string
  provider: string
  category: string
  date: string
  url: string
  fileName: string
}

const categories = [
  { id: 'core', name: 'Core', icon: Award, color: 'bg-blue-500' },
  { id: 'passion', name: 'Passion', icon: Award, color: 'bg-pink-500' },
  { id: 'dream-company', name: 'Dream Company', icon: Award, color: 'bg-purple-500' },
  { id: 'hackathons', name: 'Hackathons', icon: Award, color: 'bg-green-500' },
  { id: 'courses', name: 'Courses', icon: Award, color: 'bg-orange-500' },
]

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadData, setUploadData] = useState({
    title: '',
    provider: '',
    category: '',
    file: null as File | null
  })

  useEffect(() => {
    fetchCertificates()
  }, [])

  const fetchCertificates = async () => {
    try {
      const res = await fetch('/api/user/stats')
      if (res.ok) {
        const data = await res.json()
        if (data.stats?.certificates) {
          // Convert stats format to Certificate format with IDs
          const certs = data.stats.certificates.map((cert: any, index: number) => ({
            id: `cert-${index}-${Date.now()}`,
            title: cert.title,
            provider: cert.provider,
            category: cert.category || 'courses',
            date: cert.uploadedAt?.split('T')[0] || new Date().toISOString().split('T')[0],
            url: cert.url || '#', // Use Supabase Storage URL
            fileName: cert.fileName || 'certificate.pdf'
          }))
          setCertificates(certs)
        }
      }
    } catch (error) {
      console.error('Failed to fetch certificates:', error)
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadData(prev => ({ ...prev, file }))
    }
  }

  const handleUpload = async () => {
    if (!uploadData.title || !uploadData.provider || !uploadData.category || !uploadData.file) {
      alert('Please fill in all fields and select a file')
      return
    }

    try {
      // Step 1: Upload file to Supabase Storage
      const fileFormData = new FormData()
      fileFormData.append('file', uploadData.file)

      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        body: fileFormData
      })

      if (!uploadRes.ok) {
        throw new Error('File upload failed')
      }

      const uploadResult = await uploadRes.json()
      const fileUrl = uploadResult.url

      // Step 2: Save certificate metadata with file URL to stats
      const statsRes = await fetch('/api/user/stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'certificate',
          payload: {
            title: uploadData.title,
            provider: uploadData.provider,
            category: uploadData.category,
            fileName: uploadResult.fileName,
            url: fileUrl
          }
        })
      })

      if (statsRes.ok) {
        // Refresh certificates from stats
        await fetchCertificates()

        // Reset form
        setUploadData({
          title: '',
          provider: '',
          category: '',
          file: null
        })
        setShowUploadModal(false)
        console.log('✅ Certificate uploaded to Supabase Storage')
        alert('Certificate uploaded successfully!')
      }
    } catch (error) {
      console.error('Failed to upload certificate:', error)
      alert('Failed to upload certificate. Please try again.')
    }
  }

  const handleDeleteCertificate = async (id: string) => {
    // Implement delete API if available
    // For now, just update local state as we don't have a delete endpoint yet
    const updatedCertificates = certificates.filter(cert => cert.id !== id)
    setCertificates(updatedCertificates)
  }

  const filteredCertificates = selectedCategory === 'all'
    ? certificates
    : certificates.filter(cert => cert.category === selectedCategory)

  const getCategoryIcon = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId)
    return category ? category.icon : Award
  }

  const getCategoryColor = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId)
    return category ? category.color : 'bg-gray-500'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar showSettings={true} showProfile={true} />

      <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Certificates
            </h1>
            <p className="text-gray-600">
              Manage your achievements and certifications
            </p>
          </div>
          <button
            onClick={() => setShowUploadModal(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Certificate</span>
          </button>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              All ({certificates.length})
            </button>
            {categories.map(category => {
              const Icon = category.icon
              const count = certificates.filter(cert => cert.category === category.id).length
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center space-x-2 ${selectedCategory === category.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{category.name} ({count})</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Certificates Grid */}
        {filteredCertificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCertificates.map((certificate) => {
              const Icon = getCategoryIcon(certificate.category)
              const color = getCategoryColor(certificate.category)

              return (
                <Card key={certificate.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 ${color} rounded-full flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <button
                      onClick={() => handleDeleteCertificate(certificate.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-2">{certificate.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{certificate.provider}</p>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>{certificate.date}</span>
                    <span className="capitalize">{certificate.category.replace('-', ' ')}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => window.open(certificate.url, '_blank')}
                      className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 text-sm font-medium"
                    >
                      <Download className="w-4 h-4" />
                      <span>View</span>
                    </button>
                  </div>
                </Card>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📄</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Certificates Found</h3>
            <p className="text-gray-600 mb-6">
              {selectedCategory === 'all'
                ? "You haven't uploaded any certificates yet."
                : `No certificates found in the ${categories.find(cat => cat.id === selectedCategory)?.name} category.`
              }
            </p>
            <button
              onClick={() => setShowUploadModal(true)}
              className="btn-primary flex items-center space-x-2 mx-auto"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Your First Certificate</span>
            </button>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Certificate</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Certificate Title
                </label>
                <input
                  type="text"
                  value={uploadData.title}
                  onChange={(e) => setUploadData(prev => ({ ...prev, title: e.target.value }))}
                  className="input-field"
                  placeholder="e.g., AWS Cloud Practitioner"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Provider/Issuer
                </label>
                <input
                  type="text"
                  value={uploadData.provider}
                  onChange={(e) => setUploadData(prev => ({ ...prev, provider: e.target.value }))}
                  className="input-field"
                  placeholder="e.g., Amazon Web Services"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={uploadData.category}
                  onChange={(e) => setUploadData(prev => ({ ...prev, category: e.target.value }))}
                  className="input-field"
                >
                  <option value="">Select category...</option>
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Certificate File
                </label>
                <input
                  type="file"
                  onChange={handleFileUpload}
                  accept=".pdf,.jpg,.jpeg,.png"
                  className="input-field"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Supported formats: PDF, JPG, PNG (max 10MB)
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowUploadModal(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                className="btn-primary"
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  )
}

