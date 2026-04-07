import React, { useCallback, useState } from 'react';
import HeroImage from './components/HeroImage';
import CalendarGrid from './components/CalendarGrid';
import CalendarNav from './components/CalendarNav';
import NotesPanel from './components/NotesPanel';
import SelectionBar from './components/SelectionBar';
import { LegendBar, CalendarFooter } from './components/Extras';
import { useCalendarState } from './hooks/useCalendarState';
import './App.css';

export default function App() {
  const {
    today, currentMonth, currentYear, startDate, endDate,
    hoverDate, setHoverDate, selectingEnd, notes, monthNotes,
    isFlipping, flipDirection, showMiniMap, setShowMiniMap,
    navigate, handleDayClick, clearSelection, saveNote,
    saveMonthNote, getMonthNoteKey,
  } = useCalendarState();

  const [notesOpen, setNotesOpen] = useState(false);

  const goToToday = useCallback(() => {
    // navigate to current month/year handled in hook — we'll just re-trigger via a workaround
    window.location.reload();
  }, []);

  const handlePrev = () => navigate('prev');
  const handleNext = () => navigate('next');

  return (
    <div className="app-root">
      {/* Paper texture overlay */}
      <div className="paper-texture" />

      <div className="calendar-card">
        {/* Top binding strip */}
        <div className="card-binding">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="binding-ring">
              <div className="ring-inner" />
            </div>
          ))}
        </div>

        <div className="card-body">
          {/* LEFT PANEL: Hero image */}
          <div className="left-panel">
            <HeroImage
              month={currentMonth}
              year={currentYear}
              isFlipping={isFlipping}
              flipDirection={flipDirection}
            />
          </div>

          {/* RIGHT PANEL: Calendar + Notes */}
          <div className="right-panel">
            {/* Calendar section */}
            <div className="calendar-section">
              <CalendarNav
                currentMonth={currentMonth}
                currentYear={currentYear}
                onPrev={handlePrev}
                onNext={handleNext}
                onToday={goToToday}
                startDate={startDate}
                endDate={endDate}
                onClear={clearSelection}
              />

              <div className="grid-wrapper">
                <CalendarGrid
                  currentMonth={currentMonth}
                  currentYear={currentYear}
                  startDate={startDate}
                  endDate={endDate}
                  hoverDate={hoverDate}
                  onDayClick={handleDayClick}
                  onDayHover={setHoverDate}
                  onDayLeave={() => setHoverDate(null)}
                  notes={notes}
                  selectingEnd={selectingEnd}
                  isFlipping={isFlipping}
                />
              </div>

              <SelectionBar
                startDate={startDate}
                endDate={endDate}
                selectingEnd={selectingEnd}
              />

              <LegendBar />
            </div>

            {/* Notes section */}
            <div className={`notes-section ${notesOpen ? 'notes-open' : ''}`}>
              {/* Mobile toggle */}
              <button
                className="notes-toggle-btn"
                onClick={() => setNotesOpen(o => !o)}
                aria-label="Toggle notes"
              >
                <span className="notes-toggle-icon">{notesOpen ? '▼' : '▲'}</span>
                <span className="notes-toggle-label">
                  {notesOpen ? 'Hide Notes' : '✏️ Notes'}
                </span>
              </button>

              <div className="notes-panel-wrap">
                <NotesPanel
                  startDate={startDate}
                  endDate={endDate}
                  currentMonth={currentMonth}
                  currentYear={currentYear}
                  notes={notes}
                  monthNotes={monthNotes}
                  saveNote={saveNote}
                  saveMonthNote={saveMonthNote}
                  getMonthNoteKey={getMonthNoteKey}
                  onClearSelection={clearSelection}
                />
              </div>
            </div>
          </div>
        </div>

        <CalendarFooter onToggleMinimap={() => setShowMiniMap(v => !v)} />
      </div>

      {/* Drop shadow below card */}
      <div className="card-shadow" />
    </div>
  );
}
