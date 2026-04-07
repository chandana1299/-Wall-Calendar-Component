import { useState, useEffect, useCallback } from 'react';
import { formatDateKey } from '../utils/calendarUtils';

export function useCalendarState() {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [selectingEnd, setSelectingEnd] = useState(false);
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cal_notes') || '{}');
    } catch { return {}; }
  });
  const [monthNotes, setMonthNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cal_month_notes') || '{}');
    } catch { return {}; }
  });
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState('next');
  const [theme, setTheme] = useState(() => localStorage.getItem('cal_theme') || 'warm');
  const [showMiniMap, setShowMiniMap] = useState(false);
  const [activeNote, setActiveNote] = useState(null);

  useEffect(() => {
    localStorage.setItem('cal_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem('cal_month_notes', JSON.stringify(monthNotes));
  }, [monthNotes]);

  useEffect(() => {
    localStorage.setItem('cal_theme', theme);
  }, [theme]);

  const navigate = useCallback((direction) => {
    setFlipDirection(direction);
    setIsFlipping(true);
    setTimeout(() => {
      if (direction === 'next') {
        setCurrentMonth(m => {
          if (m === 11) { setCurrentYear(y => y + 1); return 0; }
          return m + 1;
        });
      } else {
        setCurrentMonth(m => {
          if (m === 0) { setCurrentYear(y => y - 1); return 11; }
          return m - 1;
        });
      }
      setIsFlipping(false);
    }, 300);
  }, []);

  const handleDayClick = useCallback((date) => {
    if (!selectingEnd || !startDate) {
      setStartDate(date);
      setEndDate(null);
      setSelectingEnd(true);
    } else {
      if (date < startDate) {
        setEndDate(startDate);
        setStartDate(date);
      } else if (isSameDateObj(date, startDate)) {
        setStartDate(null);
        setEndDate(null);
        setSelectingEnd(false);
        return;
      } else {
        setEndDate(date);
      }
      setSelectingEnd(false);
    }
  }, [selectingEnd, startDate]);

  const clearSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
    setSelectingEnd(false);
    setHoverDate(null);
  }, []);

  const saveNote = useCallback((key, text) => {
    setNotes(prev => ({ ...prev, [key]: text }));
  }, []);

  const saveMonthNote = useCallback((key, text) => {
    setMonthNotes(prev => ({ ...prev, [key]: text }));
  }, []);

  const getMonthNoteKey = useCallback(() => {
    return `${currentYear}-${currentMonth}`;
  }, [currentYear, currentMonth]);

  return {
    today, currentMonth, currentYear, startDate, endDate,
    hoverDate, setHoverDate, selectingEnd, notes, monthNotes,
    isFlipping, flipDirection, theme, setTheme, showMiniMap,
    setShowMiniMap, activeNote, setActiveNote,
    navigate, handleDayClick, clearSelection, saveNote,
    saveMonthNote, getMonthNoteKey,
  };
}

function isSameDateObj(d1, d2) {
  return d1 && d2 &&
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();
}
