import React, { useState, useEffect, useRef, useCallback } from 'react';
import { fetchTodayGames, isDraftDay, REFRESH_INTERVALS } from '../services/foxFeed';
import './RightPanel.css';

// Deterministic stars
const stars = Array.from({ length: 30 }, (_, i) => ({
  left: ((i * 31 + 7) % 100),
  top: ((i * 19 + 11) % 60),
  delay: (i * 0.5) % 3,
  size: 1 + (i % 3),
}));

// Agent activity entries — will rotate through these
const activities = [
  { agent: '🦉', text: 'Waiver rankings updated', time: '2m ago', color: '#a78bfa' },
  { agent: '🦊', text: 'Checking injury wire...', time: '45s ago', color: '#fb923c' },
  { agent: '🐻', text: 'Waiting for your call', time: 'now', color: '#60a5fa' },
  { agent: '🦉', text: 'Projection model re-run complete', time: '5m ago', color: '#a78bfa' },
  { agent: '🦊', text: 'New transaction: DFA alert', time: '1m ago', color: '#fb923c' },
  { agent: '🦉', text: 'Matchup edge found: Cole vs NYM', time: '8m ago', color: '#a78bfa' },
  { agent: '🦊', text: 'IL return: Betts activated', time: '3m ago', color: '#fb923c' },
  { agent: '🐻', text: 'Lineup lock reminder: 7:05 PM ET', time: '12m ago', color: '#60a5fa' },
  { agent: '🦉', text: 'Trade value chart refreshed', time: '15m ago', color: '#a78bfa' },
  { agent: '🦊', text: 'Weather watch: CHI rain likely', time: '6m ago', color: '#fb923c' },
  { agent: '🐻', text: 'Reviewed your proposed trade — looks fair', time: '20m ago', color: '#60a5fa' },
  { agent: '🦉', text: 'Rest-of-season rankings updated', time: '25m ago', color: '#a78bfa' },
];

function RightPanel() {
  const [games, setGames] = useState([]);
  const tickerRef = useRef(null);

  const loadGames = useCallback(async () => {
    try {
      const data = await fetchTodayGames();
      setGames(data);
    } catch { /* silent */ }
  }, []);

  useEffect(() => {
    loadGames();
    const ms = isDraftDay() ? REFRESH_INTERVALS.gamesDraft : REFRESH_INTERVALS.games;
    const id = setInterval(loadGames, ms);
    return () => clearInterval(id);
  }, [loadGames]);

  return (
    <div className="right-panel">
      {/* === TOP: Outfield wall scene === */}
      <div className="rp-scene">
        {/* Night sky + stars */}
        <div className="rp-sky">
          {stars.map((s, i) => (
            <div
              key={i}
              className="rp-star"
              style={{
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDelay: `${s.delay}s`,
              }}
            />
          ))}
        </div>

        {/* Scoreboard */}
        <div className="rp-scoreboard">
          <div className="rp-sb-player">🐶</div>
          <div className="rp-sb-name">GOOD BOY #7</div>
          <div className="rp-sb-stats">.342 | 28 HR | 94 RBI</div>
          <div className="rp-sb-score">
            <span>HOME <strong>3</strong></span>
            <span className="rp-sb-sep">|</span>
            <span>AWAY <strong>1</strong></span>
            <span className="rp-sb-inning">TOP 7</span>
          </div>
        </div>

        {/* Stadium lights */}
        <div className="rp-lights">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="rp-light" style={{ animationDelay: `${i * 0.4}s` }} />
          ))}
        </div>

        {/* Outfield wall + ads */}
        <div className="rp-wall">
          <span className="rp-ad">🍺 COLD ONES</span>
          <span className="rp-ad hl">⚾ FANTASY CLAW</span>
          <span className="rp-ad">🌭 DOGS $5</span>
        </div>

        {/* Crowd dots */}
        <div className="rp-crowd">
          {Array.from({ length: 25 }, (_, i) => {
            const colors = ['#4488ff', '#5599ff', '#fff', '#ffcc00', '#ff6b6b', '#69db7c'];
            return (
              <div
                key={i}
                className="rp-person"
                style={{
                  left: `${4 + (i * 3.8)}%`,
                  bottom: `${38 + (i % 3) * 3}%`,
                  background: colors[i % colors.length],
                  animationDelay: `${(i * 0.2)}s`,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* === MIDDLE: Game ticker === */}
      <div className="rp-ticker">
        <div className="rp-ticker-label">GAMES</div>
        <div className="rp-ticker-track" ref={tickerRef}>
          <div className="rp-ticker-scroll">
            {games.length === 0 ? (
              <div className="rp-ticker-empty">No games today</div>
            ) : (
              <>
                {games.map((g, i) => (
                  <GameChip key={i} game={g} />
                ))}
                {/* Duplicate for seamless scroll */}
                {games.map((g, i) => (
                  <GameChip key={`dup-${i}`} game={g} />
                ))}
              </>
            )}
          </div>
        </div>
      </div>

      {/* === BOTTOM: Agent activity feed === */}
      <div className="rp-activity">
        <div className="rp-activity-header">Agent Activity</div>
        <div className="rp-activity-feed">
          {activities.map((a, i) => (
            <div key={i} className="rp-activity-item" style={{ '--acolor': a.color }}>
              <span className="rp-act-agent">{a.agent}</span>
              <span className="rp-act-text">{a.text}</span>
              <span className="rp-act-time">{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GameChip({ game }) {
  const weatherIcon = getWeatherIcon(game.weather);
  const isLive = game.status?.toLowerCase().includes('in progress');

  return (
    <div className={`game-chip ${isLive ? 'game-chip--live' : ''}`}>
      <div className="gc-teams">
        <span className="gc-away">{game.away}</span>
        <span className="gc-at">@</span>
        <span className="gc-home">{game.home}</span>
      </div>
      <div className="gc-meta">
        <span className="gc-status">{game.status}</span>
        {weatherIcon && <span className="gc-weather">{weatherIcon}</span>}
        {game.temp && game.temp !== '--' && <span className="gc-temp">{game.temp}°</span>}
      </div>
    </div>
  );
}

function getWeatherIcon(condition) {
  if (!condition || condition === 'N/A') return null;
  const c = condition.toLowerCase();
  if (c.includes('rain') || c.includes('drizzle')) return '🌧️';
  if (c.includes('cloud') || c.includes('overcast')) return '☁️';
  if (c.includes('clear') || c.includes('sunny')) return '☀️';
  if (c.includes('dome') || c.includes('roof')) return '🏟️';
  if (c.includes('snow')) return '❄️';
  return '⛅';
}

export default RightPanel;
