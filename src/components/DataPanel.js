import React from 'react';
import FoxFeedPanel from './FoxFeedPanel';
import './DataPanel.css';

const agents = {
  owl: { emoji: '🦉', title: 'Analyst Dashboard', subtitle: 'Rankings, projections & matchup analysis', color: '#a78bfa' },
  fox: { emoji: '🦊', title: 'Scout Feed', subtitle: 'Live injuries, transactions & today\'s games', color: '#fb923c' },
  bear: { emoji: '🐻', title: 'Manager Console', subtitle: 'Ask Bear for lineup advice & big decisions', color: '#60a5fa' },
};

const owlSections = [
  {
    heading: 'Top Waiver Targets',
    items: [
      { label: 'J. Rodriguez', detail: 'SEA OF — .298, 12 HR', hot: true },
      { label: 'M. Betts', detail: 'LAD SS — returning from IL', hot: true },
      { label: 'C. Carroll', detail: 'ARI OF — 15 SB, trending up' },
      { label: 'L. Gilbert', detail: 'SEA SP — 2.84 ERA, K machine' },
    ],
  },
  {
    heading: 'Projections',
    items: [
      { label: 'S. Ohtani', detail: 'Proj: 2 HR, 6 RBI, .310' },
      { label: 'R. Acuna Jr.', detail: 'Proj: 3 SB, .290, 5 R' },
      { label: 'G. Cole', detail: 'Proj: 14 K, 1 W, 2.50 ERA' },
    ],
  },
  {
    heading: 'Matchup Analysis',
    items: [
      { label: 'Y. Alvarez', detail: '↑ 4 spots — hot streak', hot: true },
      { label: 'F. Lindor', detail: '↑ 7 spots — 5-game hit streak' },
      { label: 'A. Judge', detail: '↓ 3 spots — cold at plate' },
    ],
  },
];

const bearMessages = [
  { from: 'bear', text: "Hey boss. What's the move today? I've been watching the matchups." },
  { from: 'user', text: 'Should I start Strider off the IL or wait another start?' },
  { from: 'bear', text: "Mmm. He's facing Miami — bottom-5 offense vs righties. Pitch count might be capped at 75, but the matchup is juicy. I'd start him with a short leash." },
  { from: 'user', text: "What about my UTIL spot — Alvarez or Betts?" },
  { from: 'bear', text: "Alvarez. DH-only means he's locked in at the plate. Betts just came back — let him shake off the rust. Yordan's got a .420 xSLG this month." },
];

function DataPanel({ activeAgent, onClose }) {
  const agent = activeAgent ? agents[activeAgent] : null;
  const isOpen = activeAgent !== null;

  return (
    <div className={`data-panel ${isOpen ? 'data-panel--open' : ''}`} style={{ '--panel-color': agent?.color }}>
      {agent && (
        <>
          <div className="dp-header">
            <div className="dp-header-left">
              <span className="dp-emoji">{agent.emoji}</span>
              <div>
                <div className="dp-title">{agent.title}</div>
                <div className="dp-subtitle">{agent.subtitle}</div>
              </div>
            </div>
            <button className="dp-close" onClick={onClose}>✕</button>
          </div>
          <div className="dp-body">
            {activeAgent === 'fox' && <FoxFeedPanel isOpen={isOpen} color={agent.color} />}
            {activeAgent === 'owl' && <OwlView />}
            {activeAgent === 'bear' && <BearView color={agent.color} />}
          </div>
        </>
      )}
    </div>
  );
}

function OwlView() {
  return (
    <div className="dp-sections">
      {owlSections.map((section, si) => (
        <div key={si} className="dp-section">
          <div className="dp-section-heading">{section.heading}</div>
          {section.items.map((item, ii) => (
            <div key={ii} className={`dp-item ${item.hot ? 'dp-item--hot' : ''}`}>
              <span className="dp-item-label">{item.label}</span>
              <span className="dp-item-detail">{item.detail}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function BearView({ color }) {
  return (
    <div className="dp-chat">
      <div className="dp-messages">
        {bearMessages.map((msg, i) => (
          <div key={i} className={`dp-msg dp-msg--${msg.from}`}>
            <div className="dp-bubble" style={msg.from === 'bear' ? { borderColor: color } : {}}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      <div className="dp-input-area">
        <input type="text" className="dp-input" placeholder="Ask Bear for advice..." readOnly />
        <button className="dp-send" style={{ background: color }}>→</button>
      </div>
    </div>
  );
}

export default DataPanel;
