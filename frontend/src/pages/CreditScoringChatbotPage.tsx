import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import CreditScoringChatbot from '../components/Chat/CreditScoringChatbot';

const CreditScoringChatbotPage: React.FC = () => {
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleComplete = (assessmentResults: any) => {
    setResults(assessmentResults);
    setShowResults(true);
  };

  const handleBack = () => {
    setShowResults(false);
    setResults(null);
  };

  if (showResults && results) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <button
              onClick={handleBack}
              className="flex items-center text-blue-600 hover:text-blue-800 mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Assessment
            </button>
            <h1 className="text-3xl font-bold text-gray-900">Credit Score Results</h1>
            <p className="text-gray-600 mt-2">Your credit scoring assessment has been completed</p>
          </div>

          {/* Results Card */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="text-6xl font-bold text-blue-600 mb-4">
                {results.totalScore}
              </div>
              <div className="text-2xl font-semibold text-gray-900 mb-2">
                Grade: {results.grade}
              </div>
              <div className="text-gray-600">
                {results.grade === 'A' && 'Excellent creditworthiness'}
                {results.grade === 'B' && 'Good creditworthiness'}
                {results.grade === 'C' && 'Fair creditworthiness'}
                {results.grade === 'R' && 'Requires review'}
              </div>
            </div>

            {/* Component Breakdown */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {results.componentBreakdown.dataPoints}
                </div>
                <div className="text-sm text-gray-600">Data Points</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {results.componentBreakdown.creditRatios}
                </div>
                <div className="text-sm text-gray-600">Credit Ratios</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {results.componentBreakdown.borrowerAttributes}
                </div>
                <div className="text-sm text-gray-600">5C Attributes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {results.componentBreakdown.psychometric}
                </div>
                <div className="text-sm text-gray-600">Psychometric</div>
              </div>
            </div>

            {/* Grade Description */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">What does this mean?</h3>
              <div className="text-gray-700">
                {results.grade === 'A' && (
                  <p>
                    Your credit score indicates excellent creditworthiness. You are eligible for
                    increased loan limits and reduced interest rates. Financial institutions are
                    likely to approve your applications with favorable terms.
                  </p>
                )}
                {results.grade === 'B' && (
                  <p>
                    Your credit score indicates good creditworthiness. You are eligible for
                    standard loan terms. Most financial institutions should approve your
                    applications under normal conditions.
                  </p>
                )}
                {results.grade === 'C' && (
                  <p>
                    Your credit score indicates fair creditworthiness. You may be eligible for
                    loans with reduced limits or higher interest rates. Some additional
                    documentation or collateral may be required.
                  </p>
                )}
                {results.grade === 'R' && (
                  <p>
                    Your credit score requires additional review. Our team will need to assess
                    your application manually. Please contact our support team for next steps.
                  </p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4 mt-8">
              <button
                onClick={handleBack}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Take Assessment Again
              </button>
              <button
                onClick={() => window.print()}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Print Results
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <CreditScoringChatbot
        borrowerId="demo-borrower-id" // This should come from auth/user context
        applicationId="demo-application-id" // This should come from application context
        onComplete={handleComplete}
      />
    </div>
  );
};

export default CreditScoringChatbotPage;