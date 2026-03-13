import React from 'react';
import FoxFeedPanel from './FoxFeedPanel';
import './AgentPanel.css';

const panelContent = {
  owl: {
    title: 'Analyst Dashboard',
    subtitle: 'Rankings, projections & waiver wire targets',
    sections: [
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
        heading: 'Projections This Week',
        items: [
          { label: 'S. Ohtani', detail: 'Proj: 2 HR, 6 RBI, .310' },
          { label: 'R. Acuna Jr.', detail: 'Proj: 3 SB, .290, 5 R' },
          { label: 'G. Cole', detail: 'Proj: 14 K, 1 W, 2.50 ERA' },
        ],
      },
      {
        heading: 'Ranking Movers',
        items: [
          { label: 'Y. Alvarez', detail: '↑ 4 spots — hot streak', hot: true },
          { label: 'F. Lindor', detail: '↑ 7 spots — 5-game hit streak' },
          { label: 'A. Judge', detail: '↓ 3 spots — cold at plate' },
        ],
      },
    ],
  },
  bear: {
    title: 'Manager Console',
    subtitle: 'Ask Bear for lineup advice & big decisions',
    isChat: true,
    messages: [
      { from: 'bear', text: "Hey boss. What's the move today? I've been watching the matchups." },
      { from: 'user', text: 'Should I start Strider off the IL or wait another start?' },
      { from: 'bear', text: "Mmm. He's facing Miami — bottom-5 offense vs righties. Pitch count might be capped at 75, but the matchup is juicy. I'd start him with a short leash. Worst case you stream someone Wednesday." },
      { from: 'user', text: "What about my UTIL spot — Alvarez or Betts?" },
      { from: 'bear', text: "Alvarez. DH-only means he's locked in at the plate. Betts just came back — let him shake off the rust. Yordan's got a .420 xSLG this month." },
    ],
  },
};

function AgentPanel({ agent, isOpen, onClose }) {
  if (!agent) return null;

  return (
    <div className={`agent-panel ${isOpen ? 'agent-panel--open' : ''}`} style={{ '--panel-accent': agent.color }}>
      {/* Panel header */}
      <div className="panel-header">
        <div className="panel-header-left">
          <span className="panel-emoji">{agent.emoji}</span>
          <div>
            <div className="panel-title">
              {agent.id === 'fox' ? 'Scout Feed' : (panelContent[agent.id]?.title ?? agent.name)}
            </div>
            <div className="panel-subtitle">
              {agent.id === 'fox' ? 'Live injuries, transactions & today\'s games' : (panelContent[agent.id]?.subtitle ?? agent.role)}
            </div>
          </div>
        </div>
        <button className="panel-close" onClick={onClose} aria-label="Close panel">
          ✕
        </button>
      </div>

      {/* Panel body */}
      <div className="panel-body">
        {agent.id === 'fox' ? (
          <FoxFeedPanel isOpen={isOpen} color={agent.color} />
        ) : panelContent[agent.id]?.isChat ? (
          <ChatView messages={panelContent[agent.id].messages} color={agent.color} />
        ) : (
          <DataView sections={panelContent[agent.id]?.sections ?? []} color={agent.color} />
        )}
      </div>
    </div>
  );
}

function DataView({ sections, color }) {
  return (
    <div className="data-view">
      {sections.map((section, si) => (
        <div key={si} className="data-section">
          <div className="section-heading" style={{ borderColor: color }}>
            {section.heading}
          </div>
          <div className="section-items">
            {section.items.map((item, ii) => (
              <div key={ii} className={`data-item ${item.hot ? 'data-item--hot' : ''}`}>
                <span className="item-label">{item.label}</span>
                <span className="item-detail">{item.detail}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ChatView({ messages, color }) {
  return (
    <div className="chat-view">
      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`chat-msg chat-msg--${msg.from}`}>
            <div className="msg-bubble" style={msg.from === 'bear' ? { borderColor: color } : {}}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      <div className="chat-input-area">
        <input
          type="text"
          className="chat-input"
          placeholder="Ask Bear for advice..."
          readOnly
        />
        <button className="chat-send" style={{ background: color }}>→</button>
      </div>
    </div>
  );
}

export default AgentPanel;
