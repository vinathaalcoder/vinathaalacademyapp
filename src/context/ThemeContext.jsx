import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  // Vinathaal Academy relies heavily on its dark mode space theme,
  // so we enforce dark mode as the default and only theme.
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Ensuring the root element has dark class for tailwind
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
