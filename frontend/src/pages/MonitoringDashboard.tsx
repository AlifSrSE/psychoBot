import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Activity, DollarSign, Calendar, Users } from 'lucide-react';

interface MonitoringData {
  applicationId: string;
  paymentStreak: number;
  cashFlowTrend: 'improving' | 'stable' | 'declining';
  riskLevel: 'low' | 'medium' | 'high';
  lastPaymentDate?: string;
  alerts: Array<{
    id: string;
    type: 'expense_spike' | 'payment_delay' | 'behavioral_change';
    severity: 'low' | 'medium' | 'high';
    message: string;
    date: string;
  }>;
  metrics: {
    totalLoans: number;
    activeLoans: number;
    defaultRate: number;
    averageScore: number;
  };
}

const MonitoringDashboard: React.FC = () => {
  const [monitoringData, setMonitoringData] = useState<MonitoringData>({
    applicationId: 'app_12345',
    paymentStreak: 6,
    cashFlowTrend: 'improving',
    riskLevel: 'low',
    lastPaymentDate: '2024-01-15',
    alerts: [
      {
        id: '1',
        type: 'expense_spike',
        severity: 'medium',
        message: 'Unusual expense increase detected in December',
        date: '2024-01-10'
      },
      {
        id: '2',
        type: 'payment_delay',
        severity: 'low',
        message: 'Payment delayed by 2 days last month',
        date: '2024-01-08'
      }
    ],
    metrics: {
      totalLoans: 1250,
      activeLoans: 980,
      defaultRate: 3.2,
      averageScore: 72.5
    }
  });

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving': return <TrendingUp className="h-4 w-4 text-green-600" />;
      case 'declining': return <TrendingDown className="h-4 w-4 text-red-600" />;
      default: return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      case 'low': return 'border-blue-200 bg-blue-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Monitoring Dashboard</h1>
          <p className="mt-2 text-gray-600">Real-time monitoring of credit applications and borrower behavior</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <DollarSign className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Loans</p>
                <p className="text-2xl font-bold text-gray-900">{monitoringData.metrics.totalLoans.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Activity className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Loans</p>
                <p className="text-2xl font-bold text-gray-900">{monitoringData.metrics.activeLoans.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <TrendingUp className="h-8 w-8 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Default Rate</p>
                <p className="text-2xl font-bold text-gray-900">{monitoringData.metrics.defaultRate}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircle className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Credit Score</p>
                <p className="text-2xl font-bold text-gray-900">{monitoringData.metrics.averageScore}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Borrower Status */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Borrower Status</h3>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Application ID</span>
                <span className="text-sm text-gray-900">{monitoringData.applicationId}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Payment Streak</span>
                <span className="text-sm text-gray-900">{monitoringData.paymentStreak} months</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Cash Flow Trend</span>
                <div className="flex items-center">
                  {getTrendIcon(monitoringData.cashFlowTrend)}
                  <span className="ml-1 text-sm text-gray-900 capitalize">{monitoringData.cashFlowTrend}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Risk Level</span>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getRiskColor(monitoringData.riskLevel)}`}>
                  {monitoringData.riskLevel.toUpperCase()}
                </span>
              </div>

              {monitoringData.lastPaymentDate && (
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Last Payment</span>
                  <span className="text-sm text-gray-900">{new Date(monitoringData.lastPaymentDate).toLocaleDateString()}</span>
                </div>
              )}
            </div>
          </div>

          {/* Alerts */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Recent Alerts
              </h3>
            </div>
            <div className="p-6">
              {monitoringData.alerts.length > 0 ? (
                <div className="space-y-3">
                  {monitoringData.alerts.map((alert) => (
                    <div key={alert.id} className={`p-3 border rounded-lg ${getSeverityColor(alert.severity)}`}>
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          <AlertTriangle className={`h-4 w-4 ${
                            alert.severity === 'high' ? 'text-red-600' :
                            alert.severity === 'medium' ? 'text-yellow-600' : 'text-blue-600'
                          }`} />
                        </div>
                        <div className="ml-3 flex-1">
                          <p className="text-sm font-medium text-gray-900">{alert.message}</p>
                          <p className="text-xs text-gray-500">{new Date(alert.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <p className="text-gray-500">No alerts at this time</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
            </div>
            <div className="p-6 space-y-3">
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                Update Payment Status
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                Review Application
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                Generate Report
              </button>
              <button className="w-full px-4 py-2 border border-red-300 text-red-700 rounded-md hover:bg-red-50 transition-colors">
                Flag for Review
              </button>
            </div>
          </div>
        </div>

        {/* Performance Charts Placeholder */}
        <div className="mt-8 bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Performance Trends</h3>
          </div>
          <div className="p-6">
            <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Performance charts will be displayed here</p>
                <p className="text-sm text-gray-400 mt-2">Integration with charting library needed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonitoringDashboard;