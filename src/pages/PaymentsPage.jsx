import React, { useState } from 'react';
import Card from '@components/ui/Card';
import Badge from '@components/ui/Badge';
import { paymentRequests, children, dimensionColors } from '@data/mockData';

export default function PaymentsPage() {
  const [dimFilter, setDimFilter] = useState('All');
  const filtered = dimFilter === 'All'
    ? paymentRequests
    : paymentRequests.filter(p => p.dimension === dimFilter);
  const dimensions = [...new Set(paymentRequests.map(p => p.dimension))];

  return (
    <div>
      <h1 className="page-title">Payment Requests &amp; Spend Linkage</h1>
      <div className="filters">
        <select
          value={dimFilter}
          onChange={e => setDimFilter(e.target.value)}
          className="select"
        >
          <option value="All">All Dimensions</option>
          {dimensions.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <Card className="card-scroll">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Child</th>
              <th>Dimension</th>
              <th>Budget Line</th>
              <th>Amount (ZAR)</th>
              <th>LOA Tier</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => {
              const child = children.find(c => c.id === p.childId);
              return (
                <tr key={p.id}>
                  <td className="text-bold">{p.id}</td>
                  <td>{child?.name}</td>
                  <td>
                    <span
                      className="dim-dot"
                      style={{ background: dimensionColors[p.dimension] || '#64748b' }}
                    />
                    {p.dimension}
                  </td>
                  <td>{p.budgetLine}</td>
                  <td className="text-bold">R{p.amountZar.toLocaleString()}</td>
                  <td>{p.loaTier}</td>
                  <td>
                    <Badge variant={p.status === 'Paid' ? 'success' : p.status === 'Approved' ? 'info' : 'warning'}>
                      {p.status}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      <Card style={{ marginTop: '1.5rem' }}>
        <h2 className="section-title-sm">Spend by Dimension</h2>
        <div className="spend-grid">
          {dimensions.map(dim => {
            const total = paymentRequests
              .filter(p => p.dimension === dim)
              .reduce((s, p) => s + p.amountZar, 0);
            const color = dimensionColors[dim] || '#64748b';
            return (
              <div
                key={dim}
                className="spend-item spend-item-sm"
                style={{ background: `${color}10`, borderLeft: `4px solid ${color}` }}
              >
                <p className="spend-label">{dim}</p>
                <p className="spend-value">R{total.toLocaleString()}</p>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}