import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { registerPushToken } from '../services/NotificationService';

export default function useRegisterPushToken(expoPushToken) {
  const { isLoggedIn, token: jwt } = useSelector((state) => state.auth);

  useEffect(() => {
    async function register() {
      if (isLoggedIn && expoPushToken && jwt) {
        try {
          console.log('Enregistrement du token sur le backend...');
          await registerPushToken(expoPushToken, jwt);
          console.log('Token enregistré sur le backend',expoPushToken);
        } catch (error) {
          console.error('Erreur enregistrement:', error);
        }
      }
    }
    register();
  }, [isLoggedIn, expoPushToken, jwt]);
}
