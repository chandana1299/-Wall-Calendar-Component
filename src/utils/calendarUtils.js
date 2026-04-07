export const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

export const DAYS_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
export const DAYS_MINI = ['S','M','T','W','T','F','S'];

export const HOLIDAYS = {
  '1-1': "New Year's Day",
  '1-15': 'MLK Day',
  '2-14': "Valentine's Day",
  '3-17': "St. Patrick's Day",
  '4-1': "April Fools'",
  '5-5': 'Cinco de Mayo',
  '6-19': 'Juneteenth',
  '7-4': 'Independence Day',
  '9-1': 'Labor Day',
  '10-31': 'Halloween',
  '11-11': "Veterans Day",
  '11-27': 'Thanksgiving',
  '12-25': 'Christmas',
  '12-31': "New Year's Eve",
};

export const MONTH_THEMES = [
  { gradient: 'linear-gradient(135deg, #1a3a4a 0%, #2d6a7a 50%, #4a9ead 100%)', season: 'winter', emoji: '❄️', palette: 'cool' },
  { gradient: 'linear-gradient(135deg, #2d1b4a 0%, #5a3a7a 50%, #8a6aad 100%)', season: 'winter', emoji: '💜', palette: 'purple' },
  { gradient: 'linear-gradient(135deg, #1a3a1a 0%, #2d6a4a 50%, #4aad7a 100%)', season: 'spring', emoji: '🌸', palette: 'green' },
  { gradient: 'linear-gradient(135deg, #4a2d1a 0%, #7a5a3a 50%, #ad8a6a 100%)', season: 'spring', emoji: '🌷', palette: 'warm' },
  { gradient: 'linear-gradient(135deg, #1a4a2d 0%, #3a7a5a 50%, #6aad8a 100%)', season: 'spring', emoji: '🌿', palette: 'sage' },
  { gradient: 'linear-gradient(135deg, #4a3a1a 0%, #7a6a3a 50%, #c9963a 100%)', season: 'summer', emoji: '☀️', palette: 'gold' },
  { gradient: 'linear-gradient(135deg, #1a2d4a 0%, #3a5a7a 50%, #6a8aad 100%)', season: 'summer', emoji: '🌊', palette: 'ocean' },
  { gradient: 'linear-gradient(135deg, #4a1a1a 0%, #7a3a2d 50%, #ad5a4a 100%)', season: 'summer', emoji: '🏖️', palette: 'coral' },
  { gradient: 'linear-gradient(135deg, #3a2d1a 0%, #6a5a3a 50%, #a08060 100%)', season: 'autumn', emoji: '🍂', palette: 'amber' },
  { gradient: 'linear-gradient(135deg, #4a2d1a 0%, #8a4a2d 50%, #c4541a 100%)', season: 'autumn', emoji: '🍁', palette: 'rust' },
  { gradient: 'linear-gradient(135deg, #1a2d1a 0%, #3a4a3a 50%, #6a7a5a 100%)', season: 'autumn', emoji: '🌰', palette: 'forest' },
  { gradient: 'linear-gradient(135deg, #1a2a3a 0%, #2a3a5a 50%, #3a5a7a 100%)', season: 'winter', emoji: '⭐', palette: 'night' },
];

export const MONTH_IMAGES = [
  'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800&q=80', // Jan - snow
  'https://images.unsplash.com/photo-1520808663317-647b476a81b9?w=800&q=80', // Feb - purple flowers
  'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?w=800&q=80', // Mar - forest light
  'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=800&q=80', // Apr - cherry blossom
  'https://images.unsplash.com/photo-1490750967868-88df5691cc1e?w=800&q=80', // May - flowers
  'https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=800&q=80', // Jun - summer field
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80', // Jul - beach
  'https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=800&q=80', // Aug - sunflower
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', // Sep - autumn
  'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80', // Oct - pumpkin
  'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?w=800&q=80', // Nov - misty forest
  'https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=800&q=80', // Dec - winter snow
];

export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

export function isSameDay(d1, d2) {
  if (!d1 || !d2) return false;
  return d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();
}

export function isInRange(date, start, end) {
  if (!start || !end || !date) return false;
  const [s, e] = start <= end ? [start, end] : [end, start];
  return date > s && date < e;
}

export function isToday(date) {
  return isSameDay(date, new Date());
}

export function formatDateKey(date) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

export function getHolidayKey(month, day) {
  return `${month + 1}-${day}`;
}
