import React, { useState, useEffect, useCallback, useRef } from 'react';
import { fetchAllFoxData, REFRESH_INTERVALS, isDraftDay } from '../services/foxFeed';
import './FoxFeedPanel.css';

function FoxFeedPanel({ isOpen, color }) {
  const [data, setData] = useState({ injuries: [], transactions: [], games: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fetchedAt, setFetchedAt] = useState(null);
  const [secondsAgo, setSecondsAgo] = useState(0);
  const intervalRef = useRef(null);
  const tickRef = useRef(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchAllFoxData();
      setData({ injuries: result.injuries, transactions: result.transactions, games: result.games });
      setFetchedAt(result.fetchedAt);
      setSecondsAgo(0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch on open + auto-refresh using draft-day-aware interval
  useEffect(() => {
    if (!isOpen) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (tickRef.current) clearInterval(tickRef.current);
      return;
    }

    loadData();

    const refreshMs = isDraftDay() ? REFRESH_INTERVALS.gamesDraft : REFRESH_INTERVALS.games;
    intervalRef.current = setInterval(loadData, refreshMs);

    // Tick the "X seconds ago" counter every second
    tickRef.current = setInterval(() => {
      setSecondsAgo((prev) => prev + 1);
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (tickRef.current) clearInterval(tickRef.current);
    };
  }, [isOpen, loadData]);

  if (loading && !fetchedAt) {
    return (
      <div className="fox-loading">
        <div className="fox-spinner" style={{ borderTopColor: color }} />
        <div className="fox-loading-text">Fox is scanning the wire...</div>
      </div>
    );
  }

  if (error && !fetchedAt) {
    return (
      <div className="fox-error">
        <div className="fox-error-icon">!</div>
        <div className="fox-error-text">Couldn't reach MLB API: {error}</div>
        <button className="fox-retry" onClick={loadData} style={{ borderColor: color, color }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="fox-feed">
      {/* Timestamp bar */}
      <div className="fox-meta">
        {loading && <div className="fox-spinner-sm" style={{ borderTopColor: color }} />}
        <span className="fox-updated">
          Last updated: {formatSecondsAgo(secondsAgo)}
          {isDraftDay() && <span className="fox-draft-badge">DRAFT DAY</span>}
        </span>
        <button className="fox-refresh" onClick={loadData} title="Refresh now">↻</button>
      </div>

      {/* Three sections stacked vertically in sidebar panel */}
      <div className="data-view">
        {/* Injuries */}
        <div className="data-section">
          <div className="section-heading" style={{ borderColor: color }}>
            Injury Alerts
          </div>
          <div className="section-items">
            {data.injuries.length === 0 && <EmptyState text="No recent IL moves" />}
            {data.injuries.map((inj, i) => (
              <div key={i} className={`data-item ${isILPlacement(inj.type) ? 'data-item--hot' : ''}`}>
                <span className="item-label">{inj.player} — {inj.team}</span>
                <span className="item-detail">{inj.type}</span>
                {inj.description && <span className="item-meta">{truncate(inj.description, 100)}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Transactions */}
        <div className="data-section">
          <div className="section-heading" style={{ borderColor: color }}>
            Transactions
          </div>
          <div className="section-items">
            {data.transactions.length === 0 && <EmptyState text="No recent transactions" />}
            {data.transactions.map((tx, i) => (
              <div key={i} className="data-item">
                <span className="item-label">{tx.player} — {tx.team}</span>
                <span className="item-detail">{tx.type}</span>
                {tx.description && <span className="item-meta">{truncate(tx.description, 100)}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Today's Games */}
        <div className="data-section">
          <div className="section-heading" style={{ borderColor: color }}>
            Today's Games
          </div>
          <div className="section-items">
            {data.games.length === 0 && <EmptyState text="No games today" />}
            {data.games.map((g, i) => (
              <div key={i} className="data-item">
                <span className="item-label">{g.away} @ {g.home}</span>
                <span className="item-detail">{formatGameTime(g.time)} — {g.status}</span>
                <span className="item-meta">
                  {g.weather}{g.temp !== '--' ? `, ${g.temp}°F` : ''}{g.wind !== '--' ? ` — ${g.wind}` : ''}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ text }) {
  return <div className="fox-empty">{text}</div>;
}

function isILPlacement(type) {
  if (!type) return false;
  const lower = type.toLowerCase();
  return lower.includes('placed') || lower.includes('injured') || lower.includes('il');
}

function truncate(str, max) {
  if (!str || str.length <= max) return str;
  return str.slice(0, max) + '…';
}

function formatSecondsAgo(s) {
  if (s < 5) return 'just now';
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  return `${m}m ${s % 60}s ago`;
}

function formatGameTime(isoStr) {
  try {
    return new Date(isoStr).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  } catch {
    return '';
  }
}

export default FoxFeedPanel;
