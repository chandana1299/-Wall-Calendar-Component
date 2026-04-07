import React from 'react';
import './Extras.css';

export function LegendBar() {
  return (
    <div className="legend-bar">
      <div className="legend-item">
        <div className="legend-dot today-dot" />
        <span>Today</span>
      </div>
      <div className="legend-item">
        <div className="legend-dot sel-dot" />
        <span>Selected</span>
      </div>
      <div className="legend-item">
        <div className="legend-dot range-dot" />
        <span>Range</span>
      </div>
      <div className="legend-item">
        <div className="legend-dot holiday-dot" />
        <span>Holiday</span>
      </div>
      <div className="legend-item">
        <div className="legend-dot note-dot" />
        <span>Note</span>
      </div>
    </div>
  );
}

export function CalendarFooter({ onToggleMinimap }) {
  return (
    <div className="cal-footer">
      <span className="footer-text">Wall Calendar • {new Date().getFullYear()}</span>
      <button className="footer-btn" onClick={onToggleMinimap}>
        ⊞ Overview
      </button>
    </div>
  );
}
