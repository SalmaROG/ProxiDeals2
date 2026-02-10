import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { API_CONFIG } from '../config/app.config';

let socket = null;

export const usePromoNotifications = () => {
  const [newPromo, setNewPromo] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!socket) {
      console.log('Tentative de connexion WebSocket à:', API_CONFIG.baseURL);
      
      socket = io(API_CONFIG.baseURL, {
        transports: ['websocket'],
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 5,
      });

      socket.on('connect', () => {
        console.log('WebSocket connecté - ID:', socket.id);
        setIsConnected(true);
      });

      socket.on('disconnect', (reason) => {
        console.log('WebSocket déconnecté - Raison:', reason);
        setIsConnected(false);
      });

      socket.on('connect_error', (error) => {
        console.error('Erreur de connexion WebSocket:', error.message);
        setIsConnected(false);
      });
    }

    socket.on('promo:new', (promo) => {
      console.log('Nouvelle promotion reçue:', promo);
      setNewPromo(promo);

      setTimeout(() => {
        setNewPromo(null);
      }, 7000);
    });


    return () => {
      if (socket) {
        socket.off('promo:new');
      }
    };
  }, []);

  return { newPromo, isConnected };
};