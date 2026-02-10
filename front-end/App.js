// App.js
import './sentry.config';
import { View, StyleSheet, LogBox, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Provider, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import store from './redux/store';
import AppNavigation from './components/AppNavigation';
import { ThemeProvider } from './context/ThemeContext';
import PerformanceOverlay from './components/PerformanceOverlay';
import { usePushNotifications } from './hooks/usePushNotification';
import useRegisterPushToken from './hooks/useRegisterPushToken';
import { useLocationTracking } from './hooks/useLocationTracking';

SplashScreen.preventAutoHideAsync();

if (__DEV__) {
  LogBox.ignoreLogs(['Non-serializable values were found in the navigation state']);
}



function AppContent() {
  const [appIsReady, setAppIsReady] = useState(false);
  
  
  const {
    expoPushToken,
    notification,
    permissionStatus,
    registerForPushNotificationsAsync,
  } = usePushNotifications();

  
  useRegisterPushToken(expoPushToken);
 
  
  
 
  useEffect(() => {
    async function prepare() {
      try {
        console.log('Initialisation des notifications...');
        await registerForPushNotificationsAsync();
        console.log('Notifications prêtes');
      } catch (error) {
        console.warn('Erreur notifications:', error);
      } finally {
        setAppIsReady(true);
        await SplashScreen.hideAsync();
      }
    }
    prepare();
  }, []);

  useEffect(() => {
    if (notification) {
      console.log('Notification reçue:', notification);
    }
  }, [notification]);

  if (!appIsReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color="#62397d" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppNavigation />
      {__DEV__ ? <PerformanceOverlay /> : null}
      <StatusBar style="auto" />
    </View>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Provider store={store}>
        <AppContent />
      </Provider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});