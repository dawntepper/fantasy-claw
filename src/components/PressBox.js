import React, { useState } from 'react';
import Character from './Character';
import AgentPanel from './AgentPanel';
import './PressBox.css';

const characters = [
  {
    id: 'owl',
    emoji: '🦉',
    name: 'The Analyst',
    role: 'Stats & Projections',
    status: 'active',
    statusLabel: '24/7',
    color: '#a78bfa',
    items: ['📊', '📈', '🖥️'],
    animation: 'analyzing',
  },
  {
    id: 'fox',
    emoji: '🦊',
    name: 'The Scout',
    role: 'News & Injuries',
    status: 'active',
    statusLabel: '24/7',
    color: '#fb923c',
    items: ['🎧', '📰', '📋'],
    animation: 'scouting',
  },
  {
    id: 'bear',
    emoji: '🐻',
    name: 'The Manager',
    role: 'Big Decisions',
    status: 'standby',
    statusLabel: 'ON DEMAND',
    color: '#60a5fa',
    items: ['☕', '📱', '🏆'],
    animation: 'idle',
  },
];

function PressBox() {
  const [activePanel, setActivePanel] = useState(null);

  const handleCharacterClick = (id) => {
    setActivePanel(activePanel === id ? null : id);
  };

  const activeChar = characters.find((c) => c.id === activePanel);

  return (
    <div className="press-box">
      {/* ---- CEILING ---- */}
      <div className="pb-ceiling">
        <div className="ceiling-lights">
          <div className="ceiling-light" />
          <div className="ceiling-light" />
          <div className="ceiling-light" />
        </div>
      </div>

      {/* ---- GLASS WINDOW ---- */}
      <div className="pb-window">
        <div className="window-glass" />
        <div className="window-reflection" />
        <div className="window-mullion v1" />
        <div className="window-mullion v2" />
        <div className="window-mullion h" />
      </div>

      {/* ---- ROOM INTERIOR ---- */}
      <div className="pb-room">
        <div className="pb-back-wall">
          <div className="panel-groove g1" />
          <div className="panel-groove g2" />
          <div className="panel-groove g3" />
          <div className="panel-groove g4" />
          <div className="wall-light-spill" />
        </div>

        <div className="pb-sill" />

        <div className="character-stations">
          {characters.map((char) => (
            <Character
              key={char.id}
              {...char}
              isActive={activePanel === char.id}
              onClick={() => handleCharacterClick(char.id)}
            />
          ))}
        </div>

        <div className="pb-desk">
          <div className="desk-edge" />
        </div>
      </div>

      {/* ---- SIDE WALLS ---- */}
      <div className="pb-side-wall left" />
      <div className="pb-side-wall right" />

      {/* ---- AGENT PANEL (slides up from bottom) ---- */}
      <AgentPanel
        agent={activeChar}
        isOpen={activePanel !== null}
        onClose={() => setActivePanel(null)}
      />
    </div>
  );
}

export default PressBox;
