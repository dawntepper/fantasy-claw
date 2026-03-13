import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { askBear, clearBearHistory } from '../services/bearChat';
import './panel-shared.css';
import './BearPanel.css';

const API_KEY = process.env.REACT_APP_CLAUDE_API_KEY;

function BearPanel() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;

    setInput('');
    setMessages((prev) => [...prev, { from: 'user', text }]);
    setLoading(true);

    const reply = await askBear(text, API_KEY);
    setMessages((prev) => [...prev, { from: 'bear', text: reply }]);
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClear = () => {
    clearBearHistory();
    setMessages([]);
  };

  return (
    <div className="panel bear-panel" style={{ '--accent': '#60a5fa' }}>
      <div className="panel-hdr">
        <span className="panel-hdr-emoji">🐻</span>
        <div>
          <div className="panel-hdr-title">Manager Console</div>
          <div className="panel-hdr-sub">
            {API_KEY ? 'Live — powered by Claude' : 'No API key — add REACT_APP_CLAUDE_API_KEY to .env'}
          </div>
        </div>
        <button className="bear-clear" onClick={handleClear} title="Clear chat">⟲</button>
      </div>
      <div className="bear-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`bear-msg bear-msg--${msg.from}`}>
            <div className="bear-bubble">
              {msg.from === 'bear' ? (
                <div className="bear-md"><ReactMarkdown>{msg.text}</ReactMarkdown></div>
              ) : (
                msg.text
              )}
            </div>
          </div>
        ))}
        {messages.length === 0 && !loading && (
          <div className="bear-empty">Ask Bear anything about your lineup, trades, or strategy.</div>
        )}
        {loading && (
          <div className="bear-msg bear-msg--bear">
            <div className="bear-bubble bear-thinking">
              🐻 thinking...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="bear-input-area">
        <input
          type="text"
          className="bear-input"
          placeholder="Ask Bear for advice..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />
        <button className="bear-send" onClick={handleSend} disabled={loading || !input.trim()}>
          →
        </button>
      </div>
    </div>
  );
}

export default BearPanel;
