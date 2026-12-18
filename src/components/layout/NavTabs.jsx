import React from 'react';

export default function NavTabs({ tabs, activeTab, onTabChange }) {
  return (
    <nav className="nav-tabs">
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => onTabChange(t.id)}
          className={`nav-tab ${activeTab === t.id ? 'nav-tab-active' : ''}`}
        >
          {t.label}
        </button>
      ))}
    </nav>
  );
}