import React, { useState, useEffect, useCallback, useRef } from 'react';
import { fetchAllFoxData, REFRESH_INTERVALS, isDraftDay, TRANSACTION_MODES } from '../services/foxFeed';
import './panel-shared.css';
import './FoxPanel.css';

function FoxPanel() {
  const [data, setData] = useState({ injuries: [], transactions: [], games: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [secondsAgo, setSecondsAgo] = useState(0);
  const [hasFetched, setHasFetched] = useState(false);
  const [mode, setMode] = useState(TRANSACTION_MODES.FANTASY);
  const intervalRef = useRef(null);
  const tickRef = useRef(null);

  const loadData = useCallback(async (m) => {
    const fetchMode = m ?? mode;
    setLoading(true);
    setError(null);
    try {
      const result = await fetchAllFoxData(fetchMode);
      setData({ injuries: result.injuries, transactions: result.transactions, games: result.games });
      setSecondsAgo(0);
      setHasFetched(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [mode]);

  useEffect(() => {
    loadData();
    const refreshMs = isDraftDay() ? REFRESH_INTERVALS.gamesDraft : REFRESH_INTERVALS.games;
    intervalRef.current = setInterval(() => loadData(), refreshMs);
    tickRef.current = setInterval(() => setSecondsAgo((p) => p + 1), 1000);
    return () => {
      clearInterval(intervalRef.current);
      clearInterval(tickRef.current);
    };
  }, [loadData]);

  const handleToggle = () => {
    const next = mode === TRANSACTION_MODES.FANTASY
      ? TRANSACTION_MODES.PROSPECT
      : TRANSACTION_MODES.FANTASY;
    setMode(next);
    loadData(next);
  };

  const isFantasy = mode === TRANSACTION_MODES.FANTASY;

  const formatAgo = (s) => {
    if (s < 5) return 'just now';
    if (s < 60) return `${s}s ago`;
    return `${Math.floor(s / 60)}m ${s % 60}s ago`;
  };

  return (
    <div className="panel" style={{ '--accent': '#fb923c' }}>
      <div className="panel-hdr">
        <span className="panel-hdr-emoji">🦊</span>
        <div>
          <div className="panel-hdr-title">Scout Feed</div>
          <div className="panel-hdr-sub">Live injuries, transactions & games</div>
        </div>
        <button
          className={`fox-mode-toggle ${isFantasy ? 'fox-mode--fantasy' : 'fox-mode--all'}`}
          onClick={handleToggle}
          title={isFantasy ? 'Switch to All Moves' : 'Switch to Fantasy'}
        >
          {isFantasy ? '🏆 Fantasy' : '📝 All Moves'}
        </button>
      </div>

      {/* Meta bar */}
      <div className="fox-bar">
        {loading && <div className="fox-spin-sm" />}
        <span className="fox-ts">
          Last updated: {hasFetched ? formatAgo(secondsAgo) : '—'}
          {isDraftDay() && <span className="fox-draft">DRAFT DAY</span>}
        </span>
        <button className="fox-ref" onClick={() => loadData()} title="Refresh">↻</button>
      </div>

      <div className="panel-body">
        {loading && !hasFetched ? (
          <div className="fox-load">
            <div className="fox-spin-lg" />
            <div className="fox-load-text">Fox is scanning the wire...</div>
          </div>
        ) : error && !hasFetched ? (
          <div className="fox-err">
            <div>Couldn't reach MLB API</div>
            <button className="fox-retry-btn" onClick={() => loadData()}>Retry</button>
          </div>
        ) : (
          <div className="p-sections">
            {/* Injuries */}
            <div>
              <div className="p-section-heading">Injury Alerts</div>
              <div className="p-items">
                {data.injuries.length === 0 && <div className="p-empty">No recent IL moves</div>}
                {data.injuries.map((inj, i) => (
                  <div key={i} className={`p-item ${isIL(inj.type) ? 'p-item--hot' : ''}`}>
                    <span className="p-item-label">{inj.player} — {inj.team}</span>
                    <span className="p-item-detail">{inj.type}</span>
                    {inj.description && <span className="p-item-meta">{trunc(inj.description, 90)}</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Transactions */}
            <div>
              <div className="p-section-heading">
                Transactions
                {!isFantasy && <span className="fox-mode-badge">ALL MOVES</span>}
              </div>
              <div className="p-items">
                {data.transactions.length === 0 && <div className="p-empty">No recent transactions</div>}
                {data.transactions.map((tx, i) => (
                  <div
                    key={i}
                    className={`p-item ${!isFantasy && !tx.isFantasyRelevant ? 'p-item--dimmed' : ''}`}
                  >
                    <span className="p-item-label">{tx.player} — {tx.team}</span>
                    <span className="p-item-detail">{tx.type}</span>
                    {tx.description && <span className="p-item-meta">{trunc(tx.description, 90)}</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Today's Games */}
            <div>
              <div className="p-section-heading">Today's Games</div>
              <div className="p-items">
                {data.games.length === 0 && <div className="p-empty">No games today</div>}
                {data.games.map((g, i) => (
                  <div key={i} className="p-item">
                    <span className="p-item-label">{g.away} @ {g.home}</span>
                    <span className="p-item-detail">
                      {fmtTime(g.time)} — {g.status}
                    </span>
                    <span className="p-item-meta">
                      {g.weather}{g.temp !== '--' ? `, ${g.temp}°F` : ''}{g.wind !== '--' ? ` — ${g.wind}` : ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function isIL(t) { return t && /placed|injured|il/i.test(t); }
function trunc(s, n) { return s && s.length > n ? s.slice(0, n) + '…' : s; }
function fmtTime(iso) { try { return new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); } catch { return ''; } }

export default FoxPanel;
