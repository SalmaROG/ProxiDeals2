import { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

//Créer le contexte
export const ThemeContext = createContext();

//Provider du contexte
export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  //Charger la préférence au démarrage
  useEffect(() => {
    loadThemePreference();
  }, []);

  //Charger la préférence depuis AsyncStorage
  const loadThemePreference = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('theme');
      if (savedTheme !== null) {
        setIsDarkMode(savedTheme === 'dark');
      }
    } catch (error) {
      console.error('Error loading theme preference:', error);
    }
  };

  //Sauvegarder la préférence dans AsyncStorage
  const saveThemePreference = async (theme) => {
    try {
      await AsyncStorage.setItem('theme', theme);
    } catch (error) {
      console.error('Error saving theme preference:', error);
    }
  };

  //Toggle le thème
  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    saveThemePreference(newTheme ? 'dark' : 'light');
  };

  //Couleurs du thème
  const colors = isDarkMode ? {
    // Dark mode colors
    background: '#121212',
    surface: '#1E1E1E',
    primary: '#BB86FC',
    secondary: '#03DAC6',
    text: '#FFFFFF',
    textSecondary: '#B3B3B3',
    border: '#333333',
    card: '#2C2C2C',
    error: '#CF6679',
    success: '#4CAF50',
  } : {
    // Light mode colors
    background: '#FFFFFF',
    surface: '#F5F5F5',
    primary: '#62397d',
    secondary: '#4f86c6',
    text: '#000000',
    textSecondary: '#666666',
    border: '#E0E0E0',
    card: '#FFFFFF',
    error: '#B00020',
    success: '#4CAF50',
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};