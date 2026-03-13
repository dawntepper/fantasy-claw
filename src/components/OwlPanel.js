import React from 'react';
import './panel-shared.css';

const sections = [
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
      { label: 'C. Burnes', detail: 'Proj: 11 K, 1 W, 3.10 ERA' },
    ],
  },
  {
    heading: 'Matchup Analysis',
    items: [
      { label: 'Y. Alvarez', detail: '↑ 4 spots — hot streak', hot: true },
      { label: 'F. Lindor', detail: '↑ 7 spots — 5-game hit streak' },
      { label: 'A. Judge', detail: '↓ 3 spots — cold at plate' },
      { label: 'M. Semien', detail: '↑ 2 spots — favorable schedule' },
    ],
  },
];

function OwlPanel() {
  return (
    <div className="panel" style={{ '--accent': '#a78bfa' }}>
      <div className="panel-hdr">
        <span className="panel-hdr-emoji">🦉</span>
        <div>
          <div className="panel-hdr-title">Analyst Dashboard</div>
          <div className="panel-hdr-sub">Rankings, projections & matchups</div>
        </div>
      </div>
      <div className="panel-body">
        <div className="p-sections">
          {sections.map((s, si) => (
            <div key={si}>
              <div className="p-section-heading">{s.heading}</div>
              <div className="p-items">
                {s.items.map((item, ii) => (
                  <div key={ii} className={`p-item ${item.hot ? 'p-item--hot' : ''}`}>
                    <span className="p-item-label">{item.label}</span>
                    <span className="p-item-detail">{item.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OwlPanel;
