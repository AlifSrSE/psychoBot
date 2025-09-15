import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import Navbar from './components/Layout/Navbar';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/profile" element={<div className="p-8"><h1>Profile Page</h1></div>} />
            <Route path="/settings" element={<div className="p-8"><h1>Settings Page</h1></div>} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;