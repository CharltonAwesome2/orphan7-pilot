import React from 'react';
import Badge from '@components/ui/Badge';
import StatCard from '@components/dashboard/StatCard';
import ProgressMatrix from '@components/dashboard/ProgressMatrix';
import SpendByDimension from '@components/dashboard/SpendByDimension';
import { children, paymentRequests } from '@data/mockData';

export default function DashboardPage({ userRole }) {
  const avgCurrent = children.reduce((s, c) => s + c.currentScore, 0) / children.length;
  const avgBaseline = children.reduce((s, c) => s + c.baselineScore, 0) / children.length;
  const improvement = avgCurrent - avgBaseline;
  const totalSpend = paymentRequests
    .filter(p => p.status === 'Paid' || p.status === 'Approved')
    .reduce((s, p) => s + p.amountZar, 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Pilot Dashboard</h1>
          <p className="text-muted">
            Welcome, <strong>{userRole}</strong> · 58 children in Phase 2 pilot area
          </p>
        </div>
        <Badge variant="info">Phase 2 · Week 6 of 8</Badge>
      </div>

      <div className="stat-grid">
        <StatCard label="Active Children" value={children.filter(c => c.status === 'Active').length} />
        <StatCard label="Avg Baseline" value={`${avgBaseline.toFixed(1)}%`} />
        <StatCard
          label="Avg Current"
          value={`${avgCurrent.toFixed(1)}%`}
          sub={`▲ +${improvement.toFixed(1)}% improvement`}
          subColor="var(--success)"
        />
        <StatCard label="Spend YTD (ZAR)" value={`R${totalSpend.toLocaleString()}`} />
      </div>

      <ProgressMatrix />
      <SpendByDimension />
    </div>
  );
}