import { useEffect } from 'react';
import * as Location from 'expo-location';
import locationService from '../services/LocationService';

export function useLocationTracking(isLoggedIn) {
  useEffect(() => {
    let intervalId = null;

    async function startTracking() {
      if (!isLoggedIn) {
        console.log('Utilisateur non connecté');
        return;
      }

      try {
        // Demander les permissions
        const { status } = await Location.requestForegroundPermissionsAsync();
        
        if (status !== 'granted') {
          console.log('Permission de localisation refusée');
          return;
        }

        console.log('Permission accordée, démarrage du tracking...');

        
        const trackLocation = async () => {
          try {
            
            const position = await Location.getCurrentPositionAsync({
              accuracy: Location.Accuracy.High,
            });

          
            await locationService.sendLocation({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              accuracy: position.coords.accuracy,
              altitude: position.coords.altitude,
              speed: position.coords.speed,
            });

          } catch (error) {
            console.error('Erreur trackLocation:', error.message);
          }
        };

        
        trackLocation();

       
        intervalId = setInterval(trackLocation, 30000);

        console.log('Tracking démarré (toutes les 30s)');

      } catch (error) {
        console.error('Erreur startTracking:', error);
      }
    }

    if (isLoggedIn) {
      startTracking();
    }

   
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
        console.log('Tracking arrêté');
      }
    };
  }, [isLoggedIn]);
}