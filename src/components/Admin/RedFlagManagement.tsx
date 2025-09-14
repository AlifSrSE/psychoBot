import React from 'react';
import { AlertTriangle, Eye, Filter, Download, Clock } from 'lucide-react';
import { RedFlag } from '../../types';
import { format } from 'date-fns';

const RedFlagManagement: React.FC = () => {
  const redFlags: RedFlag[] = [
    {
      id: 'flag-1',
      type: 'high-risk',
      category: 'suicidal ideation',
      message: 'User indicated thoughts of self-harm in response to question about coping mechanisms',
      severity: 5,
      triggered: true,
      timestamp: '2024-01-20T15:30:00Z',
      questionId: 'q-15',
      response: 'Sometimes I think about ending it all when things get too difficult',
    },
    {
      id: 'flag-2',
      type: 'moderate-risk',
      category: 'substance abuse',
      message: 'Potential substance abuse patterns detected based on behavioral responses',
      severity: 3,
      triggered: true,
      timestamp: '2024-01-20T14:15:00Z',
      questionId: 'q-23',
      response: 'I drink alcohol daily to help me relax and forget my problems',
    },
    {
      id: 'flag-3',
      type: 'attention-needed',
      category: 'social isolation',
      message: 'Indicators of severe social withdrawal and isolation',
      severity: 2,
      triggered: true,
      timestamp: '2024-01-20T12:45:00Z',
      questionId: 'q-8',
    },
    {
      id: 'flag-4',
      type: 'high-risk',
      category: 'aggression',
      message: 'Concerning responses indicating potential for aggressive behavior',
      severity: 4,
      triggered: true,
      timestamp: '2024-01-19T16:20:00Z',
      questionId: 'q-31',
    },
  ];

  const getSeverityColor = (severity: number) => {
    if (severity >= 4) return 'text-red-600 bg-red-50 border-red-200';
    if (severity >= 3) return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  };

  const getSeverityLabel = (severity: number) => {
    if (severity >= 4) return 'Critical';
    if (severity >= 3) return 'High';
    if (severity >= 2) return 'Moderate';
    return 'Low';
  };

  const getTypeColor = (type: string) => {
    const colors = {
      'high-risk': 'bg-red-100 text-red-800',
      'moderate-risk': 'bg-orange-100 text-orange-800',
      'attention-needed': 'bg-yellow-100 text-yellow-800',
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Red Flag Management</h1>
          <p className="text-gray-600">Monitor and respond to critical assessment alerts</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-red-100 p-3 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Critical Alerts</p>
              <p className="text-2xl font-bold text-gray-900">2</p>
              <p className="text-sm text-red-600">Requires immediate attention</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-100 p-3 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">High Priority</p>
              <p className="text-2xl font-bold text-gray-900">1</p>
              <p className="text-sm text-orange-600">Follow up within 24h</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-yellow-100 p-3 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Monitor</p>
              <p className="text-2xl font-bold text-gray-900">1</p>
              <p className="text-sm text-yellow-600">Review when convenient</p>
            </div>
          </div>
        </div>
      </div>

      {/* Red Flags List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Active Red Flags</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {redFlags.map((flag) => (
            <div key={flag.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(flag.type)}`}>
                      {flag.type}
                    </span>
                    <div className={`px-2 py-1 text-xs font-medium rounded border ${getSeverityColor(flag.severity)}`}>
                      {getSeverityLabel(flag.severity)} Priority
                    </div>
                    <span className="text-xs text-gray-500 capitalize">{flag.category}</span>
                  </div>
                  
                  <h4 className="text-lg font-medium text-gray-900 mb-2">{flag.message}</h4>
                  
                  {flag.response && (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                      <p className="text-sm text-gray-700 italic">"{flag.response}"</p>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{format(new Date(flag.timestamp), 'MMM d, yyyy HH:mm')}</span>
                    </div>
                    {flag.questionId && (
                      <span>Question ID: {flag.questionId}</span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Eye className="h-4 w-4" />
                  </button>
                  <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Take Action
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Protocol Guidelines */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
          <div>
            <h4 className="font-semibold text-red-900 mb-2">Emergency Response Protocol</h4>
            <div className="text-red-700 space-y-1 text-sm">
              <p><strong>Critical/High Risk:</strong> Contact emergency services and assigned psychologist immediately</p>
              <p><strong>Moderate Risk:</strong> Schedule follow-up within 24-48 hours</p>
              <p><strong>Low Risk:</strong> Document findings and monitor in future assessments</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RedFlagManagement;