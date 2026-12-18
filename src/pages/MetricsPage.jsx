import React, { useState } from 'react';
import Card from '@components/ui/Card';
import Badge from '@components/ui/Badge';
import { metricDefinitions, dimensionColors } from '@data/mockData';

export default function MetricsPage() {
  const [dimFilter, setDimFilter] = useState('All');
  const [subjectFilter, setSubjectFilter] = useState('All');

  const filtered = metricDefinitions.filter(m => {
    if (dimFilter !== 'All' && m.dimension !== dimFilter) return false;
    if (subjectFilter !== 'All' && m.subject !== subjectFilter) return false;
    return true;
  });

  const dimensions = [...new Set(metricDefinitions.map(m => m.dimension))];
  const subjects = [...new Set(metricDefinitions.map(m => m.subject))];

  return (
    <div>
      <div className="page-header page-header-tight">
        <h1 className="page-title">M&amp;E Metrics &amp; Scoring Engine</h1>
        <Badge variant="info">{metricDefinitions.length} metrics configured</Badge>
      </div>
      <p className="text-muted" style={{ marginBottom: '1.25rem' }}>
        Targets and frequencies are admin-configurable. No hard-coded values — all 24 metrics are stored as definitions.
      </p>

      <div className="filters">
        <select
          value={subjectFilter}
          onChange={e => setSubjectFilter(e.target.value)}
          className="select"
        >
          <option value="All">All Subjects</option>
          {subjects.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          value={dimFilter}
          onChange={e => setDimFilter(e.target.value)}
          className="select"
        >
          <option value="All">All Dimensions</option>
          {dimensions.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      <div className="metric-grid">
        {filtered.map(m => {
          const color = dimensionColors[m.dimension] || '#64748b';
          return (
            <Card key={m.id} style={{ borderLeft: `4px solid ${color}` }}>
              <div className="metric-card-header">
                <span className="metric-id">{m.id}</span>
                <Badge variant={
                  m.subject === 'Child' ? 'info' :
                  m.subject === 'Caregiver' ? 'success' : 'warning'
                }>
                  {m.subject}
                </Badge>
              </div>
              <h3 className="metric-name">{m.name}</h3>
              <p className="metric-meta">{m.dimension} · {m.frequency}</p>
              <div className="metric-footer">
                <span>
                  Target: <strong>{m.target}{typeof m.target === 'number' && m.scoringRule === 'Percentage' ? '%' : ''}</strong>
                </span>
                <span>Rule: <strong>{m.scoringRule}</strong></span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}