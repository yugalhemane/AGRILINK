'use client';

import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import FarmerDashboard from './FarmerDashboard';
import DealerDashboard from './DealerDashboard';
import AdminDashboard from './AdminDashboard';
import Sidebar from './Sidebar';
import Header from './Header';

const Dashboard = () => {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (!user) return null;

  const renderDashboard = () => {
    switch (user.role) {
      case 'farmer':
        return <FarmerDashboard currentPage={currentPage} />;
      case 'dealer':
        return <DealerDashboard currentPage={currentPage} />;
      case 'admin':
        return <AdminDashboard currentPage={currentPage} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {renderDashboard()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;