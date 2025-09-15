import React from 'react';
import { Clock, Brain, AlertTriangle } from 'lucide-react';
import { AssessmentSession, Assessment } from '../../types';

interface AssessmentProgressProps {
  session: AssessmentSession;
  assessment: Assessment;
}

const AssessmentProgress: React.FC<AssessmentProgressProps> = ({ session, assessment }) => {
  const progressPercentage = (session.currentQuestionIndex / assessment.questions.length) * 100;
  const estimatedTimeRemaining = Math.max(0, 
    assessment.estimatedDuration - 
    Math.floor((Date.now() - new Date(session.startedAt).getTime()) / 60000)
  );

  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-2 rounded-full">
              <Brain className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{assessment.title}</h3>
              <p className="text-sm text-gray-600">
                Question {session.currentQuestionIndex + 1} of {assessment.questions.length}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>~{estimatedTimeRemaining} min remaining</span>
            </div>
            {session.redFlags && session.redFlags.length > 0 && (
              <div className="flex items-center space-x-1 text-red-600">
                <AlertTriangle className="h-4 w-4" />
                <span>{session.redFlags.length} flag{session.redFlags.length > 1 ? 's' : ''}</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Started {new Date(session.startedAt).toLocaleTimeString()}</span>
          <span>{Math.round(progressPercentage)}% complete</span>
        </div>
      </div>
    </div>
  );
};

export default AssessmentProgress;