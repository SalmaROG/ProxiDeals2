import { useState, useEffect, useRef } from 'react';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';


Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export function usePushNotifications() {
  const [expoPushToken, setExpoPushToken] = useState('');
  const [notification, setNotification] = useState(null);
  const [permissionStatus, setPermissionStatus] = useState('undetermined');

  const notificationListener = useRef();
  const responseListener = useRef();

  async function registerForPushNotificationsAsync() {
    let token;

    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    if (Device.isDevice) {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.log('Permission refusée');
        setPermissionStatus('denied');
        return;
      }

      setPermissionStatus('granted');

      token = (
        await Notifications.getExpoPushTokenAsync({
          projectId: 'efb1922a-81ef-41fd-98aa-6f6e0cf4f2f9',
        })
      ).data;

      console.log('Token:', token);
      setExpoPushToken(token);
    } else {
      console.log('Doit utiliser un appareil physique');
    }

    return token;
  }

  // Fonction pour envoyer une notification locale (test)
  async function sendLocalNotification() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Test Local",
        body: 'Notification locale de test',
        data: { data: 'test' },
      },
      trigger: { seconds: 2 },
    });
  }

  useEffect(() => {
   
    notificationListener.current = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log('Notification reçue:', notification);
        setNotification(notification);
      }
    );

   
    responseListener.current = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        console.log('Notification cliquée:', response);
      }
    );

    return () => {
      
      if (notificationListener.current) {
        notificationListener.current.remove();
      }
      if (responseListener.current) {
        responseListener.current.remove();
      }
    };
  }, []);

  return {
    expoPushToken,
    notification,
    permissionStatus,
    registerForPushNotificationsAsync,
    sendLocalNotification,
  };
}