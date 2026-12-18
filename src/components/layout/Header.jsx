import React from 'react';
import Badge from '@components/ui/Badge';
import { roleOptions } from '@data/mockData';
import { DATA_SOURCE } from '@data/config';
import styles from './Header.module.css';

export default function Header({ userRole, onRoleChange }) {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <div className={styles.logo}>O7</div>
        <div>
          <h1 className={styles.title}>Orphan7</h1>
          <p className={styles.subtitle}>Care Management &amp; M&amp;E Platform · Phase 2 Pilot</p>
        </div>
      </div>
      <div className={styles.controls}>
        <select
          value={userRole}
          onChange={e => onRoleChange(e.target.value)}
          className={styles.roleSelect}
        >
          {roleOptions.map(r => (
            <option key={r} value={r} style={{ color: '#0f172a' }}>{r}</option>
          ))}
        </select>
        <Badge variant={DATA_SOURCE === 'live' ? 'success' : 'warning'}>
          Data: {DATA_SOURCE}
        </Badge>
        <Badge variant="info" className={styles.pilotBadge}>Pilot · 8 weeks</Badge>
      </div>
    </header>
  );
}