import React from 'react';
import { MONTHS, isSameDay } from '../utils/calendarUtils';
import './SelectionBar.css';

export default function SelectionBar({ startDate, endDate, selectingEnd }) {
  if (!startDate) {
    return (
      <div className="selection-bar empty">
        <span className="sel-hint">
          <span className="sel-hint-icon">👆</span>
          Click to select a date or range
        </span>
      </div>
    );
  }

  const formatDate = (d) => d ? `${MONTHS[d.getMonth()].slice(0,3)} ${d.getDate()}, ${d.getFullYear()}` : '';

  const getDuration = () => {
    if (!startDate || !endDate) return null;
    const diff = Math.round((endDate - startDate) / (1000 * 60 * 60 * 24));
    return diff === 0 ? null : `${diff + 1} days`;
  };

  const duration = getDuration();

  return (
    <div className="selection-bar active">
      <div className="sel-dates">
        <div className="sel-date-item">
          <span className="sel-label">START</span>
          <span className="sel-value">{formatDate(startDate)}</span>
        </div>
        {(endDate && !isSameDay(startDate, endDate)) ? (
          <>
            <div className="sel-arrow">→</div>
            <div className="sel-date-item">
              <span className="sel-label">END</span>
              <span className="sel-value">{formatDate(endDate)}</span>
            </div>
            {duration && (
              <div className="sel-duration">
                <span className="sel-duration-text">{duration}</span>
              </div>
            )}
          </>
        ) : selectingEnd ? (
          <div className="sel-hint-inline">
            <span className="sel-hint-icon pulse">→</span>
            Click end date
          </div>
        ) : null}
      </div>
    </div>
  );
}
