import { Assessment, Question } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { RedFlag } from '../types';

export const createMockAssessment = (category: string): Assessment => {
  const questions: Question[] = [];
  
  if (category === 'personality') {
    questions.push(
      {
        id: uuidv4(),
        type: 'scale',
        text: 'I see myself as someone who is talkative',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Strongly Disagree', max: 'Strongly Agree' },
        required: true,
        category: 'extraversion',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'scale',
        text: 'I see myself as someone who tends to find fault with others',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Strongly Disagree', max: 'Strongly Agree' },
        required: true,
        category: 'agreeableness',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'scale',
        text: 'I see myself as someone who does a thorough job',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Strongly Disagree', max: 'Strongly Agree' },
        required: true,
        category: 'conscientiousness',
        weight: 1,
      }
    );
  } else if (category === 'cognitive') {
    questions.push(
      {
        id: uuidv4(),
        type: 'multiple-choice',
        text: 'How often do you have trouble concentrating on tasks?',
        options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'],
        required: true,
        category: 'attention',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'text',
        text: 'Describe a complex problem you solved recently and your approach to solving it.',
        required: true,
        category: 'problem-solving',
        weight: 1,
      }
    );
  }

  return {
    id: uuidv4(),
    title: `${category.charAt(0).toUpperCase() + category.slice(1)} Assessment`,
    description: `Comprehensive ${category} evaluation`,
    category: category as any,
    questions,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    estimatedDuration: Math.floor(questions.length * 1.5),
  };
};

export const detectRedFlags = (response: any, question: Question): RedFlag[] => {
  const redFlags: RedFlag[] = [];
  
  // Example red flag detection logic
  if (typeof response === 'string') {
    const lowerResponse = response.toLowerCase();
    
    // Suicidal ideation detection
    const suicidalKeywords = ['suicide', 'kill myself', 'end it all', 'better off dead', 'want to die'];
    if (suicidalKeywords.some(keyword => lowerResponse.includes(keyword))) {
      redFlags.push({
        id: uuidv4(),
        type: 'high-risk',
        category: 'suicidal ideation',
        message: 'Potential suicidal ideation detected in response',
        severity: 5,
        triggered: true,
        timestamp: new Date().toISOString(),
        questionId: question.id,
        response,
      });
    }
    
    // Substance abuse detection
    const substanceKeywords = ['drink every day', 'need alcohol', 'can\'t stop drinking', 'using drugs'];
    if (substanceKeywords.some(keyword => lowerResponse.includes(keyword))) {
      redFlags.push({
        id: uuidv4(),
        type: 'moderate-risk',
        category: 'substance abuse',
        message: 'Potential substance abuse patterns detected',
        severity: 3,
        triggered: true,
        timestamp: new Date().toISOString(),
        questionId: question.id,
        response,
      });
    }
  }
  
  return redFlags;
};