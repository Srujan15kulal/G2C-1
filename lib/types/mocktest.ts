// Mock Test Level Configuration
export const LEVEL_CONFIG = {
    1: {
        difficulty: 'beginner',
        questions: 5,
        time: 10, // minutes
    },
    2: {
        difficulty: 'easy',
        questions: 10,
        time: 15,
    },
    3: {
        difficulty: 'intermediate',
        questions: 15,
        time: 20,
    },
    4: {
        difficulty: 'advanced',
        questions: 20,
        time: 30,
    },
    5: {
        difficulty: 'expert',
        questions: 25,
        time: 40,
    },
} as const;

export type Level = 1 | 2 | 3 | 4 | 5;
export type Difficulty = 'beginner' | 'easy' | 'intermediate' | 'advanced' | 'expert';

export interface LevelConfig {
    difficulty: Difficulty;
    questions: number;
    time: number;
}

export interface MockTestQuestion {
    id: string;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation?: string;
}

export interface MockTestResult {
    score: number;
    totalQuestions: number;
    correctAnswers: number;
    timeTaken: number;
    answers: { [key: string]: number };
}
