import React, { useState, useEffect, useRef } from 'react';
import { MONTHS, isSameDay, formatDateKey } from '../utils/calendarUtils';
import './NotesPanel.css';

export default function NotesPanel({
  startDate, endDate, currentMonth, currentYear,
  notes, monthNotes, saveNote, saveMonthNote, getMonthNoteKey,
  onClearSelection
}) {
  const monthKey = getMonthNoteKey();
  const [activeTab, setActiveTab] = useState('month');
  const [rangeNote, setRangeNote] = useState('');
  const [monthNote, setMonthNote] = useState(monthNotes[monthKey] || '');
  const monthAreaRef = useRef(null);
  const rangeAreaRef = useRef(null);

  useEffect(() => {
    setMonthNote(monthNotes[monthKey] || '');
  }, [monthKey, monthNotes]);

  useEffect(() => {
    if (startDate && endDate) {
      const key = `${formatDateKey(startDate)}_${formatDateKey(endDate)}`;
      setRangeNote(notes[key] || '');
      setActiveTab('range');
    } else if (startDate && !endDate) {
      const key = formatDateKey(startDate);
      setRangeNote(notes[key] || '');
      setActiveTab('range');
    }
  }, [startDate, endDate, notes]);

  const handleMonthNoteChange = (val) => {
    setMonthNote(val);
    saveMonthNote(monthKey, val);
  };

  const handleRangeNoteChange = (val) => {
    setRangeNote(val);
    if (startDate) {
      const key = startDate && endDate
        ? `${formatDateKey(startDate)}_${formatDateKey(endDate)}`
        : formatDateKey(startDate);
      saveNote(key, val);
    }
  };

  const formatDateRange = () => {
    if (!startDate) return null;
    const opts = { month: 'short', day: 'numeric' };
    if (!endDate || isSameDay(startDate, endDate)) {
      return startDate.toLocaleDateString('en-US', opts);
    }
    return `${startDate.toLocaleDateString('en-US', opts)} – ${endDate.toLocaleDateString('en-US', opts)}`;
  };

  const rangeLabel = formatDateRange();
  const hasSelection = !!startDate;

  const notedDates = Object.entries(notes)
    .filter(([k, v]) => v && v.trim() && k.startsWith(`${currentYear}-${currentMonth + 1}-`))
    .slice(0, 3);

  return (
    <div className="notes-panel">
      <div className="notes-header">
        <div className="notes-tabs">
          <button
            className={`notes-tab ${activeTab === 'month' ? 'active' : ''}`}
            onClick={() => setActiveTab('month')}
          >
            <span className="tab-icon">📋</span>
            Monthly
          </button>
          <button
            className={`notes-tab ${activeTab === 'range' ? 'active' : ''} ${!hasSelection ? 'disabled' : ''}`}
            onClick={() => hasSelection && setActiveTab('range')}
          >
            <span className="tab-icon">📌</span>
            {rangeLabel || 'Date Note'}
          </button>
        </div>
      </div>

      <div className="notes-body">
        {activeTab === 'month' && (
          <div className="note-area-wrap" key="month">
            <div className="note-label">
              <span className="note-label-text">Notes for {MONTHS[currentMonth]}</span>
              <span className="note-char-count">{monthNote.length}/500</span>
            </div>
            <textarea
              ref={monthAreaRef}
              className="note-textarea"
              placeholder={`Jot down plans, reminders, or ideas for ${MONTHS[currentMonth]}...`}
              value={monthNote}
              onChange={e => handleMonthNoteChange(e.target.value.slice(0, 500))}
              maxLength={500}
            />
            <div className="note-lines-decoration">
              {[...Array(8)].map((_, i) => <div key={i} className="ruled-line" />)}
            </div>
          </div>
        )}

        {activeTab === 'range' && (
          <div className="note-area-wrap" key="range">
            {hasSelection ? (
              <>
                <div className="range-pill-row">
                  <div className="range-pill">
                    <span className="range-pill-icon">📅</span>
                    <span className="range-pill-text">{rangeLabel}</span>
                  </div>
                  <button className="clear-range-btn" onClick={onClearSelection} title="Clear selection">✕</button>
                </div>
                <div className="note-label">
                  <span className="note-label-text">Note for this {endDate ? 'range' : 'date'}</span>
                  <span className="note-char-count">{rangeNote.length}/300</span>
                </div>
                <textarea
                  ref={rangeAreaRef}
                  className="note-textarea"
                  placeholder={`Add notes for ${rangeLabel}...`}
                  value={rangeNote}
                  onChange={e => handleRangeNoteChange(e.target.value.slice(0, 300))}
                  maxLength={300}
                />
                <div className="note-lines-decoration">
                  {[...Array(6)].map((_, i) => <div key={i} className="ruled-line" />)}
                </div>
              </>
            ) : (
              <div className="empty-range-state">
                <div className="empty-range-icon">🖱️</div>
                <p className="empty-range-text">Click a date to start selecting a range, then add a note here.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {notedDates.length > 0 && (
        <div className="quick-notes-list">
          <p className="quick-notes-title">Saved Notes</p>
          {notedDates.map(([key, text]) => {
            const parts = key.split('-');
            const label = `${MONTHS[parseInt(parts[1]) - 1].slice(0,3)} ${parts[2]}`;
            return (
              <div key={key} className="quick-note-item">
                <span className="quick-note-date">{label}</span>
                <span className="quick-note-preview">{text.slice(0, 40)}{text.length > 40 ? '…' : ''}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
