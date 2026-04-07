import React, { useCallback } from 'react';
import {
  getDaysInMonth, getFirstDayOfMonth, isSameDay,
  isInRange, isToday, DAYS_SHORT, HOLIDAYS, getHolidayKey, formatDateKey
} from '../utils/calendarUtils';
import './CalendarGrid.css';

export default function CalendarGrid({
  currentMonth, currentYear, startDate, endDate, hoverDate,
  onDayClick, onDayHover, onDayLeave, notes, selectingEnd, isFlipping
}) {
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
  const today = new Date();

  const effectiveEnd = selectingEnd && hoverDate ? hoverDate : endDate;

  const getDayState = useCallback((date) => {
    const states = [];
    if (isToday(date)) states.push('today');
    if (startDate && isSameDay(date, startDate)) states.push('start');
    if (effectiveEnd && isSameDay(date, effectiveEnd)) states.push('end');
    if (startDate && effectiveEnd && isInRange(date, startDate, effectiveEnd)) states.push('in-range');
    if (selectingEnd && hoverDate && startDate && isInRange(date, startDate, hoverDate)) states.push('hover-range');
    return states;
  }, [startDate, effectiveEnd, selectingEnd, hoverDate]);

  const cells = [];

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`empty-${i}`} className="cal-cell empty" />);
  }

  // Day cells
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(currentYear, currentMonth, day);
    const states = getDayState(date);
    const holidayKey = getHolidayKey(currentMonth, day);
    const holiday = HOLIDAYS[holidayKey];
    const noteKey = formatDateKey(date);
    const hasNote = notes[noteKey] && notes[noteKey].trim();
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const isStart = states.includes('start');
    const isEnd = states.includes('end');
    const isRange = states.includes('in-range') || states.includes('hover-range');
    const isTod = states.includes('today');

    cells.push(
      <div
        key={day}
        className={[
          'cal-cell',
          isTod ? 'today' : '',
          isStart ? 'sel-start' : '',
          isEnd ? 'sel-end' : '',
          isRange ? 'in-range' : '',
          isWeekend ? 'weekend' : '',
          holiday ? 'has-holiday' : '',
          hasNote ? 'has-note' : '',
          selectingEnd && startDate && !endDate ? 'selecting' : '',
        ].filter(Boolean).join(' ')}
        onClick={() => onDayClick(date)}
        onMouseEnter={() => onDayHover(date)}
        onMouseLeave={onDayLeave}
        title={holiday || ''}
      >
        <div className="day-bg" />
        <span className="day-number">{day}</span>
        {holiday && <span className="holiday-dot" title={holiday} />}
        {hasNote && <span className="note-dot" />}
        {isTod && <span className="today-indicator" />}
      </div>
    );
  }

  return (
    <div className={`calendar-grid-wrap ${isFlipping ? 'grid-flip' : ''}`}>
      <div className="day-headers">
        {DAYS_SHORT.map(d => (
          <div key={d} className="day-header">{d}</div>
        ))}
      </div>
      <div className="calendar-grid">
        {cells}
      </div>
    </div>
  );
}
