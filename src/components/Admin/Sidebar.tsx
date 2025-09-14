import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { setSelectedTab } from '../../store/Slices/adminSlice';
import { 
  BarChart3, 
  FileText, 
  Users, 
  AlertTriangle, 
  Activity,
  Brain 
} from 'lucide-react';
import { clsx } from 'clsx';

const Sidebar: React.FC = () => {
  const { selectedTab } = useSelector((state: RootState) => state.admin);
  const dispatch = useDispatch();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'assessments', label: 'Assessments', icon: FileText },
    { id: 'sessions', label: 'Sessions', icon: Activity },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'red-flags', label: 'Red Flags', icon: AlertTriangle },
  ] as const;

  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Brain className="h-8 w-8 text-blue-600" />
          <div>
            <h2 className="text-lg font-bold text-gray-900">Admin Panel</h2>
            <p className="text-sm text-gray-600">Psychometric System</p>
          </div>
        </div>
      </div>

      <nav className="mt-6">
        <div className="px-3 space-y-1">
          {menuItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => dispatch(setSelectedTab(id))}
              className={clsx(
                'w-full flex items-center space-x-3 px-3 py-3 text-left rounded-lg transition-colors text-sm font-medium',
                selectedTab === id
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <Icon className={clsx(
                'h-5 w-5',
                selectedTab === id ? 'text-blue-600' : 'text-gray-400'
              )} />
              <span>{label}</span>
              {id === 'red-flags' && (
                <span className="ml-auto bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">
                  3
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;