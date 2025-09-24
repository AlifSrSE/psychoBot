import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import Navbar from './components/Layout/Navbar';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import CreditApplicationPage from './pages/CreditApplicationPage';
import MonitoringDashboard from './pages/MonitoringDashboard';
import CreditScoringChatbotPage from './pages/CreditScoringChatbotPage';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/apply" element={<CreditApplicationPage />} />
            <Route path="/monitoring" element={<MonitoringDashboard />} />
            <Route path="/credit-assessment" element={<CreditScoringChatbotPage />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;