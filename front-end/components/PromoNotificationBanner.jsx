// components/PromoNotificationBanner.jsx
import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function PromoNotificationBanner({ promo, onPress }) {
  const slideAnim = useRef(new Animated.Value(-150)).current;

  useEffect(() => {
    if (promo) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -150,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [promo]);

  if (!promo) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <TouchableOpacity
        style={styles.content}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="tag-heart" size={32} color="#FF6B6B" />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>Nouvelle promotion !</Text>
          <Text style={styles.magasin} numberOfLines={1}>
            {promo.magasin?.nom}
          </Text>
          <Text style={styles.promo} numberOfLines={1}>
            {promo.titre}
          </Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>-{promo.tauxReduction}%</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 10,
    left: 10,
    right: 10,
    zIndex: 10000,
  },
  content: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  iconContainer: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 3,
  },
  magasin: {
    fontSize: 13,
    color: '#62397d',
    fontWeight: '600',
    marginBottom: 2,
  },
  promo: {
    fontSize: 12,
    color: '#666',
  },
  badge: {
    backgroundColor: '#FF6B6B',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginLeft: 8,
  },
  badgeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});