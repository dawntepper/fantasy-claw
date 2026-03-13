import React from 'react';
import './Sidebar.css';

const agents = [
  { id: 'owl', emoji: '🦉', name: 'Analyst', status: 'active', color: '#a78bfa' },
  { id: 'fox', emoji: '🦊', name: 'Scout', status: 'active', color: '#fb923c' },
  { id: 'bear', emoji: '🐻', name: 'Manager', status: 'standby', color: '#60a5fa' },
];

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">FC</div>
      <div className="sidebar-agents">
        {agents.map((a) => (
          <div key={a.id} className="sidebar-agent" style={{ '--agent-color': a.color }}>
            <div className="agent-status-dot" data-status={a.status} />
            <span className="agent-emoji">{a.emoji}</span>
            <span className="agent-label">{a.name}</span>
          </div>
        ))}
      </div>
      <div className="sidebar-footer">
        <span className="sidebar-live-dot" />
        <span className="sidebar-live-text">LIVE</span>
      </div>
    </div>
  );
}

export default Sidebar;
