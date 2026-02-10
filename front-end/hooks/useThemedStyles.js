import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

export const useThemedStyles = (stylesFn) => {
  const { colors, isDarkMode } = useContext(ThemeContext);
  return stylesFn(colors, isDarkMode);
};