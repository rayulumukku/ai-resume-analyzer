"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  THEME_COLORS,
  applyThemeToDocument,
  type ThemeColors,
} from "./colors";

export interface ThemeContextValue {
  colors: ThemeColors;
  setColors: (next: ThemeColors) => void;
  updateColor: <S extends keyof ThemeColors>(
    section: S,
    key: keyof ThemeColors[S],
    value: string
  ) => void;
  resetColors: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  colors: THEME_COLORS,
  setColors: () => {},
  updateColor: () => {},
  resetColors: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [colors, setColorsState] = useState<ThemeColors>(THEME_COLORS);

  useEffect(() => {
    applyThemeToDocument(colors);
  }, [colors]);

  const setColors = useCallback((next: ThemeColors) => {
    applyThemeToDocument(next);
    setColorsState(next);
  }, []);

  const updateColor = useCallback(
    <S extends keyof ThemeColors>(
      section: S,
      key: keyof ThemeColors[S],
      value: string
    ) => {
      setColorsState((prev) => {
        const next: ThemeColors = {
          ...prev,
          [section]: {
            ...prev[section],
            [key]: value,
          },
        };
        applyThemeToDocument(next);
        return next;
      });
    },
    []
  );

  const resetColors = useCallback(() => {
    applyThemeToDocument(THEME_COLORS);
    setColorsState(THEME_COLORS);
  }, []);

  return (
    <ThemeContext.Provider
      value={{ colors, setColors, updateColor, resetColors }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
