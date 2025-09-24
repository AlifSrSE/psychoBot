import React from 'react';
import { Brain, TrendingUp, AlertTriangle, CheckCircle, BarChart3, DollarSign, Shield, Users, Target } from 'lucide-react';
import { AssessmentSession, RedFlag, CreditScoringResult } from '../../types';
import { format } from 'date-fns';

interface AssessmentResultsProps {
  session: AssessmentSession;
  onClose: () => void;
}

const CreditScoringResults: React.FC<{ session: AssessmentSession }> = ({ session }) => {
  const creditResult = session.creditScoringResult as CreditScoringResult;

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'R': return 'bg-red-100 text-red-800 border-red-200';
      case 'A': return 'bg-green-100 text-green-800 border-green-200';
      case 'B': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'C': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'D': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'high': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Credit Score */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
              <DollarSign className="h-5 w-5 mr-2 text-green-600" />
              Credit Score
            </h3>
            <p className="text-gray-600">Overall creditworthiness assessment</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-green-600">
              {creditResult?.creditScore || 0}
            </div>
            <div className="text-sm text-gray-500">Out of 100</div>
          </div>
        </div>
      </div>

      {/* Credit Ratio */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
              Credit Ratio
            </h3>
            <p className="text-gray-600">Debt-to-income ratio analysis</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-blue-600">
              {creditResult?.creditRatio || 0}%
            </div>
            <div className="text-sm text-gray-500">Debt-to-Income</div>
          </div>
        </div>
      </div>

      {/* 5C Borrower Attributes */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Users className="h-5 w-5 mr-2 text-purple-600" />
          5C Borrower Attributes
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-gray-900">{creditResult?.fiveCBorrowerAttributes?.character || 0}</div>
            <div className="text-sm text-gray-600">Character</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-gray-900">{creditResult?.fiveCBorrowerAttributes?.capacity || 0}</div>
            <div className="text-sm text-gray-600">Capacity</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-gray-900">{creditResult?.fiveCBorrowerAttributes?.capital || 0}</div>
            <div className="text-sm text-gray-600">Capital</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-gray-900">{creditResult?.fiveCBorrowerAttributes?.collateral || 0}</div>
            <div className="text-sm text-gray-600">Collateral</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-gray-900">{creditResult?.fiveCBorrowerAttributes?.condition || 0}</div>
            <div className="text-sm text-gray-600">Condition</div>
          </div>
        </div>
      </div>

      {/* Psychometric Score */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
              <Brain className="h-5 w-5 mr-2 text-purple-600" />
              Psychometric Score
            </h3>
            <p className="text-gray-600">Behavioral and psychological assessment</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-purple-600">
              {creditResult?.psychometricScore || 0}
            </div>
            <div className="text-sm text-gray-500">Out of 100</div>
          </div>
        </div>
      </div>

      {/* Overall Grade */}
      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
              <Target className="h-5 w-5 mr-2 text-orange-600" />
              Final Grade
            </h3>
            <p className="text-gray-600">Overall risk assessment grade</p>
          </div>
          <div className="text-right">
            <div className={`inline-block px-4 py-2 rounded-full border text-lg font-bold ${getGradeColor(creditResult?.grade || 'D')}`}>
              {creditResult?.grade || 'D'}
            </div>
            <div className="text-sm text-gray-500 mt-1">
              Risk Level: <span className={getRiskColor(creditResult?.overallRiskLevel || 'medium')}>{creditResult?.overallRiskLevel || 'medium'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AssessmentResults: React.FC<AssessmentResultsProps> = ({ session, onClose }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'High';
    if (score >= 60) return 'Moderate';
    return 'Low';
  };

  const getSeverityColor = (severity: number) => {
    if (severity >= 4) return 'bg-red-100 text-red-800 border-red-200';
    if (severity >= 3) return 'bg-orange-100 text-orange-800 border-orange-200';
    return 'bg-yellow-100 text-yellow-800 border-yellow-200';
  };

  // Check if this is a credit scoring assessment
  const isCreditScoring = session.creditScoringResult !== undefined;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Brain className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Assessment Results</h2>
                <p className="text-gray-600">Completed on {format(new Date(session.completedAt!), 'MMMM d, yyyy')}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {isCreditScoring ? (
            <CreditScoringResults session={session} />
          ) : (
            <>
              {/* Overall Score */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Overall Score</h3>
                    <p className="text-gray-600">Based on your responses across all categories</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-4xl font-bold ${getScoreColor(session.score || 0)}`}>
                      {session.score || 0}
                    </div>
                    <div className="text-sm text-gray-500">
                      {getScoreLabel(session.score || 0)} Range
                    </div>
                  </div>
                </div>
              </div>

              {/* Interpretation */}
              {session.interpretation && (
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                    Interpretation
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{session.interpretation}</p>
                </div>
              )}
            </>
          )}

          {/* Red Flags */}
          {session.redFlags && session.redFlags.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-red-600" />
                Areas of Concern
              </h3>
              <div className="space-y-3">
                {session.redFlags.map((flag) => (
                  <div key={flag.id} className={`p-4 rounded-lg border ${getSeverityColor(flag.severity)}`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium capitalize">{flag.category}</h4>
                        <p className="text-sm mt-1">{flag.message}</p>
                        {flag.response && (
                          <div className="mt-2 p-2 bg-white bg-opacity-50 rounded text-xs italic">
                            "{flag.response}"
                          </div>
                        )}
                      </div>
                      <span className="text-xs font-medium px-2 py-1 rounded-full bg-white bg-opacity-50">
                        Severity {flag.severity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> These flags are automatically generated based on your responses. 
                  If you're experiencing distress, please consider speaking with a mental health professional.
                </p>
              </div>
            </div>
          )}

          {/* Response Summary */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
              Response Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{session.responses?.length || 0}</div>
                <div className="text-sm text-gray-600">Questions Answered</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">
                  {session.completedAt && session.startedAt 
                    ? Math.round((new Date(session.completedAt).getTime() - new Date(session.startedAt).getTime()) / 60000)
                    : 0}
                </div>
                <div className="text-sm text-gray-600">Minutes Taken</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{session.redFlags?.length || 0}</div>
                <div className="text-sm text-gray-600">Flags Detected</div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
              Next Steps
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Review your results and reflect on the insights provided
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Consider taking additional assessments to gain more comprehensive insights
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                If you have concerns, consider speaking with a qualified mental health professional
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Track your progress by retaking assessments periodically
              </li>
            </ul>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              Session ID: {session.id.slice(0, 8)}...
            </p>
            <div className="flex space-x-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                Download Report
              </button>
              <button 
                onClick={onClose}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentResults;