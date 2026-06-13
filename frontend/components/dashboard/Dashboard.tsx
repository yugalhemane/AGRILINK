'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import FarmerDashboard from './FarmerDashboard';
import DealerDashboard from './DealerDashboard';
import AdminDashboard from './AdminDashboard';
import Sidebar from './Sidebar';
import Header from './Header';

const Dashboard = () => {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPage]);

  if (!user) return null;

  const renderDashboard = () => {
    switch (user.role) {
      case 'farmer':
        return <FarmerDashboard currentPage={currentPage} onPageChange={setCurrentPage} />;
      case 'dealer':
        return <DealerDashboard currentPage={currentPage} onPageChange={setCurrentPage} />;
      case 'admin':
        return <AdminDashboard currentPage={currentPage} onPageChange={setCurrentPage} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden text-on-surface">
      <Sidebar 
        currentPage={currentPage} 
        onPageChange={(page) => {
          setCurrentPage(page);
          setIsSidebarOpen(false);
        }} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuToggle={() => setIsSidebarOpen(true)} />
        <main ref={mainRef} className="flex-1 overflow-y-auto p-3 sm:p-6 scroll-smooth bg-surface-container-lowest/30">
          {renderDashboard()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;