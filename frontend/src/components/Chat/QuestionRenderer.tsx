import React, { useState } from 'react';
import { ChatMessage, Question } from '../../types';

interface QuestionRendererProps {
  message: ChatMessage;
  onResponse: (answer: any, questionId: string) => void;
}

const QuestionRenderer: React.FC<QuestionRendererProps> = ({ message, onResponse }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<any>(null);
  const [hasResponded, setHasResponded] = useState(false);

  // Get question type from message content patterns
  const getQuestionType = (content: string): Question['type'] => {
    if (content.includes('scale') || content.includes('rate') || content.includes('1 to 5')) {
      return 'scale';
    }
    if (content.includes('describe') || content.includes('explain') || content.includes('tell me about')) {
      return 'text';
    }
    if (content.includes('yes') || content.includes('no') || content.includes('true') || content.includes('false')) {
      return 'binary';
    }
    return 'multiple-choice';
  };

  const questionType = getQuestionType(message.content);

  const handleAnswerSubmit = (answer: any) => {
    if (hasResponded) return;
    
    setSelectedAnswer(answer);
    setHasResponded(true);
    onResponse(answer, message.questionId!);
  };

  const renderQuestionInput = () => {
    if (hasResponded) {
      return (
        <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-800">✓ Response recorded: {selectedAnswer}</p>
        </div>
      );
    }

    switch (questionType) {
      case 'multiple-choice':
        const options = ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'];
        return (
          <div className="space-y-2 mt-3">
            {options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSubmit(option)}
                className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border border-gray-300 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full opacity-0 group-hover:opacity-50" />
                  </div>
                  <span className="text-sm">{option}</span>
                </div>
              </button>
            ))}
          </div>
        );

      case 'scale':
        const scaleMax = 5;
        const scaleMin = 1;
        return (
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-500 mb-2">
              <span>Strongly Disagree</span>
              <span>Strongly Agree</span>
            </div>
            <div className="flex justify-between">
              {Array.from({ length: scaleMax - scaleMin + 1 }, (_, i) => {
                const value = scaleMin + i;
                return (
                  <button
                    key={value}
                    onClick={() => handleAnswerSubmit(value)}
                    className="w-10 h-10 rounded-full border border-gray-300 hover:border-blue-300 hover:bg-blue-50 transition-colors flex items-center justify-center text-sm font-medium"
                  >
                    {value}
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'binary':
        return (
          <div className="flex space-x-3 mt-3">
            <button
              onClick={() => handleAnswerSubmit('Yes')}
              className="flex-1 p-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors text-center"
            >
              Yes
            </button>
            <button
              onClick={() => handleAnswerSubmit('No')}
              className="flex-1 p-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors text-center"
            >
              No
            </button>
          </div>
        );

      case 'text':
        return (
          <div className="mt-3">
            <textarea
              placeholder="Type your response..."
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.ctrlKey && e.currentTarget.value.trim()) {
                  handleAnswerSubmit(e.currentTarget.value);
                }
              }}
            />
            <p className="text-xs text-gray-500 mt-1">Press Ctrl+Enter to submit</p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <p className="text-sm mb-2">{message.content}</p>
      {renderQuestionInput()}
    </div>
  );
};

export default QuestionRenderer;