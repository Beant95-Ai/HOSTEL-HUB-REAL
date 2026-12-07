import { createContext, useContext, useEffect, useState } from 'react';

// CONTEXT API: 3 steps
// 1) createContext   2) Provider (wrap app in main.jsx)   3) useContext (use anywhere)
const ThemeContext = createContext();

const COLORS = {
  Navy:   ['#0E2240', '#173259'],
  Green:  ['#12392B', '#1E5A44'],
  Maroon: ['#4A1520', '#6E2233']
};

export function ThemeProvider({ children }) {
  const [color, setColor] = useState('Navy');

  // runs on first load and whenever `color` changes
  useEffect(() => {
    document.documentElement.style.setProperty('--navy', COLORS[color][0]);
    document.documentElement.style.setProperty('--navy-2', COLORS[color][1]);
  }, [color]);

  return (
    <ThemeContext.Provider value={{ color, setColor, names: Object.keys(COLORS) }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
