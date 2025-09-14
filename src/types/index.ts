export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'user' | 'psychologist';
    createdAt: string;
    lastActive: string;
  }
  
  export interface Assessment {
    id: string;
    title: string;
    description: string;
    category: 'personality' | 'cognitive' | 'behavioral' | 'emotional';
    questions: Question[];
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    estimatedDuration: number;
  }
  
  export interface Question {
    id: string;
    type: 'multiple-choice' | 'scale' | 'text' | 'binary';
    text: string;
    options?: string[];
    scaleMin?: number;
    scaleMax?: number;
    scaleLabels?: { min: string; max: string };
    required: boolean;
    category?: string;
    weight?: number;
  }
  
  export interface ChatMessage {
    id: string;
    type: 'question' | 'answer' | 'system';
    content: string;
    timestamp: string;
    questionId?: string;
    answer?: any;
    isTyping?: boolean;
  }
  
  export interface AssessmentSession {
    id: string;
    userId: string;
    assessmentId: string;
    status: 'in-progress' | 'completed' | 'abandoned';
    currentQuestionIndex: number;
    responses: AssessmentResponse[];
    startedAt: string;
    completedAt?: string;
    score?: number;
    interpretation?: string;
    redFlags: RedFlag[];
  }
  
  export interface AssessmentResponse {
    questionId: string;
    answer: any;
    timestamp: string;
    responseTime: number;
  }
  
  export interface RedFlag {
    id: string;
    type: 'high-risk' | 'moderate-risk' | 'attention-needed';
    category: string;
    message: string;
    severity: 1 | 2 | 3 | 4 | 5;
    triggered: boolean;
    timestamp: string;
    questionId?: string;
    response?: any;
  }
  
  export interface AnalyticsData {
    totalAssessments: number;
    completionRate: number;
    averageScore: number;
    redFlagCount: number;
    categoryBreakdown: Record<string, number>;
    trendsData: { date: string; count: number; score: number }[];
  }