import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { setSelectedTab } from '../../store/slices/adminSlice';
import Sidebar from './Sidebar';
import DashboardOverview from './DashboardOverview';
import AssessmentManagement from './AssessmentManagement';
import SessionManagement from './SessionManagement';
import UserManagement from './UserManagement';
import RedFlagManagement from './RedFlagManagement';
import AnalyticsDashboard from '../Analytics/AnalyticsDashboard';
import ExportModal from './ExportModal';
import SettingsPage from '../../pages/SettingsPage';
import ExportDataPage from './ExportDataPage';

const AdminDashboard: React.FC = () => {
  const { selectedTab } = useSelector((state: RootState) => state.admin);
  const dispatch = useDispatch();
  const [showExportModal, setShowExportModal] = useState(false);

  const renderContent = () => {
    switch (selectedTab) {
      case 'dashboard':
        return <AnalyticsDashboard />;
      case 'assessments':
        return <AssessmentManagement />;
      case 'sessions':
        return <SessionManagement />;
      case 'users':
        return <UserManagement />;
      case 'red-flags':
        return <RedFlagManagement />;
      case 'settings':
        return <SettingsPage />;
      case 'export':
        return <ExportDataPage />;
      default:
        return <AnalyticsDashboard />;
    }
  };

  return (
    <>
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 overflow-auto">
          <div className="p-8">
            {renderContent()}
          </div>
        </div>
      </div>
      
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
      />
    </>
  );
};

export default AdminDashboard;