import React from 'react';
import './Stadium.css';

// Deterministic star positions
const stars = Array.from({ length: 20 }, (_, i) => ({
  left: ((i * 37 + 13) % 100),
  top: ((i * 23 + 7) % 30),
  delay: (i * 0.4) % 3,
}));

function Stadium() {
  return (
    <div className="stadium">
      {/* Sky */}
      <div className="sky">
        {stars.map((s, i) => (
          <div key={i} className="star" style={{ left: `${s.left}%`, top: `${s.top}%`, animationDelay: `${s.delay}s` }} />
        ))}
      </div>

      {/* Stadium roof/upper structure */}
      <div className="roof-structure">
        <div className="roof-beam b1" />
        <div className="roof-beam b2" />
        <div className="roof-beam b3" />
        <div className="roof-beam b4" />
        <div className="roof-beam b5" />
      </div>

      {/* Stadium lights strip */}
      <div className="light-strip">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="strip-light" style={{ animationDelay: `${i * 0.3}s` }} />
        ))}
      </div>

      {/* Upper deck — wrapping bowl of seats */}
      <div className="upper-deck">
        <div className="deck-section left" />
        <div className="deck-section center" />
        <div className="deck-section right" />
      </div>

      {/* Scoreboard — center field */}
      <div className="scoreboard">
        <div className="sb-frame">
          <div className="sb-screen">
            <div className="sb-player">🐶</div>
            <div className="sb-name">GOOD BOY #7</div>
            <div className="sb-stats">.342 | 28 HR | 94 RBI</div>
          </div>
          <div className="sb-scores">
            <div className="sb-team-row"><span>HOME</span><span className="sb-num">3</span></div>
            <div className="sb-team-row"><span>AWAY</span><span className="sb-num">1</span></div>
            <div className="sb-inning">TOP 7</div>
          </div>
        </div>
      </div>

      {/* Ad banners — along outfield wall */}
      <div className="ad-ribbon">
        <span className="ad">🍺 COLD ONES</span>
        <span className="ad highlight">⚾ FANTASY CLAW</span>
        <span className="ad">🌭 DOGS $5</span>
        <span className="ad highlight">🎰 LUCKY 7s</span>
        <span className="ad">🏠 REALTY</span>
        <span className="ad highlight">🚗 AUTO ZONE</span>
        <span className="ad">📺 SPORTS+</span>
      </div>

      {/* Lower deck / bowl seats — wrapping around */}
      <div className="lower-deck">
        {/* Left stands */}
        <div className="seat-section stands-left">
          {Array.from({ length: 8 }, (_, r) => (
            <div key={r} className="seat-row" style={{ '--row': r }} />
          ))}
        </div>
        {/* Right stands */}
        <div className="seat-section stands-right">
          {Array.from({ length: 8 }, (_, r) => (
            <div key={r} className="seat-row" style={{ '--row': r }} />
          ))}
        </div>
      </div>

      {/* Foul poles */}
      <div className="foul-pole pole-left" />
      <div className="foul-pole pole-right" />

      {/* ===== THE FIELD ===== */}
      <div className="field-area">
        {/* Outfield grass */}
        <div className="outfield-grass" />

        {/* Mowing pattern — radiating lines from pitcher's mound */}
        <div className="mow-pattern">
          {Array.from({ length: 11 }, (_, i) => (
            <div key={i} className="mow-ray" style={{ '--angle': `${-50 + i * 10}deg` }} />
          ))}
        </div>

        {/* Dirt infield — large diamond */}
        <div className="dirt-diamond" />

        {/* Grass cutout inside infield (the square of grass between basepaths) */}
        <div className="infield-grass-cutout" />

        {/* Base paths — white chalk lines */}
        <div className="basepath path-1b" />
        <div className="basepath path-3b" />
        <div className="basepath path-1b-2b" />
        <div className="basepath path-3b-2b" />

        {/* Foul lines to outfield */}
        <div className="foul-line line-right" />
        <div className="foul-line line-left" />

        {/* Bases */}
        <div className="base home-plate" />
        <div className="base first-base" />
        <div className="base second-base" />
        <div className="base third-base" />

        {/* Pitcher's mound */}
        <div className="mound">
          <div className="mound-dirt" />
          <div className="mound-rubber" />
        </div>

        {/* Home plate dirt circle */}
        <div className="home-dirt" />

        {/* Batter's boxes */}
        <div className="batters-box box-left" />
        <div className="batters-box box-right" />

        {/* On-base circles at 1st and 3rd */}
        <div className="base-circle circle-1b" />
        <div className="base-circle circle-3b" />
      </div>

      {/* Crowd — colored dots filling the seats */}
      <div className="crowd">
        {Array.from({ length: 120 }, (_, i) => {
          const section = i < 40 ? 'left' : i < 80 ? 'center' : 'right';
          const colors = ['#4488ff', '#5599ff', '#3377ee', '#6699ff', '#4477dd', '#5588ee', '#fff', '#ffcc00', '#ff6b6b'];
          const color = colors[i % colors.length];
          let x, y;
          if (section === 'left') {
            x = 2 + (i % 40) * 0.6;
            y = 30 + ((i % 40) / 40) * 10 + (i % 3) * 0.5;
          } else if (section === 'right') {
            x = 76 + ((i - 80) % 40) * 0.6;
            y = 30 + (((i - 80) % 40) / 40) * 10 + (i % 3) * 0.5;
          } else {
            x = 25 + ((i - 40) % 40) * 0.75;
            y = 26 + (((i - 40) % 40) / 40) * 5 + (i % 3) * 0.4;
          }
          return (
            <div
              key={i}
              className="crowd-person"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                background: color,
                animationDelay: `${(x / 100) * 4}s`,
              }}
            />
          );
        })}
      </div>

      {/* American flag — left of scoreboard */}
      <div className="flag-area">
        <div className="flag-pole-bar" />
        <div className="flag">
          <div className="flag-stripes">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className={`fstripe ${i % 2 === 0 ? 'red' : 'white'}`} />
            ))}
          </div>
          <div className="flag-canton" />
        </div>
      </div>
    </div>
  );
}

export default Stadium;
