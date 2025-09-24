import React from 'react';
import { Brain, Clock, Users, Target, Heart } from 'lucide-react';
import { Assessment } from '../../types';
import { useDispatch } from 'react-redux';
import { setCurrentAssessment, setCurrentSession } from '../../store/slices/assessmentSlice';
import { clearMessages, setCurrentSession as setChatSession } from '../../store/slices/chatSlice';
import { createMockAssessment } from '../../utils/mockData';
import { v4 as uuidv4 } from 'uuid';
import { AssessmentSession } from '../../types';

const AssessmentSelector: React.FC = () => {
  const dispatch = useDispatch();

  const assessments: Assessment[] = [
    createMockAssessment('credit-scoring'),
    createMockAssessment('personality'),
    createMockAssessment('cognitive'),
    createMockAssessment('behavioral'),
    createMockAssessment('emotional'),
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'personality': return Brain;
      case 'cognitive': return Target;
      case 'behavioral': return Users;
      case 'emotional': return Heart;
      default: return Brain;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'personality': return 'bg-blue-100 text-blue-600';
      case 'cognitive': return 'bg-green-100 text-green-600';
      case 'behavioral': return 'bg-purple-100 text-purple-600';
      case 'emotional': return 'bg-pink-100 text-pink-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const handleSelectAssessment = (assessment: Assessment) => {
    // Create a new session
    const session: AssessmentSession = {
      id: uuidv4(),
      userId: 'current-user',
      assessmentId: assessment.id,
      status: 'in-progress',
      currentQuestionIndex: 0,
      responses: [],
      startedAt: new Date().toISOString(),
      redFlags: [],
    };

    // Clear previous chat and set new assessment/session
    dispatch(clearMessages());
    dispatch(setCurrentAssessment(assessment));
    dispatch(setCurrentSession(session));
    dispatch(setChatSession(session.id));
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Assessment</h1>
        <p className="text-lg text-gray-600">Select a psychological assessment to begin your journey of self-discovery</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {assessments.map((assessment) => {
          const Icon = getCategoryIcon(assessment.category);
          const colorClass = getCategoryColor(assessment.category);

          return (
            <div
              key={assessment.id}
              onClick={() => handleSelectAssessment(assessment)}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-200 hover:border-blue-300 group transform hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`p-3 rounded-lg ${colorClass}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {assessment.title}
                    </h3>
                    <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${colorClass} mt-1`}>
                      {assessment.category}
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">{assessment.description}</p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{assessment.estimatedDuration} minutes</span>
                  </div>
                  <div className="text-blue-600 font-medium group-hover:text-blue-700">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{assessment.questions.length} questions</span>
                    </div>
                    Start Assessment →
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6">
        <div className="flex items-start space-x-3">
          <div className="bg-blue-100 p-2 rounded-full">
            <Brain className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <h4 className="font-semibold text-blue-900 mb-2">How it works</h4>
            <ul className="text-blue-700 space-y-1 text-sm">
              <li>• Choose an assessment that interests you</li>
              <li>• Answer questions honestly in a conversational format</li>
              <li>• Receive detailed insights about your psychological profile</li>
              <li>• Track your progress over time</li>
              <li>• Get personalized recommendations for growth</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500">
          All assessments are confidential and designed by licensed psychologists
        </p>
      </div>
    </div>
  );
};

export default AssessmentSelector;