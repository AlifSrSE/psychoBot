import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import AssessmentSelector from '../components/Assessment/AssessmentSelector';
import ChatInterface from '../components/Chat/ChatInterface';

const HomePage: React.FC = () => {
  const { currentAssessment } = useSelector((state: RootState) => state.assessment);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {currentAssessment ? (
        <div className="h-screen">
          <ChatInterface />
        </div>
      ) : (
        <div className="pt-8">
          <AssessmentSelector />
        </div>
      )}
    </div>
  );
};

export default HomePage;