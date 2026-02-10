import React, { useState, useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Header from "../components/Header";
import { usePromoNotifications } from "../hooks/usePromoNotifications";
import { createStyles } from "../styles/NotificationsStyles";
import { useThemedStyles } from "../hooks/useThemedStyles";

const STORAGE_KEY = '@notifications_history';

export default function Notifications() {
  const [notificationHistory, setNotificationHistory] = useState([]);
  const { newPromo } = usePromoNotifications();
  const styles = useThemedStyles(createStyles);

  
  useEffect(() => {
    loadNotifications();
  }, []);


  useEffect(() => {
    if (newPromo) {
      addNotification({
        id: `${newPromo.id}-${Date.now()}`,
        title: `🎉 ${newPromo.magasin?.nom || 'Nouvelle promotion'}`,
        message: `${newPromo.titre} - ${newPromo.tauxReduction}% de réduction`,
        time: new Date().toISOString(),
        promo: newPromo,
      });
    }
  }, [newPromo]);

  const loadNotifications = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setNotificationHistory(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Erreur chargement notifications:', error);
    }
  };

  const addNotification = async (notification) => {
    try {
      const updated = [notification, ...notificationHistory].slice(0, 50); //Max 50 notifications
      setNotificationHistory(updated);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Erreur sauvegarde notification:', error);
    }
  };

  const clearAll = async () => {
    try {
      setNotificationHistory([]);
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Erreur suppression notifications:', error);
    }
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const diffMs = now - past;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'À l\'instant';
    if (diffMins < 60) return `Il y a ${diffMins} min`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `Il y a ${diffHours}h`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `Il y a ${diffDays}j`;
  };

  const renderNotification = ({ item }) => (
    <TouchableOpacity style={styles.notificationCard}>
      <MaterialCommunityIcons name="tag" size={24} color="#FF6B6B" />
      <View style={styles.notificationContent}>
        <Text style={styles.notificationTitle}>{item.title}</Text>
        <Text style={styles.notificationMessage}>{item.message}</Text>
        <Text style={styles.notificationTime}>{getTimeAgo(item.time)}</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={20} color="#999" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header 
        title="Notifications" 
        showBackButton={false}
        rightIcon="delete-sweep"
        onRightPress={clearAll}
      />
      
      {notificationHistory.length > 0 ? (
        <FlatList
          data={notificationHistory}
          renderItem={renderNotification}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons name="bell-off-outline" size={80} color="#ccc" />
          <Text style={styles.emptyText}>Aucune notification</Text>
          <Text style={styles.emptySubtext}>
            Vous serez notifié des nouvelles promotions
          </Text>
        </View>
      )}
    </View>
  );
}