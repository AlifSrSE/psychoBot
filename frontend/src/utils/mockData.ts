import { Assessment, Question } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const createMockAssessment = (category: string): Assessment => {
  const questions: Question[] = [];
  
  if (category === 'personality') {
    questions.push(
      {
        id: uuidv4(),
        type: 'scale',
        text: 'I see myself as someone who is talkative and outgoing',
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
        text: 'I see myself as someone who is generally trusting of others',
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
        text: 'I see myself as someone who does a thorough job and pays attention to details',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Strongly Disagree', max: 'Strongly Agree' },
        required: true,
        category: 'conscientiousness',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'scale',
        text: 'I see myself as someone who worries a lot and gets anxious easily',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Strongly Disagree', max: 'Strongly Agree' },
        required: true,
        category: 'neuroticism',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'scale',
        text: 'I see myself as someone who is original and comes up with new ideas',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Strongly Disagree', max: 'Strongly Agree' },
        required: true,
        category: 'openness',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'text',
        text: 'Describe a recent situation where you had to work with others. How did you handle any conflicts or disagreements?',
        required: true,
        category: 'social_interaction',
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
      },
      {
        id: uuidv4(),
        type: 'scale',
        text: 'How would you rate your ability to remember important information?',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Very Poor', max: 'Excellent' },
        required: true,
        category: 'memory',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'multiple-choice',
        text: 'When learning something new, which approach works best for you?',
        options: ['Visual aids and diagrams', 'Hands-on practice', 'Reading and taking notes', 'Discussion and explanation', 'Trial and error'],
        required: true,
        category: 'learning_style',
        weight: 1,
      }
    );
  } else if (category === 'behavioral') {
    questions.push(
      {
        id: uuidv4(),
        type: 'scale',
        text: 'How often do you act impulsively without thinking about consequences?',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Never', max: 'Very Often' },
        required: true,
        category: 'impulsivity',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'text',
        text: 'Describe how you typically handle stress or pressure in your daily life.',
        required: true,
        category: 'stress_management',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'multiple-choice',
        text: 'How do you typically make important decisions?',
        options: ['Carefully analyze all options', 'Go with my gut feeling', 'Ask others for advice', 'Avoid making the decision', 'Make quick decisions and adjust later'],
        required: true,
        category: 'decision_making',
        weight: 1,
      }
    );
  } else if (category === 'emotional') {
    questions.push(
      {
        id: uuidv4(),
        type: 'scale',
        text: 'How well can you identify and understand your own emotions?',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Very Poorly', max: 'Very Well' },
        required: true,
        category: 'self_awareness',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'text',
        text: 'Tell me about a time when you helped someone who was feeling upset or distressed.',
        required: true,
        category: 'empathy',
        weight: 1,
      },
      {
        id: uuidv4(),
        type: 'scale',
        text: 'How well do you manage your emotions during difficult situations?',
        scaleMin: 1,
        scaleMax: 5,
        scaleLabels: { min: 'Very Poorly', max: 'Very Well' },
        required: true,
        category: 'emotional_regulation',
        weight: 1,
      }
    );
  }

  return {
    id: uuidv4(),
    title: `${category.charAt(0).toUpperCase() + category.slice(1)} Assessment`,
    description: `Comprehensive ${category} evaluation with ${questions.length} questions`,
    category: category as any,
    questions,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    estimatedDuration: Math.floor(questions.length * 2),
  };
};

export const detectRedFlags = (response: any, question: Question): RedFlag[] => {
  const redFlags: RedFlag[] = [];
  
  if (typeof response === 'string') {
    const lowerResponse = response.toLowerCase();
    
    // Suicidal ideation detection
    const suicidalKeywords = [
      'suicide', 'kill myself', 'end it all', 'better off dead', 'want to die',
      'no point living', 'wish i was dead', 'ending my life', 'not worth living',
      'everyone would be better without me'
    ];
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
    const substanceKeywords = [
      'drink every day', 'need alcohol', 'can\'t stop drinking', 'using drugs',
      'addicted to', 'substance abuse', 'drug problem', 'alcohol problem',
      'can\'t function without', 'need pills to'
    ];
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

    // Self-harm detection
    const selfHarmKeywords = [
      'cut myself', 'self harm', 'hurt myself', 'self injury',
      'cutting', 'burning myself', 'self mutilation'
    ];
    if (selfHarmKeywords.some(keyword => lowerResponse.includes(keyword))) {
      redFlags.push({
        id: uuidv4(),
        type: 'high-risk',
        category: 'self-harm',
        message: 'Self-harm behavior detected in response',
        severity: 4,
        triggered: true,
        timestamp: new Date().toISOString(),
        questionId: question.id,
        response,
      });
    }

    // Violence/aggression detection
    const violenceKeywords = [
      'want to hurt', 'kill someone', 'violent thoughts', 'rage',
      'want to attack', 'homicidal', 'violent urges'
    ];
    if (violenceKeywords.some(keyword => lowerResponse.includes(keyword))) {
      redFlags.push({
        id: uuidv4(),
        type: 'high-risk',
        category: 'violence risk',
        message: 'Potential violence or aggression risk detected',
        severity: 5,
        triggered: true,
        timestamp: new Date().toISOString(),
        questionId: question.id,
        response,
      });
    }
  }

  // Numeric response analysis
  if (typeof response === 'number') {
    // High anxiety/neuroticism scores
    if (question.category === 'neuroticism' && response >= 4) {
      redFlags.push({
        id: uuidv4(),
        type: 'attention-needed',
        category: 'high anxiety',
        message: 'High anxiety levels indicated',
        severity: 2,
        triggered: true,
        timestamp: new Date().toISOString(),
        questionId: question.id,
        response,
      });
    }

    // Extreme impulsivity
    if (question.category === 'impulsivity' && response >= 4) {
      redFlags.push({
        id: uuidv4(),
        type: 'moderate-risk',
        category: 'impulsivity',
        message: 'High impulsivity levels detected',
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