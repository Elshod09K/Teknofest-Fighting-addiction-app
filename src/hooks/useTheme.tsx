import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useColorScheme, ColorSchemeName } from 'react-native';
import { lightTheme, darkTheme, Theme } from '@/theme';

interface ThemeContextType {
  theme: Theme;
  colorScheme: ColorSchemeName;
  setColorScheme: (scheme: ColorSchemeName) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  initialScheme?: ColorSchemeName;
}

export const ThemeProvider = ({ children, initialScheme }: ThemeProviderProps) => {
  const systemColorScheme = useColorScheme();
  const [colorScheme, setColorScheme] = useState<ColorSchemeName>(initialScheme || systemColorScheme || 'light');

  useEffect(() => {
    if (!initialScheme) {
      setColorScheme(systemColorScheme || 'light');
    }
  }, [systemColorScheme, initialScheme]);

  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  const toggleTheme = useCallback(() => {
    setColorScheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleSetColorScheme = useCallback((scheme: ColorSchemeName) => {
    setColorScheme(scheme);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, colorScheme, setColorScheme: handleSetColorScheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeProvider;