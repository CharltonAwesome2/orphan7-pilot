import React from 'react';
import Card from '@components/ui/Card';

export default function StatCard({ label, value, sub, subColor }) {
  return (
    <Card>
      <p className="stat-label">{label}</p>
      <p className="stat-value" style={{ color: subColor || 'inherit' }}>{value}</p>
      {sub && <p className="stat-sub" style={{ color: subColor || 'var(--text-muted)' }}>{sub}</p>}
    </Card>
  );
}