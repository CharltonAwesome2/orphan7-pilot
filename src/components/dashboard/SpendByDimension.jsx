import React from 'react';
import Card from '@components/ui/Card';
import { paymentRequests, dimensionColors } from '@data/mockData';

const DIMENSIONS = ['Health', 'Education', 'Social', 'Spiritual', 'Empowerment', 'Financial'];

export default function SpendByDimension() {
  return (
    <Card>
      <h2 className="section-title">Spend by Dimension (ZAR)</h2>
      <div className="spend-grid">
        {DIMENSIONS.map(dim => {
          const total = paymentRequests
            .filter(p => p.dimension === dim && (p.status === 'Paid' || p.status === 'Approved'))
            .reduce((s, p) => s + p.amountZar, 0);
          const color = dimensionColors[dim] || '#64748b';
          return (
            <div
              key={dim}
              className="spend-item"
              style={{ background: `${color}10`, borderLeft: `4px solid ${color}` }}
            >
              <p className="spend-label">{dim}</p>
              <p className="spend-value">R{total.toLocaleString()}</p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}