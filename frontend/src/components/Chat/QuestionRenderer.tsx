import React, { useState } from 'react';
import { ChatMessage, Question, SegmentQuestion, ScoreOption } from '../../types';

interface QuestionRendererProps {
  message: ChatMessage;
  onResponse: (answer: any, questionId: string) => void;
}

const QuestionRenderer: React.FC<QuestionRendererProps> = ({ message, onResponse }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<any>(null);
  const [hasResponded, setHasResponded] = useState(false);
  const [numericValue, setNumericValue] = useState('');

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

  // Check if this is a credit scoring question with specific options
  const getCreditScoringOptions = (content: string): string[] | ScoreOption[] | null => {
    // Segment 1 options
    if (content.includes('borrow from')) {
      return ["Supplier", "MFI", "NBFI", "Bank", "Drutoloan"];
    }
    if (content.includes('percentage of your last loan')) {
      return ["10%", "25%", "50%", "70%", "90%"];
    }
    if (content.includes('payment history')) {
      return ["On-time", "Overdue <3 days", "Overdue <7 days", "Default/NPL"];
    }

    // Segment 2 options
    if (content.includes('pay rent before the 15th')) {
      return ["Yes", "No"];
    }
    if (content.includes('money went through your bank')) {
      return ["More than 500,000 BDT", "250,000-500,000 BDT", "Less than 250,000 BDT"];
    }
    if (content.includes('average monthly MFS transaction')) {
      return ["50,000+ BDT", "Below 50,000 BDT"];
    }

    // Segment 3 options
    if (content.includes('type of business')) {
      return ["Grocery", "Medicine", "Restaurant", "Salon", "Mobile Shop", "Other"];
    }
    if (content.includes('wholesaler or retailer')) {
      return ["Wholesaler", "Retailer"];
    }
    if (content.includes('current inventory value')) {
      return ["Above 10 lakh", "Around 6 lakh", "Around 4 lakh", "Less than 4 lakh"];
    }

    // Segment 4 options
    if (content.includes('average daily sales')) {
      return ["Above 35,000", "Around 20,000", "Around 7,000", "Less than 7,000"];
    }
    if (content.includes('sell last month')) {
      return ["Above 10 lakh", "Around 6 lakh", "Around 3 lakh", "Less than 3 lakh"];
    }
    if (content.includes('other income last month')) {
      return ["Above 100,000", "Around 50,000", "Around 30,000", "No other income"];
    }
    if (content.includes('percentage of your revenue')) {
      return ["<30%", "30–40%", "40–50%", ">50%"];
    }

    // Segment 5 options
    if (content.includes('monthly income goes to personal expenses')) {
      return ["<30%", "30–40%", "40–50%", ">50%"];
    }
    if (content.includes('same line of business')) {
      return ["Same", "Different"];
    }
    if (content.includes('permanent or temporary house')) {
      return ["Permanent 10+ yrs", "Permanent 5+ yrs", "Temporary"];
    }
    if (content.includes('guarantor do you have')) {
      return ["Strong", "Medium", "Weak"];
    }
    if (content.includes('running this business')) {
      return ["10+ years", "5+ years", "<5 years"];
    }
    if (content.includes('trade license')) {
      return ["4+ years", "2+ years", "Less than 2 years"];
    }
    if (content.includes('rent deed period')) {
      return ["Yes", "No"];
    }
    if (content.includes('rent advance')) {
      return ["Yes", "No"];
    }

    // Segment 7 options
    if (content.includes('credit history')) {
      return ["Strong", "Average", "Weak"];
    }
    if (content.includes('trustworthiness')) {
      return ["Strong", "Medium", "Weak"];
    }
    if (content.includes('secure is your collateral')) {
      return ["High", "Medium", "Low"];
    }
    if (content.includes('business type risk level')) {
      return ["Low", "Medium", "High"];
    }

    return null;
  };

  const creditScoringOptions = getCreditScoringOptions(message.content);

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

    // Handle credit scoring questions with specific options
    if (creditScoringOptions) {
      return (
        <div className="space-y-2 mt-3">
          {creditScoringOptions.map((option, index) => {
            const optionText = typeof option === 'string' ? option : option.label;
            const optionValue = typeof option === 'string' ? option : option;
            return (
              <button
                key={index}
                onClick={() => handleAnswerSubmit(optionValue)}
                className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border border-gray-300 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-blue-600 rounded-full opacity-0 group-hover:opacity-50" />
                  </div>
                  <span className="text-sm">{optionText}</span>
                </div>
              </button>
            );
          })}
        </div>
      );
    }

    // Handle numeric input questions
    if (message.content.includes('gross profit') || message.content.includes('total revenue') ||
        message.content.includes('monthly in installments') || message.content.includes('outstanding debt') ||
        message.content.includes('business assets') || message.content.includes('interest payment') ||
        message.content.includes('cash or daily sales')) {
      return (
        <div className="mt-3">
          <input
            type="number"
            value={numericValue}
            onChange={(e) => setNumericValue(e.target.value)}
            placeholder="Enter amount in BDT"
            className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={() => {
              if (numericValue.trim()) {
                handleAnswerSubmit(parseFloat(numericValue));
              }
            }}
            className="mt-2 w-full p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Submit
          </button>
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