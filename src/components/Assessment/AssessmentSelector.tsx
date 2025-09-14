import React from 'react';
import { Brain, Clock, Users, Target, Heart } from 'lucide-react';
import { Assessment } from '../../types';
import { useDispatch } from 'react-redux';
import { setCurrentAssessment } from '../../store/Slices/assessmentSlice';

const AssessmentSelector: React.FC = () => {
  const dispatch = useDispatch();

  const assessments: Assessment[] = [
    {
      id: '1',
      title: 'Personality Assessment',
      description: 'Comprehensive personality evaluation using the Big Five model',
      category: 'personality',
      questions: [],
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedDuration: 15,
    },
    {
      id: '2',
      title: 'Cognitive Assessment',
      description: 'Evaluate cognitive abilities including memory, attention, and problem-solving',
      category: 'cognitive',
      questions: [],
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedDuration: 20,
    },
    {
      id: '3',
      title: 'Behavioral Assessment',
      description: 'Assess behavioral patterns and decision-making tendencies',
      category: 'behavioral',
      questions: [],
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedDuration: 12,
    },
    {
      id: '4',
      title: 'Emotional Intelligence',
      description: 'Measure emotional awareness and regulation capabilities',
      category: 'emotional',
      questions: [],
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      estimatedDuration: 18,
    },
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
    dispatch(setCurrentAssessment(assessment));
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
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer border border-gray-200 hover:border-blue-300 group"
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
                    Start Assessment →
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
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
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentSelector;