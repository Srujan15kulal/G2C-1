import { NextRequest, NextResponse } from 'next/server'
import { generateJSON } from '@/lib/gemini'
import { getServerSession } from 'next-auth'
import { supabase } from '@/lib/supabase'
import { authOptions } from '@/lib/auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action } = body

    if (action === 'save_score') {
      return await saveScore(body)
    }

    // Default action: generate questions
    const { topic, numQuestions, stream } = body

    if (!topic || !numQuestions) {
      return NextResponse.json(
        { error: 'Topic and number of questions are required' },
        { status: 400 }
      )
    }

    // Generate questions using Gemini
    const prompt = `Generate ${numQuestions} unique multiple choice questions about ${topic} for ${stream || 'computer science'} students. 
    Ensure questions are different from previous generations if possible.
    
    Requirements:
    - Each question should have 4 options (A, B, C, D)
    - Only one correct answer per question
    - Include explanations for correct answers
    - Questions should be of varying difficulty levels
    - Focus on practical and theoretical knowledge
    
    Format the response as a JSON array with the following structure:
    [
      {
        "id": "unique_id",
        "question": "Question text here?",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": 0,
        "explanation": "Explanation for why this is the correct answer"
      }
    ]
    
    Note: correctAnswer should be the index (0-3) of the correct option.`

    try {
      const questions = await generateJSON(prompt, "You are an expert computer science educator.")
      return NextResponse.json({ questions })
    } catch (error) {
      console.error('OpenAI generation error:', error)
      return NextResponse.json({
        questions: generateSampleQuestions(topic, numQuestions)
      })
    }

  } catch (error) {
    console.error('Error in mocktest route:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function saveScore(data: any) {
  try {
    const session = await getServerSession(authOptions as any)
    if (!session || !(session as any).user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const { score, totalQuestions, topic } = data

    const { data: user } = await supabase
      .from('users')
      .select('progress')
      .eq('email', (session as any).user.email)
      .single()

    const currentProgress = user?.progress || {}
    const currentMockTests = currentProgress.mockTests || []

    const newTestResult = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      topic,
      score,
      totalQuestions
    }

    const newProgress = {
      ...currentProgress,
      mockTests: [...currentMockTests, newTestResult]
    }

    const { error } = await supabase
      .from('users')
      .update({ progress: newProgress })
      .eq('email', (session as any).user.email)

    if (error) throw error

    return NextResponse.json({ message: 'Score saved successfully' })
  } catch (error) {
    console.error('Save score error:', error)
    return NextResponse.json({ message: 'Failed to save score' }, { status: 500 })
  }
}

function generateSampleQuestions(topic: string, numQuestions: number) {
  const sampleQuestions = {
    'Programming Basics': [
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
      }
    ],
    'Data Structures': [
      {
        id: '1',
        question: 'What is the primary purpose of a hash table?',
        options: ['Sorting data', 'Fast data retrieval', 'Data compression', 'Data encryption'],
        correctAnswer: 1,
        explanation: 'Hash tables are designed for fast data retrieval with average O(1) time complexity for search operations.'
      },
      {
        id: '2',
        question: 'Which sorting algorithm has the best average-case time complexity?',
        options: ['Bubble Sort', 'Quick Sort', 'Selection Sort', 'Insertion Sort'],
        correctAnswer: 1,
        explanation: 'Quick Sort has an average-case time complexity of O(n log n), making it one of the most efficient sorting algorithms.'
      },
      {
        id: '3',
        question: 'What is a binary tree?',
        options: ['A tree with at most 2 children per node', 'A tree with exactly 2 children per node', 'A tree with any number of children', 'A linear data structure'],
        correctAnswer: 0,
        explanation: 'A binary tree is a tree data structure in which each node has at most two children.'
      },
      {
        id: '4',
        question: 'Which data structure is used for recursion?',
        options: ['Queue', 'Stack', 'Array', 'Linked List'],
        correctAnswer: 1,
        explanation: 'The call stack is used to manage function calls in recursion.'
      },
      {
        id: '5',
        question: 'What is the worst-case time complexity of Bubble Sort?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'],
        correctAnswer: 2,
        explanation: 'Bubble Sort has a worst-case time complexity of O(n²) because of nested loops.'
      }
    ],
    // Add more topics as needed...
  }

  // Get questions for the topic or default to Programming Basics
  const allQuestions = sampleQuestions[topic as keyof typeof sampleQuestions] || sampleQuestions['Programming Basics']

  // Shuffle questions using Fisher-Yates algorithm
  const shuffled = [...allQuestions]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  // Return requested number of questions
  return shuffled.slice(0, numQuestions)
}

