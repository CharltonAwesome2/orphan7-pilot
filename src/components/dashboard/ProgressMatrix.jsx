import React from 'react';
import Card from '@components/ui/Card';
import Badge from '@components/ui/Badge';
import { children } from '@data/mockData';

export default function ProgressMatrix() {
  return (
    <Card className="card-scroll" style={{ marginBottom: '1.5rem' }}>
      <h2 className="section-title">Child 7-Dimension Progress Matrix</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Child</th>
            <th>Code</th>
            <th>Baseline</th>
            <th>Current</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {children.map(c => (
            <tr key={c.id}>
              <td className="text-bold">{c.name}</td>
              <td className="text-muted">{c.code}</td>
              <td>{c.baselineScore}%</td>
              <td className={c.currentScore > c.baselineScore ? 'text-success text-bold' : 'text-bold'}>
                {c.currentScore}%
              </td>
              <td>
                <Badge variant={c.status === 'Active' ? 'success' : 'warning'}>{c.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}