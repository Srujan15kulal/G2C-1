'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import BottomNav from '@/components/BottomNav'
import Card from '@/components/Card'
import { CheckCircle, Circle, TrendingUp, Calendar } from 'lucide-react'

const roadmapData = {
    year1: {
        title: 'Foundation Explorer',
        subtitle: '1st Year',
        skills: [
            { id: 'programming-basics', name: 'Programming Basics', completed: true },
            { id: 'data-structures', name: 'Data Structures', completed: true },
            { id: 'algorithms', name: 'Algorithms', completed: false },
            { id: 'web-development', name: 'Web Development', completed: false },
            { id: 'networking', name: 'Computer Networks', completed: false },
            { id: 'databases', name: 'Database Systems', completed: false },
            { id: 'software-engineering', name: 'Software Engineering', completed: false },
        ]
    },
    year2: {
        title: 'Core Builder',
        subtitle: '2nd Year',
        skills: [
            { id: 'advanced-algorithms', name: 'Advanced Algorithms', completed: true },
            { id: 'machine-learning', name: 'Machine Learning', completed: true },
            { id: 'cloud-computing', name: 'Cloud Computing', completed: false },
            { id: 'mobile-development', name: 'Mobile Development', completed: false },
            { id: 'api-design', name: 'API Design', completed: false },
            { id: 'devops', name: 'DevOps Practices', completed: false },
            { id: 'microservices', name: 'Microservices Architecture', completed: false },
            { id: 'big-data', name: 'Big Data Technologies', completed: false },
        ]
    },
    year3: {
        title: 'Specialist Explorer',
        subtitle: '3rd Year',
        skills: [
            { id: 'ai-advanced', name: 'Advanced AI/ML', completed: false },
            { id: 'blockchain', name: 'Blockchain Technology', completed: false },
            { id: 'iot', name: 'Internet of Things', completed: false },
            { id: 'cybersecurity-advanced', name: 'Advanced Cybersecurity', completed: false },
            { id: 'quantum-computing', name: 'Quantum Computing', completed: false },
            { id: 'ar-vr', name: 'AR/VR Development', completed: false },
            { id: 'robotics', name: 'Robotics & Automation', completed: false },
            { id: 'biotech', name: 'Biotechnology Integration', completed: false },
            { id: 'sustainability', name: 'Sustainable Tech', completed: false },
        ]
    },
    year4: {
        title: 'Industry Ready',
        subtitle: '4th Year',
        skills: [
            { id: 'leadership', name: 'Technical Leadership', completed: false },
            { id: 'project-management', name: 'Project Management', completed: false },
            { id: 'system-design', name: 'System Design', completed: false },
            { id: 'entrepreneurship', name: 'Tech Entrepreneurship', completed: false },
            { id: 'research', name: 'Research & Development', completed: false },
            { id: 'industry-projects', name: 'Industry Projects', completed: false },
            { id: 'data-science', name: 'Data Science', completed: false },
            { id: 'full-stack', name: 'Full Stack Development', completed: false },
            { id: 'specialization', name: 'Domain Specialization', completed: false },
        ]
    }
}

