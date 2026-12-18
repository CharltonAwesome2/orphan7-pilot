import React, { useState } from 'react';
import Header from '@components/layout/Header';
import NavTabs from '@components/layout/NavTabs';
import Footer from '@components/layout/Footer';
import DashboardPage from '@pages/DashboardPage';
import ChildrenPage from '@pages/ChildrenPage';
import MetricsPage from '@pages/MetricsPage';
import CapturePage from '@pages/CapturePage';
import PaymentsPage from '@pages/PaymentsPage';
import Phase1ReviewPage from '@pages/Phase1ReviewPage';

const TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'children', label: 'Children' },
  { id: 'metrics', label: 'M&E Metrics' },
  { id: 'capture', label: 'Field Capture' },
  { id: 'payments', label: 'Payments' },
  { id: 'phase1', label: 'Phase 1 Review' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userRole, setUserRole] = useState('Programme Manager');

  return (
    <div className="app-shell">
      <Header userRole={userRole} onRoleChange={setUserRole} />
      <NavTabs tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="app-main">
        {activeTab === 'dashboard' && <DashboardPage userRole={userRole} />}
        {activeTab === 'children' && <ChildrenPage />}
        {activeTab === 'metrics' && <MetricsPage />}
        {activeTab === 'capture' && <CapturePage />}
        {activeTab === 'payments' && <PaymentsPage />}
        {activeTab === 'phase1' && <Phase1ReviewPage />}
      </main>
      <Footer />
    </div>
  );
}