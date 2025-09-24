import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { addMessage, setTyping, updateMessage } from '../../store/slices/chatSlice';
import { v4 as uuidv4 } from 'uuid';
import TypingIndicator from './TypingIndicator';
import {
  useStartChatbotSessionMutation,
  useGetChatbotQuestionQuery,
  useSubmitChatbotAnswerMutation,
  useGetChatbotProgressQuery,
  useGetChatbotResultsQuery,
  ChatbotQuestion,
  ChatbotSession
} from '../../store/api';

interface CreditScoringChatbotProps {
  borrowerId: string;
  applicationId?: string;
  onComplete?: (results: any) => void;
  onClose?: () => void;
}

const CreditScoringChatbot: React.FC<CreditScoringChatbotProps> = ({
  borrowerId,
  applicationId,
  onComplete,
  onClose
}) => {
  const [inputValue, setInputValue] = useState('');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<ChatbotQuestion | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch();

  // API hooks
  const [startSession, { isLoading: isStartingSession }] = useStartChatbotSessionMutation();
  const [submitAnswer, { isLoading: isSubmittingAnswer }] = useSubmitChatbotAnswerMutation();

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentQuestion, isLoading]);

  // Start session on mount
  useEffect(() => {
    const initializeSession = async () => {
      try {
        setIsLoading(true);
        const result = await startSession({ borrowerId, applicationId }).unwrap();
        setSessionId(result.data.sessionId);

        // Add welcome message
        const welcomeMessage = {
          id: uuidv4(),
          type: 'system' as const,
          content: `Welcome to the Credit Scoring Assessment! I'll guide you through ${result.data.progress.totalQuestions} questions across 8 segments to evaluate your creditworthiness. Please answer honestly - there are no right or wrong answers.`,
          timestamp: new Date().toISOString(),
        };
        dispatch(addMessage(welcomeMessage));

        // Set current question
        if (result.data.currentQuestion) {
          setCurrentQuestion(result.data.currentQuestion);
          askQuestion(result.data.currentQuestion);
        }
      } catch (error) {
        console.error('Failed to start chatbot session:', error);
        const errorMessage = {
          id: uuidv4(),
          type: 'system' as const,
          content: '⚠️ Failed to start the credit scoring assessment. Please try again.',
          timestamp: new Date().toISOString(),
        };
        dispatch(addMessage(errorMessage));
      } finally {
        setIsLoading(false);
      }
    };

    initializeSession();
  }, [borrowerId, applicationId, startSession, dispatch]);

  const askQuestion = (question: ChatbotQuestion) => {
    dispatch(setTyping(true));
    setTimeout(() => {
      dispatch(setTyping(false));
      const questionMessage = {
        id: uuidv4(),
        type: 'question' as const,
        content: question.question,
        timestamp: new Date().toISOString(),
        questionId: question.id,
        metadata: {
          segment: question.segment,
          segmentName: question.segmentName,
          variable: question.variable,
          options: question.options,
          inputType: question.inputType,
          required: question.required
        }
      };
      dispatch(addMessage(questionMessage));
    }, 1000);
  };

  const handleSubmitAnswer = async () => {
    if (!inputValue.trim() || !currentQuestion || !sessionId) return;

    const userMessage = {
      id: uuidv4(),
      type: 'answer' as const,
      content: inputValue,
      timestamp: new Date().toISOString(),
    };
    dispatch(addMessage(userMessage));

    const answerToSubmit = currentQuestion.inputType === 'numeric' ? Number(inputValue) : inputValue;
    setInputValue('');

    try {
      setIsLoading(true);
      const result = await submitAnswer({ sessionId, answer: answerToSubmit }).unwrap();

      if (result.data.nextQuestion) {
        // Continue with next question
        setCurrentQuestion(result.data.nextQuestion);
        askQuestion(result.data.nextQuestion);
      } else {
        // Assessment completed
        const completionMessage = {
          id: uuidv4(),
          type: 'system' as const,
          content: '🎉 Assessment completed! Calculating your credit score...',
          timestamp: new Date().toISOString(),
        };
        dispatch(addMessage(completionMessage));

        // Show results after a delay
        setTimeout(() => {
          if (result.data.scores) {
            const resultsMessage = {
              id: uuidv4(),
              type: 'system' as const,
              content: `📊 **Your Credit Score Results:**\n\n` +
                `**Total Score:** ${result.data.scores.totalScore}/100\n` +
                `**Grade:** ${result.data.scores.grade}\n` +
                `**Data Points:** ${result.data.scores.componentBreakdown.dataPoints}/100\n` +
                `**Credit Ratios:** ${result.data.scores.componentBreakdown.creditRatios}/100\n` +
                `**Borrower Attributes:** ${result.data.scores.componentBreakdown.borrowerAttributes}/100\n` +
                `**Psychometric:** ${result.data.scores.componentBreakdown.psychometric}/100\n\n` +
                `Thank you for completing the assessment!`,
              timestamp: new Date().toISOString(),
            };
            dispatch(addMessage(resultsMessage));

            if (onComplete) {
              onComplete(result.data.scores);
            }
          }
        }, 2000);
      }
    } catch (error) {
      console.error('Failed to submit answer:', error);
      const errorMessage = {
        id: uuidv4(),
        type: 'system' as const,
        content: '⚠️ Failed to submit your answer. Please try again.',
        timestamp: new Date().toISOString(),
      };
      dispatch(addMessage(errorMessage));
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !isLoading) {
      e.preventDefault();
      handleSubmitAnswer();
    }
  };

  const renderQuestionOptions = (question: ChatbotQuestion) => {
    if (!question.options || question.options.length === 0) {
      return null;
    }

    if (Array.isArray(question.options) && typeof question.options[0] === 'string') {
      // Simple string options
      return (
        <div className="space-y-2 mt-4">
          {(question.options as string[]).map((option, index) => (
            <button
              key={index}
              onClick={() => {
                setInputValue(option);
                setTimeout(() => handleSubmitAnswer(), 500);
              }}
              disabled={isLoading}
              className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors disabled:opacity-50"
            >
              {option}
            </button>
          ))}
        </div>
      );
    } else {
      // Options with points (for psychometric questions)
      return (
        <div className="space-y-2 mt-4">
          {(question.options as Array<{ label: string; points: number }>).map((option, index) => (
            <button
              key={index}
              onClick={() => {
                setInputValue(option.label);
                setTimeout(() => handleSubmitAnswer(), 500);
              }}
              disabled={isLoading}
              className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors disabled:opacity-50"
            >
              {option.label}
            </button>
          ))}
        </div>
      );
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-2 rounded-full">
              <Bot className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Credit Scoring Assessment
              </h2>
              <p className="text-sm text-gray-600">
                {currentQuestion ? `Segment ${currentQuestion.segment}: ${currentQuestion.segmentName}` : 'Loading...'}
              </p>
            </div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {isStartingSession && (
          <div className="text-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
            <p className="text-gray-600">Starting your credit scoring assessment...</p>
          </div>
        )}

        {currentQuestion && renderQuestionOptions(currentQuestion)}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      {currentQuestion && currentQuestion.inputType === 'text' && (
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={
                currentQuestion.inputType === 'numeric'
                  ? "Enter a number..."
                  : currentQuestion.variable === 'gross_profit_total_revenue' ||
                    currentQuestion.variable === 'total_debt_total_assets'
                    ? "Enter as: number, number"
                    : "Type your answer..."
              }
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            />
            <button
              onClick={handleSubmitAnswer}
              disabled={!inputValue.trim() || isLoading}
              className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="h-5 w-5" />
              )}
            </button>
          </div>
          {currentQuestion.validation?.pattern && (
            <p className="text-xs text-gray-500 mt-1">
              Format: {currentQuestion.validation.pattern}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default CreditScoringChatbot;