export default function RoadmapPage() {
    const [roadmap, setRoadmap] = useState<any>(null)
    const [overallProgress, setOverallProgress] = useState(0)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        fetchRoadmap()
    }, [])

    const fetchRoadmap = async () => {
        try {
            const res = await fetch('/api/roadmap')
            if (res.ok) {
                const data = await res.json()
                if (data.roadmap && Object.keys(data.roadmap).length > 0) {
                    const transformedRoadmap: any = {}

                    Object.entries(data.roadmap).forEach(([key, value]: [string, any], index) => {
                        const yearKey = `year${index + 1}`
                        transformedRoadmap[yearKey] = {
                            title: value.focus || `Year ${index + 1}`,
                            subtitle: `${index + 1}${getOrdinal(index + 1)} Year`,
                            skills: Array.isArray(value.skills)
                                ? value.skills.map((skill: string | any) => {
                                    if (typeof skill === 'string') {
                                        return {
                                            id: skill.toLowerCase().replace(/[^a-z0-9]/g, '-'),
                                            name: skill,
                                            completed: false
                                        }
                                    }
                                    return skill
                                })
                                : []
                        }
                    })

                    setRoadmap(transformedRoadmap)
                } else {
                    setRoadmap(roadmapData)
                }
            } else {
                setRoadmap(roadmapData)
            }
        } catch (error) {
            console.error('Failed to fetch roadmap:', error)
            setRoadmap(roadmapData)
        } finally {
            setIsLoading(false)
            setTimeout(calculateOverallProgress, 0)
        }
    }

    const getOrdinal = (n: number) => {
        const s = ["th", "st", "nd", "rd"]
        const v = n % 100
        return s[(v - 20) % 10] || s[v] || s[0]
    }

    const calculateOverallProgress = () => {
        if (!roadmap) return

        let totalSkills = 0
        let completedSkills = 0

        Object.values(roadmap).forEach((year: any) => {
            year.skills.forEach((skill: any) => {
                totalSkills++
                if (skill.completed) completedSkills++
            })
        })

        setOverallProgress(completedSkills)
    }

    useEffect(() => {
        calculateOverallProgress()
    }, [roadmap])

    const handleSkillToggle = async (yearKey: string, skillId: string) => {
        const updatedRoadmap = {
            ...roadmap,
            [yearKey]: {
                ...roadmap[yearKey as keyof typeof roadmap],
                skills: roadmap[yearKey as keyof typeof roadmap].skills.map((skill: any) =>
                    skill.id === skillId ? { ...skill, completed: !skill.completed } : skill
                )
            }
        }

        setRoadmap(updatedRoadmap)

        try {
            await fetch('/api/roadmap', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedRoadmap)
            })
        } catch (error) {
            console.error('Failed to save roadmap progress:', error)
            setRoadmap(roadmap)
        }
    }

    const getYearProgress = (yearSkills: any[]) => {
        const completed = yearSkills.filter((skill: any) => skill.completed).length
        return { completed, total: yearSkills.length }
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar showSettings={true} showProfile={true} />

            <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">
                        Your Career Roadmap
                    </h1>
                    <div className="bg-primary-100 text-primary-800 px-6 py-3 rounded-full inline-block">
                        <span className="font-semibold">
                            Overall Progress: {overallProgress}/33 Skills Completed
                        </span>
                    </div>
                </div>

                {isLoading || !roadmap ? (
                    <div className="flex flex-col items-center justify-center py-16">
                        <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-4" />
                        <p className="text-gray-600">Loading your roadmap...</p>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {Object.entries(roadmap).map(([yearKey, yearData]: [string, any]) => {
                            const progress = getYearProgress(yearData.skills)

                            return (
                                <Card key={yearKey} className="p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-900 mb-1">
                                                {yearData.title}
                                            </h2>
                                            <p className="text-gray-600">{yearData.subtitle}</p>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-2xl font-bold text-primary-600">
                                                {progress.completed}/{progress.total}
                                            </div>
                                            <div className="text-sm text-gray-600">Skills Completed</div>
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                                                style={{ width: `${(progress.completed / progress.total) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {yearData.skills.map((skill: any) => (
                                            <div
                                                key={skill.id}
                                                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                                                onClick={() => handleSkillToggle(yearKey, skill.id)}
                                            >
                                                {skill.completed ? (
                                                    <CheckCircle className="w-5 h-5 text-green-500" />
                                                ) : (
                                                    <Circle className="w-5 h-5 text-gray-400" />
                                                )}
                                                <span className={`flex-1 ${skill.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                                                    {skill.name}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                            )
                        })}
                    </div>
                )}

                <div className="mt-8">
                    <Card className="p-6 bg-blue-50 border-blue-200">
                        <h3 className="font-semibold text-blue-900 mb-3">💡 Tips for Success</h3>
                        <ul className="space-y-2 text-blue-800">
                            <li>• Focus on completing skills in order for better understanding</li>
                            <li>• Practice regularly with mock tests to reinforce learning</li>
                            <li>• Upload certificates to track your achievements</li>
                            <li>• Review and update your progress regularly</li>
                        </ul>
                    </Card>
                </div>
            </div>

            <BottomNav />
        </div>
    )
}
