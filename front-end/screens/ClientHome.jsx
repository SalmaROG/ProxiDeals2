import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import * as Sentry from 'sentry-expo'; 
import Header from "../components/Header";
import DealsMap from "../components/DealsMap";
import { useScreenPerformance } from "../hooks/useScreenPerformance";
import * as Notifications from 'expo-notifications';
import useRegisterPushToken from "../hooks/useRegisterPushToken";
import {useLocationTracking} from "../hooks/useLocationTracking";

export default function ClientHome() {
  const user = useSelector((state) => state.auth.user);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const token = useSelector((state) => state.auth.token); 
  const [expoPushToken, setExpoPushToken] = useState(null);

  useScreenPerformance('ClientHome');
  useLocationTracking(isLoggedIn);

 
  useEffect(() => {
    async function registerForPushNotifications() {
      if (!isLoggedIn || !user) return;

      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.log(' Permission notifications non accordée');
        return;
      }

      const tokenData = await Notifications.getExpoPushTokenAsync();
      setExpoPushToken(tokenData.data);
      console.log('Token Expo généré:', tokenData.data);
    }

    registerForPushNotifications();
  }, [isLoggedIn, user]);

  
  useRegisterPushToken(expoPushToken);

  useEffect(() => {
    if (user) {
      Sentry.Native.setUser({
        id: user.id?.toString(),
        email: user.email,
        role: user.role,
      });

      Sentry.Native.addBreadcrumb({
        category: 'navigation',
        message: 'User entered ClientHome',
        level: 'info',
        data: { role: user.role },
      });
    }
  }, [user]);

  return (
    <View style={styles.container}>
      <Header 
        title="ProxiDeals - Nearby Deals" 
        showBackButton={false}
        rightIcon="filter-variant"
        onRightPress={() => {
          console.log('Filter pressed');
        }}
      />
    
      <DealsMap />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f4f9",
  },
});
