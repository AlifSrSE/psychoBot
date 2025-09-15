import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Eye, Clock, Users } from 'lucide-react';
import { Assessment } from '../../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import CreateAssessmentModal from './CreateAssessmentModal';

const AssessmentManagement: React.FC = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedAssessment, setSelectedAssessment] = useState<Assessment | null>(null);
  const [assessments, setAssessments] = useState<Assessment[]>([
    {
      id: '1',
      title: 'Big Five Personality Test',
      description: 'Comprehensive personality assessment based on the Five-Factor Model',
      category: 'personality',
      questions: [],
      isActive: true,
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-20T14:30:00Z',
      estimatedDuration: 15,
    },
    {
      id: '2',
      title: 'Cognitive Ability Assessment',
      description: 'Evaluate working memory, processing speed, and problem-solving skills',
      category: 'cognitive',
      questions: [],
      isActive: true,
      createdAt: '2024-01-10T09:00:00Z',
      updatedAt: '2024-01-18T11:15:00Z',
      estimatedDuration: 25,
    },
    {
      id: '3',
      title: 'Behavioral Risk Assessment',
      description: 'Identify potential risk factors in decision-making and behavior patterns',
      category: 'behavioral',
      questions: [],
      isActive: false,
      createdAt: '2024-01-05T16:00:00Z',
      updatedAt: '2024-01-15T13:45:00Z',
      estimatedDuration: 20,
    },
  ]);

  const weeklyData = [
    { day: 'Mon', assessments: 45, redFlags: 2 },
    { day: 'Tue', assessments: 52, redFlags: 1 },
    { day: 'Wed', assessments: 38, redFlags: 4 },
    { day: 'Thu', assessments: 67, redFlags: 3 },
    { day: 'Fri', assessments: 71, redFlags: 1 },
    { day: 'Sat', assessments: 33, redFlags: 2 },
    { day: 'Sun', assessments: 28, redFlags: 0 },
  ];

  const handleCreateAssessment = (assessment: Assessment) => {
    setAssessments([...assessments, assessment]);
  };

  const handleToggleActive = (id: string) => {
    setAssessments(assessments.map(assessment => 
      assessment.id === id 
        ? { ...assessment, isActive: !assessment.isActive, updatedAt: new Date().toISOString() }
        : assessment
    ));
  };

  const handleDeleteAssessment = (id: string) => {
    if (confirm('Are you sure you want to delete this assessment?')) {
      setAssessments(assessments.filter(assessment => assessment.id !== id));
    }
  };

  const getCategoryBadge = (category: string) => {
    const colors = {
      personality: 'bg-blue-100 text-blue-800',
      cognitive: 'bg-green-100 text-green-800',
      behavioral: 'bg-purple-100 text-purple-800',
      emotional: 'bg-pink-100 text-pink-800',
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Assessment Management</h1>
          <p className="text-gray-600">Create and manage psychological assessments</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Create Assessment</span>
        </button>
      </div>

      {/* Assessment List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">All Assessments</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {assessments.map((assessment) => (
            <div key={assessment.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-lg font-medium text-gray-900">{assessment.title}</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getCategoryBadge(assessment.category)}`}>
                      {assessment.category}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      assessment.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {assessment.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{assessment.description}</p>
                  <div className="flex items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{assessment.estimatedDuration} min</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>142 completions</span>
                    </div>
                    <span>Updated {new Date(assessment.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Eye className="h-4 w-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                    <Edit2 className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => handleToggleActive(assessment.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      assessment.isActive 
                        ? 'text-orange-600 hover:bg-orange-50' 
                        : 'text-green-600 hover:bg-green-50'
                    }`}
                    title={assessment.isActive ? 'Deactivate' : 'Activate'}
                  >
                    {assessment.isActive ? '⏸️' : '▶️'}
                  </button>
                  <button 
                    onClick={() => handleDeleteAssessment(assessment.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Assessment Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Completion Rates</h4>
          <div className="space-y-3">
            {['Personality', 'Cognitive', 'Behavioral', 'Emotional'].map((category, index) => {
              const rates = [89, 76, 82, 94];
              return (
                <div key={category} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{category}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${rates[index]}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-900">{rates[index]}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Average Scores</h4>
          <div className="space-y-3">
            {[
              { category: 'Openness', score: 7.2 },
              { category: 'Conscientiousness', score: 6.8 },
              { category: 'Extraversion', score: 5.9 },
              { category: 'Agreeableness', score: 7.5 },
              { category: 'Neuroticism', score: 4.3 },
            ].map((item) => (
              <div key={item.category} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{item.category}</span>
                <span className="text-sm font-medium text-gray-900">{item.score}/10</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Red Flag Alerts</h4>
          <div className="space-y-3">
            {[
              { level: 'High Risk', count: 3, color: 'text-red-600' },
              { level: 'Moderate Risk', count: 8, color: 'text-orange-600' },
              { level: 'Attention Needed', count: 12, color: 'text-yellow-600' },
            ].map((alert) => (
              <div key={alert.level} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{alert.level}</span>
                <span className={`text-sm font-medium ${alert.color}`}>{alert.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Assessment Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="assessments" stroke="#3B82F6" strokeWidth={2} />
            <Line type="monotone" dataKey="redFlags" stroke="#EF4444" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <CreateAssessmentModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSave={handleCreateAssessment}
      />
    </div>
  );
};

export default AssessmentManagement;