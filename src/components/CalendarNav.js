import React from 'react';
import { MONTHS } from '../utils/calendarUtils';
import './CalendarNav.css';

export default function CalendarNav({ currentMonth, currentYear, onPrev, onNext, onToday, startDate, endDate, onClear }) {
  const today = new Date();
  const isCurrentMonth = currentMonth === today.getMonth() && currentYear === today.getFullYear();

  return (
    <div className="cal-nav">
      <div className="cal-nav-left">
        <button className="nav-btn nav-prev" onClick={onPrev} aria-label="Previous month">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className="nav-title">
          <span className="nav-month">{MONTHS[currentMonth]}</span>
          <span className="nav-year">{currentYear}</span>
        </div>
        <button className="nav-btn nav-next" onClick={onNext} aria-label="Next month">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <div className="cal-nav-right">
        {(startDate || endDate) && (
          <button className="nav-action-btn clear-btn" onClick={onClear}>
            ✕ Clear
          </button>
        )}
        {!isCurrentMonth && (
          <button className="nav-action-btn today-btn" onClick={onToday}>
            Today
          </button>
        )}
      </div>
    </div>
  );
}
