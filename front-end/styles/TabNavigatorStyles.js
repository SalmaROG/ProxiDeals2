import { Platform } from 'react-native';

export const tabNavigatorStyles = {
  screenOptions: {
    tabBarStyle: {
      backgroundColor: '#fff',
      borderTopWidth: 1,
      borderTopColor: '#e0e0e0',
      height: Platform.OS === 'android' ? 65 : 60,
      paddingBottom: Platform.OS === 'android' ? 10 : 8,
      paddingTop: Platform.OS === 'android' ? 10 : 8,
      elevation: 8, 
      shadowColor: '#000',
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    tabBarActiveTintColor: '#62397d',
    tabBarInactiveTintColor: '#8e8e8e',
    tabBarLabelStyle: {
      fontSize: 11,
      fontWeight: '600',
      marginTop: Platform.OS === 'android' ? 2 : 0, 
    },
    tabBarIconStyle: {
      marginTop: Platform.OS === 'android' ? 4 : 0,
    },
    headerShown: true,
    headerStyle: {
      backgroundColor: '#62397d',
      elevation: 4, 
    },
    headerTintColor: '#fff',
    headerTitleStyle: {
      fontWeight: 'bold',
      fontSize: 18,
    },
  },
};