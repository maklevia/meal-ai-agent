import { useCallback, useState } from 'react';
import { DARK_CLASS, THEME_STORAGE_KEY, Theme } from 'src/lib/constants';

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() =>
    document.documentElement.classList.contains(DARK_CLASS)
      ? Theme.Dark
      : Theme.Light,
  );

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    document.documentElement.classList.toggle(DARK_CLASS, t === Theme.Dark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, t);
    } catch {}
  }, []);

  const toggle = useCallback(
    () => setTheme(theme === Theme.Dark ? Theme.Light : Theme.Dark),
    [theme, setTheme],
  );

  return { theme, setTheme, toggle };
}
