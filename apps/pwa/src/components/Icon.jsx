import React from 'react';

const PATHS = {
  menu: 'M4 10h16M5 10a7 5 0 0 1 14 0M4 14h16M5 14v1a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-1',
  tag: 'M3 12V4h8l10 10-8 8L3 12zM7.5 7.5h.01',
  bag: 'M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 0 1 6 0v2',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M5 12l5 5L20 7',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  flame: 'M12 3s5 4.5 5 9.5a5 5 0 0 1-10 0C7 9 9 7 9 7s.5 2.5 2 3c0-3 1-7 1-7z'
};

export function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
