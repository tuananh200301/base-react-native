import { useAppTheme } from '@/context/ThemeContext';

export function useColorScheme() {
  const { isDarkMode } = useAppTheme();
  return isDarkMode ? 'dark' : 'light';
}
