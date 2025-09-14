import React, { useState } from 'react';
import { ChatMessage, Question } from '../../types';
import { useDispatch } from 'react-redux';
import { addMessage } from '../../store/Slices/chatSlice';
import { v4 as uuidv4 } from 'uuid';

interface QuestionRendererProps {
  message: ChatMessage;
}

const QuestionRenderer: React.FC<QuestionRendererProps> = ({ message }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<any>(null);
  const dispatch = useDispatch();

  // Mock question data based on message content
  const question: Question = {
    id: message.questionId || uuidv4(),
    type: 'multiple-choice',
    text: message.content,
    options: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'],
    required: true,
  };

  const handleAnswerSubmit = (answer: any) => {
    setSelectedAnswer(answer);
    
    const answerMessage: ChatMessage = {
      id: uuidv4(),
      type: 'answer',
      content: typeof answer === 'string' ? answer : `Selected: ${answer}`,
      timestamp: new Date().toISOString(),
      questionId: question.id,
      answer,
    };

    dispatch(addMessage(answerMessage));
  };

  const renderQuestionInput = () => {
    switch (question.type) {
      case 'multiple-choice':
        return (
          <div className="space-y-2 mt-3">
            {question.options?.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSubmit(option)}
                className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-blue-300 transition-colors"
                disabled={selectedAnswer !== null}
              >
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border border-gray-300 rounded-full flex items-center justify-center">
                    {selectedAnswer === option && <div className="w-2 h-2 bg-blue-600 rounded-full" />}
                  </div>
                  <span className="text-sm">{option}</span>
                </div>
              </button>
            ))}
          </div>
        );

      case 'scale':
        return (
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-500 mb-2">
              <span>{question.scaleLabels?.min || 'Min'}</span>
              <span>{question.scaleLabels?.max || 'Max'}</span>
            </div>
            <div className="flex justify-between">
              {Array.from({ length: (question.scaleMax || 5) - (question.scaleMin || 1) + 1 }, (_, i) => {
                const value = (question.scaleMin || 1) + i;
                return (
                  <button
                    key={value}
                    onClick={() => handleAnswerSubmit(value)}
                    className={`w-8 h-8 rounded-full border transition-colors ${
                      selectedAnswer === value
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-gray-300 hover:border-blue-300'
                    }`}
                    disabled={selectedAnswer !== null}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'text':
        return (
          <div className="mt-3">
            <textarea
              placeholder="Type your response..."
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              onBlur={(e) => {
                if (e.target.value.trim()) {
                  handleAnswerSubmit(e.target.value);
                }
              }}
              disabled={selectedAnswer !== null}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <p className="text-sm mb-2">{question.text}</p>
      {renderQuestionInput()}
    </div>
  );
};

export default QuestionRenderer;