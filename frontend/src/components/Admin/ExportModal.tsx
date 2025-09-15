import React, { useState } from 'react';
import { Download, FileText, Calendar, Filter } from 'lucide-react';
import Modal from '../common/Modal';
import { exportToCSV } from '../../utils/analytics';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const [exportType, setExportType] = useState<'sessions' | 'users' | 'redflags' | 'analytics'>('sessions');
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  });
  const [includePersonalData, setIncludePersonalData] = useState(false);

  const handleExport = () => {
    // Mock data for demonstration
    const mockData = {
      sessions: [
        { id: 'session-1', userId: 'user-1', assessmentType: 'Personality', score: 82, completedAt: '2024-01-20T10:15:00Z' },
        { id: 'session-2', userId: 'user-2', assessmentType: 'Cognitive', score: 76, completedAt: '2024-01-20T14:45:00Z' },
      ],
      users: [
        { id: 'user-1', email: includePersonalData ? 'john@example.com' : '[REDACTED]', role: 'user', createdAt: '2024-01-15T10:00:00Z' },
        { id: 'user-2', email: includePersonalData ? 'jane@example.com' : '[REDACTED]', role: 'user', createdAt: '2024-01-10T09:00:00Z' },
      ],
      redflags: [
        { id: 'flag-1', type: 'high-risk', category: 'suicidal ideation', severity: 5, timestamp: '2024-01-20T15:30:00Z' },
        { id: 'flag-2', type: 'moderate-risk', category: 'substance abuse', severity: 3, timestamp: '2024-01-20T14:15:00Z' },
      ],
      analytics: [
        { date: '2024-01-20', totalAssessments: 45, completionRate: 89, avgScore: 74 },
        { date: '2024-01-19', totalAssessments: 52, completionRate: 87, avgScore: 72 },
      ],
    };

    const filename = `psychometric_${exportType}_${dateRange.start}_to_${dateRange.end}`;
    exportToCSV(mockData[exportType], filename);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Export Data" size="md">
      <div className="p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Export Type</label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: 'sessions', label: 'Assessment Sessions', icon: FileText },
              { value: 'users', label: 'User Data', icon: Calendar },
              { value: 'redflags', label: 'Red Flags', icon: Filter },
              { value: 'analytics', label: 'Analytics Summary', icon: Download },
            ].map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => setExportType(value as any)}
                className={`p-3 border rounded-lg text-left transition-colors ${
                  exportType === value
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Icon className="h-5 w-5 mb-2" />
                <div className="font-medium">{label}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Date Range</label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Start Date</label>
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">End Date</label>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {exportType === 'users' && (
          <div>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={includePersonalData}
                onChange={(e) => setIncludePersonalData(e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">Include personal data (emails, names)</span>
            </label>
            <p className="text-xs text-gray-500 mt-1">
              Only enable if you have proper authorization and data protection measures in place.
            </p>
          </div>
        )}

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start space-x-2">
            <Filter className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-yellow-800">Data Privacy Notice</h4>
              <p className="text-sm text-yellow-700 mt-1">
                Exported data may contain sensitive information. Ensure compliance with data protection 
                regulations and handle exported files securely.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 border-t border-gray-200 bg-gray-50">
        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Export {exportType.charAt(0).toUpperCase() + exportType.slice(1)}</span>
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ExportModal;