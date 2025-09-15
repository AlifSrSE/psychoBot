import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Users, FileText, AlertTriangle, TrendingUp } from 'lucide-react';

const DashboardOverview: React.FC = () => {
  const stats = [
    { label: 'Total Users', value: '1,234', change: '+12%', icon: Users, color: 'blue' },
    { label: 'Assessments Completed', value: '856', change: '+8%', icon: FileText, color: 'green' },
    { label: 'Red Flags Detected', value: '23', change: '-5%', icon: AlertTriangle, color: 'red' },
    { label: 'Avg. Completion Rate', value: '87%', change: '+3%', icon: TrendingUp, color: 'purple' },
  ];

  const weeklyData = [
    { day: 'Mon', assessments: 45, redFlags: 2 },
    { day: 'Tue', assessments: 52, redFlags: 1 },
    { day: 'Wed', assessments: 38, redFlags: 4 },
    { day: 'Thu', assessments: 67, redFlags: 3 },
    { day: 'Fri', assessments: 71, redFlags: 1 },
    { day: 'Sat', assessments: 33, redFlags: 2 },
    { day: 'Sun', assessments: 28, redFlags: 0 },
  ];

  const categoryData = [
    { name: 'Personality', value: 35, color: '#3B82F6' },
    { name: 'Cognitive', value: 28, color: '#10B981' },
    { name: 'Behavioral', value: 22, color: '#8B5CF6' },
    { name: 'Emotional', value: 15, color: '#EC4899' },
  ];

  const getStatColor = (color: string) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-600',
      green: 'bg-green-50 text-green-600',
      red: 'bg-red-50 text-red-600',
      purple: 'bg-purple-50 text-purple-600',
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Monitor your psychometric assessment platform</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change} from last month
                </p>
              </div>
              <div className={`p-3 rounded-lg ${getStatColor(stat.color)}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="assessments" fill="#3B82F6" name="Assessments" />
              <Bar dataKey="redFlags" fill="#EF4444" name="Red Flags" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Assessment Categories */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Assessment Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { user: 'John Doe', action: 'Completed Personality Assessment', time: '2 hours ago', status: 'completed' },
            { user: 'Jane Smith', action: 'Started Cognitive Assessment', time: '3 hours ago', status: 'in-progress' },
            { user: 'Mike Johnson', action: 'Red flag detected in Behavioral Assessment', time: '5 hours ago', status: 'alert' },
            { user: 'Sarah Wilson', action: 'Completed Emotional Intelligence Assessment', time: '1 day ago', status: 'completed' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50">
              <div className={`w-2 h-2 rounded-full ${
                activity.status === 'completed' ? 'bg-green-500' :
                activity.status === 'in-progress' ? 'bg-blue-500' :
                'bg-red-500'
              }`} />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                <p className="text-sm text-gray-600">{activity.action}</p>
              </div>
              <span className="text-xs text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;