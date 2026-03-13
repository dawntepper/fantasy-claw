import React from 'react';
import './Character.css';

function Character({ id, emoji, name, role, status, statusLabel, color, items, animation, isActive, onClick }) {
  return (
    <div
      className={`character character--${id} character--${animation} ${isActive ? 'character--active' : ''}`}
      onClick={onClick}
      style={{ '--accent': color }}
    >
      {/* Status indicator */}
      <div className="character-status" style={{ '--status-color': status === 'active' ? '#4ade80' : '#fbbf24' }}>
        <span className="character-status-dot" />
        <span className="character-status-label">{statusLabel}</span>
      </div>

      {/* Character emoji */}
      <div className="character-avatar">
        <span className="character-emoji">{emoji}</span>
        {id === 'owl' && <span className="accessory glasses">🤓</span>}
        {id === 'fox' && <span className="accessory headset">🎧</span>}
      </div>

      {/* Name plate */}
      <div className="character-nameplate">
        <div className="character-name">{name}</div>
        <div className="character-role">{role}</div>
      </div>

      {/* Desk items */}
      <div className="character-desk-items">
        {items.map((item, i) => (
          <span key={i} className="desk-item" style={{ animationDelay: `${i * 0.5}s` }}>
            {item}
          </span>
        ))}
      </div>

      {/* Activity bars */}
      <div className="character-activity">
        <div className="activity-bar" />
        <div className="activity-bar" />
        <div className="activity-bar" />
        <div className="activity-bar" />
        <div className="activity-bar" />
      </div>

      {/* Click hint */}
      <div className="click-hint">Click to open</div>
    </div>
  );
}

export default Character;
