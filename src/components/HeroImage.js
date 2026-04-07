import React, { useState } from 'react';
import { MONTH_IMAGES, MONTH_THEMES, MONTHS } from '../utils/calendarUtils';
import './HeroImage.css';

export default function HeroImage({ month, year, isFlipping, flipDirection }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const theme = MONTH_THEMES[month];
  const imgUrl = MONTH_IMAGES[month];

  return (
    <div className={`hero-image-panel ${isFlipping ? `flip-${flipDirection}` : ''}`}>
      <div className="hero-image-wrap">
        {!imgLoaded && (
          <div className="hero-placeholder" style={{ background: theme.gradient }} />
        )}
        <img
          src={imgUrl}
          alt={`${MONTHS[month]} ${year}`}
          className={`hero-img ${imgLoaded ? 'loaded' : ''}`}
          onLoad={() => setImgLoaded(true)}
        />
        <div className="hero-overlay" style={{ background: `linear-gradient(to bottom, transparent 30%, rgba(28,26,23,0.55) 100%)` }} />
        <div className="hero-label">
          <span className="hero-emoji">{theme.emoji}</span>
          <span className="hero-season">{theme.season}</span>
        </div>
        <div className="hero-month-badge">
          <span className="hero-month-name">{MONTHS[month]}</span>
          <span className="hero-year">{year}</span>
        </div>
      </div>
      <div className="binding-holes">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="binding-hole" />
        ))}
      </div>
    </div>
  );
}
