import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { setSelectedTab } from '../../store/Slices/adminSlice';
import Sidebar from './Sidebar';
import DashboardOverview from './DashboardOverview';
import AssessmentManagement from './AssessmentManagement';
import SessionManagement from './SessionManagement';
import UserManagement from './UserManagement';
import RedFlagManagement from './RedFlagManagement';

const AdminDashboard: React.FC = () => {
  const { selectedTab } = useSelector((state: RootState) => state.admin);
  const dispatch = useDispatch();

  const renderContent = () => {
    switch (selectedTab) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'assessments':
        return <AssessmentManagement />;
      case 'sessions':
        return <SessionManagement />;
      case 'users':
        return <UserManagement />;
      case 'red-flags':
        return <RedFlagManagement />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;