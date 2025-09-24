import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, AlertTriangle, CheckCircle } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { addMessage, setTyping, updateMessage } from '../../store/slices/chatSlice';
import { updateSessionProgress } from '../../store/slices/assessmentSlice';
import { ChatMessage, Question, AssessmentResponse, RedFlag } from '../../types';
import { v4 as uuidv4 } from 'uuid';
import TypingIndicator from './TypingIndicator';
import QuestionRenderer from './QuestionRenderer';
import { detectRedFlags, calculateCreditScore } from '../../utils/mockData';
import AssessmentProgress from '../Assessment/AssessmentProgress';

const ChatInterface: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch();
  const { messages, isTyping } = useSelector((state: RootState) => state.chat);
  const { currentAssessment, currentSession } = useSelector((state: RootState) => state.assessment);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    // Start assessment with first question
    if (currentAssessment && messages.length === 0) {
      let welcomeMessage = '';

      if (currentAssessment.category === 'credit-scoring') {
        welcomeMessage = `Welcome to the ${currentAssessment.title}! I'll guide you through a comprehensive credit assessment covering your financial profile, business operations, and behavioral indicators. Your responses will help us determine your creditworthiness and risk profile.`;
      } else {
        welcomeMessage = `Welcome to the ${currentAssessment.title}! I'll guide you through a series of questions to help understand your psychological profile. Please answer honestly - there are no right or wrong answers.`;
      }

      const welcomeMsg: ChatMessage = {
        id: uuidv4(),
        type: 'system',
        content: welcomeMessage,
        timestamp: new Date().toISOString(),
      };
      dispatch(addMessage(welcomeMsg));

      setTimeout(() => {
        askNextQuestion();
      }, 1500);
    }
  }, [currentAssessment]);

  const askNextQuestion = () => {
    if (!currentAssessment) return;

    // Handle credit scoring assessment with segments
    if (currentAssessment.category === 'credit-scoring' && currentAssessment.segments) {
      const totalQuestions = currentAssessment.segments.reduce((total, segment) => total + segment.questions.length, 0);

      if (currentQuestionIndex >= totalQuestions) {
        // Assessment complete - calculate results
        handleAssessmentComplete();
        return;
      }

      // Find the current segment and question within that segment
      let questionIndexInSegment = 0;
      let currentSegment = null;

      for (const segment of currentAssessment.segments) {
        if (currentQuestionIndex < questionIndexInSegment + segment.questions.length) {
          currentSegment = segment;
          break;
        }
        questionIndexInSegment += segment.questions.length;
      }

      if (!currentSegment) return;

      const questionInSegment = currentSegment.questions[currentQuestionIndex - questionIndexInSegment];
      const questionMessage: ChatMessage = {
        id: uuidv4(),
        type: 'question',
        content: questionInSegment.question,
        timestamp: new Date().toISOString(),
        questionId: questionInSegment.id,
      };

      dispatch(setTyping(true));
      setTimeout(() => {
        dispatch(setTyping(false));
        dispatch(addMessage(questionMessage));
      }, 1000);
      return;
    }

    // Handle traditional assessment
    if (currentQuestionIndex >= currentAssessment.questions.length) {
      // Assessment complete
      const completionMessage: ChatMessage = {
        id: uuidv4(),
        type: 'system',
        content: 'Thank you for completing the assessment! Your responses have been recorded and analyzed. You can view your results in your profile.',
        timestamp: new Date().toISOString(),
      };
      dispatch(addMessage(completionMessage));
      return;
    }

    const question = currentAssessment.questions[currentQuestionIndex];
    const questionMessage: ChatMessage = {
      id: uuidv4(),
      type: 'question',
      content: question.text,
      timestamp: new Date().toISOString(),
      questionId: question.id,
    };

    dispatch(setTyping(true));
    setTimeout(() => {
      dispatch(setTyping(false));
      dispatch(addMessage(questionMessage));
    }, 1000);
  };

  const handleAssessmentComplete = async () => {
    if (!currentSession || !currentAssessment) return;

    try {
      // Calculate credit scoring results if it's a credit scoring assessment
      if (currentAssessment.category === 'credit-scoring') {
        const creditResult = calculateCreditScore(currentSession.responses || []);

        // Update session with credit scoring results
        const completedSession = {
          ...currentSession,
          status: 'completed' as const,
          completedAt: new Date().toISOString(),
          creditScoringResult: creditResult,
          redFlags: [...(currentSession.redFlags || []), ...creditResult.redFlags],
        };

        dispatch(updateSessionProgress(completedSession));

        // Show completion message with credit score
        const completionMessage: ChatMessage = {
          id: uuidv4(),
          type: 'system',
          content: `🎉 Assessment Complete! Your credit score is ${creditResult.creditScore} out of 100. Grade: ${creditResult.grade}. Overall Risk Level: ${creditResult.overallRiskLevel}. You can view detailed results in your profile.`,
          timestamp: new Date().toISOString(),
        };
        dispatch(addMessage(completionMessage));
      } else {
        // Handle traditional assessment completion
        const completedSession = {
          ...currentSession,
          status: 'completed' as const,
          completedAt: new Date().toISOString(),
        };

        dispatch(updateSessionProgress(completedSession));

        const completionMessage: ChatMessage = {
          id: uuidv4(),
          type: 'system',
          content: 'Thank you for completing the assessment! Your responses have been recorded and analyzed. You can view your results in your profile.',
          timestamp: new Date().toISOString(),
        };
        dispatch(addMessage(completionMessage));
      }
    } catch (error) {
      console.error('Error completing assessment:', error);
      const errorMessage: ChatMessage = {
        id: uuidv4(),
        type: 'system',
        content: 'There was an error processing your assessment. Please try again or contact support.',
        timestamp: new Date().toISOString(),
      };
      dispatch(addMessage(errorMessage));
    }
  };

  const handleQuestionResponse = async (answer: any, questionId: string) => {
    if (!currentAssessment || !currentSession) return;

    let question = null;
    let segment = null;
    let segmentIndex = 0;

    // Find the question in credit scoring assessment
    if (currentAssessment.category === 'credit-scoring' && currentAssessment.segments) {
      for (let i = 0; i < currentAssessment.segments.length; i++) {
        const seg = currentAssessment.segments[i];
        const foundQuestion = seg.questions.find(q => q.id === questionId);
        if (foundQuestion) {
          question = foundQuestion;
          segment = seg;
          segmentIndex = i;
          break;
        }
      }
    } else {
      // Find question in traditional assessment
      question = currentAssessment.questions.find(q => q.id === questionId);
    }

    if (!question) return;

    // Create response record with segment information for credit scoring
    const response: AssessmentResponse = {
      questionId,
      answer,
      timestamp: new Date().toISOString(),
      responseTime: 0, // Could track actual response time
    };

    // Update session progress
    const updatedSession = {
      ...currentSession,
      currentQuestionIndex: currentQuestionIndex + 1,
      responses: [...(currentSession.responses || []), response],
    };

    dispatch(updateSessionProgress(updatedSession));
    setCurrentQuestionIndex(prev => prev + 1);

    // Continue with next question after delay
    setTimeout(() => {
      askNextQuestion();
    }, 2000);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: uuidv4(),
      type: 'answer',
      content: inputValue,
      timestamp: new Date().toISOString(),
    };

    dispatch(addMessage(userMessage));
    setInputValue('');

    // Handle as question response if we have a current question
    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.type === 'question' && lastMessage.questionId) {
      handleQuestionResponse(inputValue, lastMessage.questionId);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Progress Bar */}
      {currentAssessment && currentSession && (
        <AssessmentProgress session={currentSession} assessment={currentAssessment} />
      )}

      {/* Chat Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-100 p-2 rounded-full">
            <Bot className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {currentAssessment?.title || 'Psychometric Assessment'}
            </h2>
            <p className="text-sm text-gray-600">
              {currentAssessment?.description || 'Let\'s explore your psychological profile together'}
            </p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center py-8">
            <Bot className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Welcome to PsychoBot</h3>
            <p className="text-gray-600">I'm here to guide you through your psychological assessment. Let's begin!</p>
          </div>
        )}

        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.type === 'answer' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex items-start space-x-2 max-w-xs lg:max-w-md ${message.type === 'answer' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`flex-shrink-0 ${message.type === 'answer' ? 'bg-blue-100' : 'bg-gray-100'} p-2 rounded-full`}>
                {message.type === 'answer' ? (
                  <User className="h-4 w-4 text-blue-600" />
                ) : (
                  <Bot className="h-4 w-4 text-gray-600" />
                )}
              </div>
              <div className={`px-4 py-2 rounded-lg ${
                message.type === 'answer'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-900 shadow-sm border border-gray-200'
              }`}>
                {message.type === 'question' && message.questionId ? (
                  <QuestionRenderer 
                    message={message} 
                    onResponse={handleQuestionResponse}
                  />
                ) : (
                  <div className="text-sm">
                    {message.type === 'system' && message.content.includes('⚠️') ? (
                      <div className="flex items-start space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                        <p className="text-red-800">{message.content}</p>
                      </div>
                    ) : message.type === 'system' && message.content.includes('Thank you for completing') ? (
                      <div className="flex items-start space-x-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <p className="text-green-800">{message.content}</p>
                      </div>
                    ) : (
                      <p>{message.content}</p>
                    )}
                  </div>
                )}
                <p className={`text-xs mt-1 ${message.type === 'answer' ? 'text-blue-100' : 'text-gray-500'}`}>
                  {new Date(message.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
          </div>
        ))}

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 p-4">
        {currentAssessment && (
          <div className="mb-3 flex items-center justify-between text-sm text-gray-600">
            {currentAssessment.category === 'credit-scoring' && currentAssessment.segments ? (
              <>
                <span>Question {currentQuestionIndex + 1} of {currentAssessment.segments.reduce((total, segment) => total + segment.questions.length, 0)}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(currentQuestionIndex / currentAssessment.segments.reduce((total, segment) => total + segment.questions.length, 0)) * 100}%` }}
                    />
                  </div>
                  <span>{Math.round((currentQuestionIndex / currentAssessment.segments.reduce((total, segment) => total + segment.questions.length, 0)) * 100)}%</span>
                </div>
              </>
            ) : (
              <>
                <span>Question {currentQuestionIndex + 1} of {currentAssessment.questions.length}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${((currentQuestionIndex) / currentAssessment.questions.length) * 100}%` }}
                    />
                  </div>
                  <span>{Math.round(((currentQuestionIndex) / currentAssessment.questions.length) * 100)}%</span>
                </div>
              </>
            )}
          </div>
        )}
        <div className="flex space-x-2">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your response..."
            className="flex-1 resize-none border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={1}
            style={{ minHeight: '40px', maxHeight: '120px' }}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;