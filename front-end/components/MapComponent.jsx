// components/MapComponent.jsx - VERSION SIMPLIFIÉE (Coordonnées uniquement)
import React, { useState, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, ActivityIndicator, Alert } from 'react-native';
import Mapbox from '@rnmapbox/maps';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { MAPBOX_TOKEN, DEFAULT_LOCATION } from '../config/mapbox';


Mapbox.setAccessToken(MAPBOX_TOKEN);

const MapComponent = ({ 
  latitude = DEFAULT_LOCATION.latitude, 
  longitude = DEFAULT_LOCATION.longitude, 
  onLocationChange,
  editable = true
}) => {
  const cameraRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [markerPosition, setMarkerPosition] = useState([longitude, latitude]);
  const [currentCoords, setCurrentCoords] = useState({ latitude, longitude });

 
  const getUserLocation = async () => {
    try {
      setIsLoading(true);
      
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'Permission refusée',
          'Nous avons besoin de votre localisation pour placer votre magasin sur la carte.'
        );
        setIsLoading(false);
        return;
      }

      // Obtenir la position
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
        timeout: 10000,
      });

      const newPosition = [location.coords.longitude, location.coords.latitude];
      setMarkerPosition(newPosition);
      setCurrentCoords({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude
      });

      // Animer vers la nouvelle position
      if (cameraRef.current) {
        cameraRef.current.setCamera({
          centerCoordinate: newPosition,
          zoomLevel: 15,
          animationDuration: 1000,
        });
      }

      // Callback avec les coordonnées
      if (onLocationChange) {
        onLocationChange({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude
        });
      }

      console.log('Position enregistrée:', {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude
      });

    } catch (error) {
      console.error('Erreur géolocalisation:', error);
      Alert.alert(
        'Erreur',
        'Impossible d\'obtenir votre position. Vérifiez que le GPS est activé.'
      );
    } finally {
      setIsLoading(false);
    }
  };

 
  const handleMapPress = (feature) => {
    if (!editable) return;

    const coords = feature.geometry.coordinates;
    setMarkerPosition(coords);
    setCurrentCoords({
      latitude: coords[1],
      longitude: coords[0]
    });
    
   
    if (onLocationChange) {
      onLocationChange({
        latitude: coords[1],
        longitude: coords[0]
      });
    }

    console.log('Position sélectionnée:', {
      latitude: coords[1],
      longitude: coords[0]
    });
  };

  
  const handleMarkerDragEnd = (feature) => {
    const coords = feature.geometry.coordinates;
    setMarkerPosition(coords);
    setCurrentCoords({
      latitude: coords[1],
      longitude: coords[0]
    });
    
    // Callback avec les coordonnées
    if (onLocationChange) {
      onLocationChange({
        latitude: coords[1],
        longitude: coords[0]
      });
    }

    console.log('Position déplacée:', {
      latitude: coords[1],
      longitude: coords[0]
    });
  };

  return (
    <View style={styles.container}>
      <Mapbox.MapView
        style={styles.map}
        styleURL={Mapbox.StyleURL.Street}
        onPress={handleMapPress}
        compassEnabled={true}
        logoEnabled={false}
        attributionEnabled={false}
      >
      
        <Mapbox.Camera
          ref={cameraRef}
          zoomLevel={14}
          centerCoordinate={markerPosition}
          animationMode="flyTo"
          animationDuration={1000}
        />

  
        <Mapbox.UserLocation
          visible={true}
          showsUserHeadingIndicator={true}
          androidRenderMode="compass"
        />

       
        <Mapbox.PointAnnotation
          id="magasin-marker"
          coordinate={markerPosition}
          draggable={editable}
          onDragEnd={handleMarkerDragEnd}
        >
          <View style={styles.markerContainer}>
            <View style={styles.markerPin}>
              <Ionicons name="storefront" size={24} color="#fff" />
            </View>
            <View style={styles.markerShadow} />
          </View>
        </Mapbox.PointAnnotation>
      </Mapbox.MapView>

     
      <TouchableOpacity 
        style={styles.locationButton}
        onPress={getUserLocation}
        disabled={isLoading}
        activeOpacity={0.7}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <Ionicons name="navigate" size={24} color="#fff" />
        )}
      </TouchableOpacity>

     
      {editable && (
        <View style={styles.infoBox}>
          <Ionicons name="location" size={20} color="#62397d" />
          <Text style={styles.infoText} numberOfLines={2}>
            {currentCoords.latitude.toFixed(6)}, {currentCoords.longitude.toFixed(6)}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 300,
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    backgroundColor: '#f9fafb',
  },
  map: {
    flex: 1,
  },
  markerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerPin: {
    width: 50,
    height: 50,
    backgroundColor: '#62397d',
    borderRadius: 25,
    borderWidth: 3,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  markerShadow: {
    width: 20,
    height: 20,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 10,
    marginTop: 5,
  },
  locationButton: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: '#3b82f6',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  infoBox: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    backgroundColor: '#ede9fe',
    padding: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: '#62397d',
    fontWeight: '600',
    lineHeight: 16,
  },
});

export default MapComponent;