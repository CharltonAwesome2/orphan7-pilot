import React, { useState, useMemo } from 'react';
import Card from '@components/ui/Card';
import Badge from '@components/ui/Badge';
import { children, sites } from '@data/mockData';

export default function ChildrenPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [siteFilter, setSiteFilter] = useState('All');

  const filtered = useMemo(() => {
    return children.filter(c => {
      if (search && !c.name.toLowerCase().includes(search.toLowerCase()) &&
          !c.code.toLowerCase().includes(search.toLowerCase())) return false;
      if (statusFilter !== 'All' && c.status !== statusFilter) return false;
      if (siteFilter !== 'All' && c.siteId !== siteFilter) return false;
      return true;
    });
  }, [search, statusFilter, siteFilter]);

  return (
    <div>
      <h1 className="page-title">Children Register</h1>
      <div className="filters">
        <input
          type="text"
          placeholder="Search name or code..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input input-grow"
        />
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="select"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Applicant">Applicant</option>
          <option value="Offboarded">Offboarded</option>
          <option value="Alumni">Alumni</option>
        </select>
        <select
          value={siteFilter}
          onChange={e => setSiteFilter(e.target.value)}
          className="select"
        >
          <option value="All">All Sites</option>
          {sites.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>

      <Card className="card-scroll">
        <table className="table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Age</th>
              <th>School / Grade</th>
              <th>Baseline</th>
              <th>Current</th>
              <th>Status</th>
              <th>Site</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td className="text-bold">{c.code}</td>
                <td>{c.name}</td>
                <td>{c.dob ? new Date().getFullYear() - new Date(c.dob).getFullYear() : '-'}</td>
                <td>{c.school} · Gr {c.grade}</td>
                <td>{c.baselineScore}%</td>
                <td className="text-success text-bold">{c.currentScore}%</td>
                <td>
                  <Badge variant={c.status === 'Active' ? 'success' : c.status === 'Applicant' ? 'warning' : 'default'}>
                    {c.status}
                  </Badge>
                </td>
                <td>{sites.find(s => s.id === c.siteId)?.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="empty-state">No children match your filters.</p>
        )}
      </Card>
    </div>
  );
}