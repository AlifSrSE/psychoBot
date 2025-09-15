import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Area, AreaChart } from 'recharts';
import { TrendingUp, Users, AlertTriangle, CheckCircle, Brain, Target } from 'lucide-react';

const AnalyticsDashboard: React.FC = () => {
  const monthlyTrends = [
    { month: 'Jan', assessments: 245, completionRate: 87, avgScore: 72 },
    { month: 'Feb', assessments: 289, completionRate: 89, avgScore: 74 },
    { month: 'Mar', assessments: 321, completionRate: 85, avgScore: 71 },
    { month: 'Apr', assessments: 356, completionRate: 91, avgScore: 76 },
    { month: 'May', assessments: 398, completionRate: 88, avgScore: 73 },
    { month: 'Jun', assessments: 445, completionRate: 92, avgScore: 78 },
  ];

  const categoryDistribution = [
    { name: 'Personality', value: 35, color: '#3B82F6', count: 156 },
    { name: 'Cognitive', value: 28, color: '#10B981', count: 124 },
    { name: 'Behavioral', value: 22, color: '#8B5CF6', count: 98 },
    { name: 'Emotional', value: 15, color: '#EC4899', count: 67 },
  ];

  const riskLevels = [
    { level: 'Low Risk', count: 387, percentage: 86.7, color: '#10B981' },
    { level: 'Moderate Risk', count: 45, percentage: 10.1, color: '#F59E0B' },
    { level: 'High Risk', count: 14, percentage: 3.1, color: '#EF4444' },
    { level: 'Critical', count: 1, percentage: 0.2, color: '#DC2626' },
  ];

  const weeklyRedFlags = [
    { day: 'Mon', flags: 2, severity: 2.5 },
    { day: 'Tue', flags: 1, severity: 3.0 },
    { day: 'Wed', flags: 4, severity: 2.8 },
    { day: 'Thu', flags: 3, severity: 3.2 },
    { day: 'Fri', flags: 1, severity: 2.0 },
    { day: 'Sat', flags: 2, severity: 2.5 },
    { day: 'Sun', flags: 0, severity: 0 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
        <p className="text-gray-600">Comprehensive insights into assessment performance and user behavior</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Assessments</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">1,234</p>
              <p className="text-sm text-green-600 mt-1">+12% from last month</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Brain className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completion Rate</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">89.2%</p>
              <p className="text-sm text-green-600 mt-1">+3% from last month</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Score</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">74.8</p>
              <p className="text-sm text-green-600 mt-1">+2.1 from last month</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Red Flags</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">23</p>
              <p className="text-sm text-red-600 mt-1">-5 from last month</p>
            </div>
            <div className="bg-red-100 p-3 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Assessment Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="assessments" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Assessment Categories</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Completion Rate Trends */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Completion Rate & Average Score</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="completionRate" stroke="#10B981" strokeWidth={2} name="Completion Rate %" />
              <Line type="monotone" dataKey="avgScore" stroke="#8B5CF6" strokeWidth={2} name="Average Score" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Red Flag Analysis */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Red Flag Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyRedFlags}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="flags" fill="#EF4444" name="Red Flags" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Risk Level Breakdown */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Level Distribution</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {riskLevels.map((risk) => (
            <div key={risk.level} className="text-center p-4 rounded-lg border-2" style={{ borderColor: risk.color }}>
              <div className="text-2xl font-bold" style={{ color: risk.color }}>
                {risk.count}
              </div>
              <div className="text-sm font-medium text-gray-900">{risk.level}</div>
              <div className="text-xs text-gray-600">{risk.percentage}% of total</div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Performance */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Performance Metrics</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Total Assessments</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Avg. Completion Time</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Avg. Score</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Red Flags</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {categoryDistribution.map((category) => (
                <tr key={category.name} className="hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }}></div>
                      <span className="font-medium">{category.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">{category.count}</td>
                  <td className="py-3 px-4">{Math.floor(Math.random() * 10) + 15} min</td>
                  <td className="py-3 px-4">{Math.floor(Math.random() * 20) + 70}</td>
                  <td className="py-3 px-4">
                    <span className="text-red-600">{Math.floor(Math.random() * 5)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;