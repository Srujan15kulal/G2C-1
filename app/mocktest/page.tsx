'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import BottomNav from '@/components/BottomNav'
import Card from '@/components/Card'
import { Clock, BookOpen, Award, CheckCircle, XCircle, AlertCircle, Play, Brain, Timer, RotateCcw } from 'lucide-react'
import { FALLBACK_TOPICS } from '@/lib/mock-data'

interface Question {
    id: string
    question: string
    options: string[]
    correctAnswer: number
    explanation?: string
}

interface TestResult {
    score: number
    totalQuestions: number
    correctAnswers: number
    timeTaken: number
    answers: { [key: string]: number }
}

export default function MockTestPage() {
    const [currentStep, setCurrentStep] = useState<'setup' | 'test' | 'results'>('setup')
    const [testConfig, setTestConfig] = useState({
        topic: '',
        numQuestions: 5,
        timer: 10
    })
    const [questions, setQuestions] = useState<Question[]>([])
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
    const [userAnswers, setUserAnswers] = useState<{ [key: string]: number }>({})
    const [timeLeft, setTimeLeft] = useState(0)
    const [testResult, setTestResult] = useState<TestResult | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [isLoadingStream, setIsLoadingStream] = useState(true)

    const [stream, setStream] = useState<string>('')
    const [topics, setTopics] = useState<string[]>([])

    useEffect(() => {
        fetchUserStream()
    }, [])

    const fetchUserStream = async () => {
        setIsLoadingStream(true)
        try {
            console.log('🔍 Fetching user stream...')
            const res = await fetch('/api/user/progress')
            if (res.ok) {
                const data = await res.json()
                console.log('📦 User Progress API Response:', data)
                const userStream = data.onboarding?.stream || 'Computer Science'
                console.log('🎓 User Stream:', userStream)
                setStream(userStream)

                // Fetch topics from API
                console.log('🌐 Fetching topics from API for', userStream)
                try {
                    const topicsRes = await fetch(`/api/topics?stream=${encodeURIComponent(userStream)}`)
                    if (topicsRes.ok) {
                        const topicsData = await topicsRes.json()
                        if (topicsData.topics && topicsData.topics.length > 0) {
                            console.log('✅ Got', topicsData.topics.length, 'topics from API:', topicsData.topics)
                            setTopics(topicsData.topics)
                            setIsLoadingStream(false)
                            return
                        }
                    }
                } catch (apiError) {
                    console.warn('⚠️ Topics API failed, using fallback:', apiError)
                }

                // Fallback to hardcoded topics if API fails
                console.log('📚 Using fallback topics for', userStream)
                const streamTopics = FALLBACK_TOPICS[userStream] || FALLBACK_TOPICS['Computer Science']
                console.log('✅ Loaded', streamTopics.length, 'fallback topics:', streamTopics)
                setTopics(streamTopics)
            } else {
                console.log('❌ User progress API call failed')
                setTopics(FALLBACK_TOPICS['Computer Science'])
            }
        } catch (error) {
            console.error('❌ Failed to fetch user stream:', error)
            setTopics(FALLBACK_TOPICS['Computer Science'])
        } finally {
            setIsLoadingStream(false)
        }
    }

    const handleStartTest = async () => {
        if (!testConfig.topic) return

        setIsLoading(true)
        try {
            const response = await fetch('/api/mocktest', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    topic: testConfig.topic,
                    numQuestions: testConfig.numQuestions,
                    stream: stream
                }),
            })

            if (!response.ok) {
                throw new Error('Failed to generate questions')
            }

            const data = await response.json()
            setQuestions(data.questions)
            setTimeLeft(testConfig.timer * 60)
            setCurrentStep('test')
            setCurrentQuestionIndex(0)
            setUserAnswers({})
        } catch (error) {
            console.error('Error generating questions:', error)
            setQuestions(generateSampleQuestions())
            setTimeLeft(testConfig.timer * 60)
            setCurrentStep('test')
            setCurrentQuestionIndex(0)
            setUserAnswers({})
        } finally {
            setIsLoading(false)
        }
    }

    const generateSampleQuestions = (): Question[] => {
        const sampleQuestions: Question[] = [
            {
                id: '1',
                question: 'What is the time complexity of binary search?',
                options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
                correctAnswer: 1,
                explanation: 'Binary search has a time complexity of O(log n) as it divides the search space in half with each iteration.'
            },
            {
                id: '2',
                question: 'Which data structure follows LIFO principle?',
                options: ['Queue', 'Stack', 'Tree', 'Graph'],
                correctAnswer: 1,
                explanation: 'Stack follows Last In First Out (LIFO) principle where the last element added is the first one to be removed.'
            },
            {
                id: '3',
                question: 'What is the output of 2 + "2" in JavaScript?',
                options: ['4', '22', 'NaN', 'Error'],
                correctAnswer: 1,
                explanation: 'In JavaScript, the + operator performs string concatenation when one operand is a string.'
            },
            {
                id: '4',
                question: 'Which keyword is used to declare a constant in JavaScript?',
                options: ['var', 'let', 'const', 'final'],
                correctAnswer: 2,
                explanation: 'The const keyword is used to declare variables that cannot be reassigned.'
            },
            {
                id: '5',
                question: 'What does HTML stand for?',
                options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'Home Tool Markup Language'],
                correctAnswer: 0,
                explanation: 'HTML stands for Hyper Text Markup Language, the standard markup language for documents designed to be displayed in a web browser.'
            },
        ]

        const shuffled = [...sampleQuestions].sort(() => 0.5 - Math.random())
        return shuffled.slice(0, testConfig.numQuestions)
    }

    const handleAnswerSelect = (answerIndex: number) => {
        setUserAnswers(prev => ({
            ...prev,
            [questions[currentQuestionIndex].id]: answerIndex
        }))
    }

    const handleNextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1)
        } else {
            finishTest()
        }
    }

    const handlePreviousQuestion = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1)
        }
    }

    const finishTest = async () => {
        const correctAnswers = questions.filter(q =>
            userAnswers[q.id] === q.correctAnswer
        ).length

        const result: TestResult = {
            score: Math.round((correctAnswers / questions.length) * 100),
            totalQuestions: questions.length,
            correctAnswers,
            timeTaken: (testConfig.timer * 60) - timeLeft,
            answers: userAnswers
        }

        setTestResult(result)
        setCurrentStep('results')

        // Save to backend for cross-device access
        try {
            await fetch('/api/user/stats', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'mocktest',
                    payload: {
                        topic: testConfig.topic,
                        score: result.score,
                        totalQuestions: result.totalQuestions,
                        correctAnswers: result.correctAnswers,
                        stream: stream
                    }
                })
            })
            console.log('✅ Mock test result saved to Supabase')
        } catch (error) {
            console.error('❌ Failed to save to Supabase:', error)
        }
    }

    useEffect(() => {
        if (currentStep === 'test' && timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(prev => prev - 1), 1000)
            return () => clearTimeout(timer)
        } else if (currentStep === 'test' && timeLeft === 0) {
            finishTest()
        }
    }, [currentStep, timeLeft])

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins}:${secs.toString().padStart(2, '0')}`
    }

    const resetTest = () => {
        setCurrentStep('setup')
        setTestConfig({ topic: '', numQuestions: 5, timer: 10 })
        setQuestions([])
        setCurrentQuestionIndex(0)
        setUserAnswers({})
        setTimeLeft(0)
        setTestResult(null)
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar showSettings={true} showProfile={true} />

            <div className="max-w-4xl mx-auto px-4 py-8 pb-24">
                {currentStep === 'setup' && (
                    <>
                        <div className="text-center mb-12">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                                <Brain className="w-8 h-8 text-primary-600" />
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Mock Test Setup</h1>
                            <p className="text-gray-600">Configure your test and let AI generate questions for you</p>
                        </div>

                        <Card className="p-8">
                            {isLoadingStream ? (
                                <div className="flex flex-col items-center justify-center py-12">
                                    <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-4" />
                                    <p className="text-gray-600">Loading topics for your stream...</p>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Select Topic
                                        </label>
                                        <select
                                            value={testConfig.topic}
                                            onChange={(e) => setTestConfig(prev => ({ ...prev, topic: e.target.value }))}
                                            className="input-field"
                                        >
                                            <option value="">Choose a topic...</option>
                                            {topics.map((topic) => (
                                                <option key={topic} value={topic}>{topic}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Number of Questions: {testConfig.numQuestions}
                                        </label>
                                        <input
                                            type="range"
                                            min="3"
                                            max="15"
                                            value={testConfig.numQuestions}
                                            onChange={(e) => setTestConfig(prev => ({ ...prev, numQuestions: parseInt(e.target.value) }))}
                                            className="w-full"
                                        />
                                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                                            <span>3</span>
                                            <span>15</span>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Time Limit: {testConfig.timer} minutes
                                        </label>
                                        <input
                                            type="range"
                                            min="5"
                                            max="30"
                                            step="5"
                                            value={testConfig.timer}
                                            onChange={(e) => setTestConfig(prev => ({ ...prev, timer: parseInt(e.target.value) }))}
                                            className="w-full"
                                        />
                                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                                            <span>5 min</span>
                                            <span>30 min</span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={handleStartTest}
                                        disabled={!testConfig.topic || isLoading}
                                        className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isLoading ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                <span>Generating Questions...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Play className="w-5 h-5" />
                                                <span>Start Test</span>
                                            </>
                                        )}
                                    </button>

                                    <p className="text-sm text-center text-gray-500 mt-4">
                                        <span className="inline-flex items-center">
                                            <AlertCircle className="w-4 h-4 mr-1" />
                                            Powered by Google Gemini
                                        </span>
                                        <br />
                                        Questions are generated using AI to provide personalized learning experience.
                                    </p>
                                </div>
                            )}
                        </Card>
                    </>
                )}

                {currentStep === 'test' && questions.length > 0 && (
                    <>
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">{testConfig.topic}</h1>
                                <p className="text-gray-600">Question {currentQuestionIndex + 1} of {questions.length}</p>
                            </div>
                            <div className="flex items-center space-x-2 text-lg font-semibold text-primary-600">
                                <Timer className="w-5 h-5" />
                                <span>{formatTime(timeLeft)}</span>
                            </div>
                        </div>

                        <div className="mb-8">
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-primary-600 transition-all duration-300"
                                    style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                                />
                            </div>
                        </div>

                        <Card className="p-8 mb-6">
                            <h2 className="text-xl font-semibold text-gray-900 mb-6">
                                {questions[currentQuestionIndex].question}
                            </h2>

                            <div className="space-y-3">
                                {questions[currentQuestionIndex].options.map((option, index) => (
                                    <button
                                        key={index}
                                        onClick={() => handleAnswerSelect(index)}
                                        className={`w-full text-left p-4 rounded-lg border-2 transition-all text-gray-900 ${userAnswers[questions[currentQuestionIndex].id] === index
                                            ? 'border-primary-600 bg-primary-50'
                                            : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50 bg-white'
                                            }`}
                                    >
                                        <span className="font-medium text-gray-900">{String.fromCharCode(65 + index)}.</span> {option}
                                    </button>
                                ))}
                            </div>
                        </Card>

                        <Card className="p-4 flex items-center justify-between">
                            <button
                                onClick={handlePreviousQuestion}
                                disabled={currentQuestionIndex === 0}
                                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Previous
                            </button>

                            <div className="flex space-x-2">
                                {questions.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentQuestionIndex(index)}
                                        className={`w-8 h-8 rounded-full text-sm font-medium transition-all ${index === currentQuestionIndex
                                            ? 'bg-primary-600 text-white'
                                            : userAnswers[questions[index].id] !== undefined
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                                            }`}
                                    >
                                        {index + 1}
                                    </button>
                                ))}
                            </div>

                            {currentQuestionIndex === questions.length - 1 ? (
                                <button
                                    onClick={finishTest}
                                    className="btn-primary"
                                >
                                    Finish Test
                                </button>
                            ) : (
                                <button
                                    onClick={handleNextQuestion}
                                    className="btn-primary"
                                >
                                    Next
                                </button>
                            )}
                        </Card>
                    </>
                )}

                {currentStep === 'results' && testResult && (
                    <>
                        <div className="text-center mb-8">
                            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${testResult.score >= 70 ? 'bg-green-100' : testResult.score >= 40 ? 'bg-yellow-100' : 'bg-red-100'
                                }`}>
                                <Award className={`w-10 h-10 ${testResult.score >= 70 ? 'text-green-600' : testResult.score >= 40 ? 'text-yellow-600' : 'text-red-600'
                                    }`} />
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Test Complete!</h1>
                            <p className="text-gray-600">Here's how you performed</p>
                        </div>

                        <Card className="p-8 mb-6">
                            <div className="text-center mb-8">
                                <div className={`text-6xl font-bold mb-2 ${testResult.score >= 70 ? 'text-green-600' : testResult.score >= 40 ? 'text-yellow-600' : 'text-red-600'
                                    }`}>
                                    {testResult.score}%
                                </div>
                                <p className="text-gray-600">Your Score</p>
                            </div>

                            <div className="grid grid-cols-3 gap-4 text-center">
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <div className="text-2xl font-bold text-gray-900">{testResult.correctAnswers}</div>
                                    <div className="text-sm text-gray-600">Correct</div>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <div className="text-2xl font-bold text-gray-900">
                                        {testResult.totalQuestions - testResult.correctAnswers}
                                    </div>
                                    <div className="text-sm text-gray-600">Incorrect</div>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <div className="text-2xl font-bold text-gray-900">{formatTime(testResult.timeTaken)}</div>
                                    <div className="text-sm text-gray-600">Time Taken</div>
                                </div>
                            </div>
                        </Card>

                        <div className="space-y-4 mb-6">
                            <h2 className="text-xl font-semibold text-gray-900">Answer Review</h2>
                            {questions.map((question, index) => {
                                const userAnswer = testResult.answers[question.id]
                                const isCorrect = userAnswer === question.correctAnswer

                                return (
                                    <Card key={question.id} className="p-6">
                                        <div className="flex items-start space-x-3 mb-4">
                                            {isCorrect ? (
                                                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                                            ) : (
                                                <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                                            )}
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-gray-900 mb-3">
                                                    {index + 1}. {question.question}
                                                </h3>

                                                <div className="space-y-2">
                                                    {question.options.map((option, optionIndex) => (
                                                        <div
                                                            key={optionIndex}
                                                            className={`p-3 rounded-lg text-gray-900 ${optionIndex === question.correctAnswer
                                                                ? 'bg-green-50 border-2 border-green-200'
                                                                : optionIndex === userAnswer && !isCorrect
                                                                    ? 'bg-red-50 border-2 border-red-200'
                                                                    : 'bg-gray-50'
                                                                }`}
                                                        >
                                                            <span className="font-medium text-gray-900">{String.fromCharCode(65 + optionIndex)}.</span> {option}
                                                            {optionIndex === question.correctAnswer && (
                                                                <span className="ml-2 text-green-600 text-sm font-medium">✓ Correct</span>
                                                            )}
                                                            {optionIndex === userAnswer && !isCorrect && (
                                                                <span className="ml-2 text-red-600 text-sm font-medium">✗ Your answer</span>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>

                                                {question.explanation && (
                                                    <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                                                        <p className="text-sm text-blue-900">
                                                            <strong>Explanation:</strong> {question.explanation}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </Card>
                                )
                            })}
                        </div>

                        <Card className="p-6 flex items-center justify-center">
                            <button
                                onClick={resetTest}
                                className="btn-primary flex items-center space-x-2"
                            >
                                <RotateCcw className="w-5 h-5" />
                                <span>Take Another Test</span>
                            </button>
                        </Card>
                    </>
                )}
            </div>

            <BottomNav />
        </div>
    )
}
