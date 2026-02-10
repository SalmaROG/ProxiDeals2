// hooks/Usedealsmap.js
import { useState, useEffect, useRef } from 'react';
import { Alert } from 'react-native';
import * as Location from 'expo-location';
import MagasinService from '../services/MagasinService';
import CategorieService from '../services/CategorieService';

const PROXIMITY_RADIUS = 20;

export default function useDealsMap(cameraRef, newPromo = null) {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [permissionStatus, setPermissionStatus] = useState(null);
  const [allMagasins, setAllMagasins] = useState([]); 
  const [magasins, setMagasins] = useState([]); 
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [nearbyMagasins, setNearbyMagasins] = useState([]);
  const [nearbyMagasin, setNearbyMagasin] = useState(null);
  const [routeGeometry, setRouteGeometry] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null); 
  const [selectedMagasin, setSelectedMagasin] = useState(null);
  const [showPromoModal, setShowPromoModal] = useState(false);
  
  const locationWatcher = useRef(null);
  const hasInitializedCamera = useRef(false);

  
  useEffect(() => {
    loadMagasins();
    loadCategories();
  }, []);

  
  useEffect(() => {
    if (newPromo?.magasin) {
      console.log(' Ajout promotion en temps réel:', newPromo.titre);
      
      setAllMagasins(prev => {
        const magasinIndex = prev.findIndex(m => m.id === newPromo.magasin.id);
        
        if (magasinIndex !== -1) {
          const updatedMagasins = [...prev];
          updatedMagasins[magasinIndex] = {
            ...updatedMagasins[magasinIndex],
            promotions: [
              ...(updatedMagasins[magasinIndex].promotions || []),
              {
                id: newPromo.id,
                titre: newPromo.titre,
                description: newPromo.description,
                tauxReduction: newPromo.tauxReduction,
                dateDebut: newPromo.dateDebut,
                dateFin: newPromo.dateFin,
                categories: newPromo.categories || [],
              }
            ]
          };
          return updatedMagasins;
        } else {
          return [
            ...prev,
            {
              id: newPromo.magasin.id,
              nom: newPromo.magasin.nom,
              description: newPromo.magasin.description,
              latitude: newPromo.magasin.latitude,
              longitude: newPromo.magasin.longitude,
              promotions: [{
                id: newPromo.id,
                titre: newPromo.titre,
                description: newPromo.description,
                tauxReduction: newPromo.tauxReduction,
                dateDebut: newPromo.dateDebut,
                dateFin: newPromo.dateFin,
                categories: newPromo.categories || [],
              }]
            }
          ];
        }
      });
    }
  }, [newPromo]);

  
  useEffect(() => {
    if (!selectedCategory) {
      setMagasins(allMagasins);
    } else {
      const filtered = allMagasins.filter(magasin => 
        magasin.promotions?.some(promo => 
          promo.categories?.some(cat => cat.id === selectedCategory.id)
        )
      );
      setMagasins(filtered);
      console.log(`Filtré: ${filtered.length} magasins pour catégorie "${selectedCategory.nom}"`);
    }
  }, [selectedCategory, allMagasins]);

  
  useEffect(() => {
    checkLocationPermission();
    
    return () => {
      if (locationWatcher.current) {
        locationWatcher.current.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (location) {
      watchLocation();
    }
  }, [location]);

  const loadMagasins = async () => {
    try {
      console.log('Chargement initial des magasins...');
      const data = await MagasinService.fetchAllMagasinsWithPromotions();
      setAllMagasins(data);
      setMagasins(data);
      console.log(` ${data.length} magasins chargés`);
      
      if (data.length > 0 && cameraRef?.current && !hasInitializedCamera.current && !location) {
        const firstMagasin = data[0];
        cameraRef.current.setCamera({
          centerCoordinate: [firstMagasin.longitude, firstMagasin.latitude],
          zoomLevel: 12,
          animationDuration: 1000,
        });
        hasInitializedCamera.current = true;
      }
    } catch (error) {
      console.error('Erreur chargement magasins:', error);
      Alert.alert('Erreur', 'Impossible de charger les magasins');
    }
  };

  const loadCategories = async () => {
    try {
      const data = await CategorieService.getAllCategories();
      setCategories(data);
      console.log(` ${data.length} catégories chargées`);
    } catch (error) {
      console.error('Erreur chargement catégories:', error);
    }
  };

  const checkLocationPermission = async () => {
    try {
      const { status } = await Location.getForegroundPermissionsAsync();
      setPermissionStatus(status);
      
      if (status === 'granted') {
        getCurrentLocation();
      } else {
        setLoading(false);
      }
    } catch (error) {
      console.error('Error checking permission:', error);
      setLoading(false);
    }
  };

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermissionStatus(status);
      
      if (status === 'granted') {
        setLoading(true);
        getCurrentLocation();
      }
    } catch (error) {
      console.error('Error requesting permission:', error);
    }
  };

  const getCurrentLocation = async () => {
    try {
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setLocation(currentLocation.coords);
      setLoading(false);
      
      if (cameraRef?.current && !hasInitializedCamera.current) {
        cameraRef.current.setCamera({
          centerCoordinate: [currentLocation.coords.longitude, currentLocation.coords.latitude],
          zoomLevel: 14,
          animationDuration: 1000,
        });
        hasInitializedCamera.current = true;
      }
    } catch (error) {
      console.error('Error getting location:', error);
      setLoading(false);
    }
  };

  const watchLocation = async () => {
    try {
      if (locationWatcher.current) {
        locationWatcher.current.remove();
      }

      locationWatcher.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 5,
        },
        (newLocation) => {
          setLocation(newLocation.coords);
          checkProximity(newLocation.coords);
        }
      );
    } catch (error) {
      console.error('Error watching location:', error);
    }
  };

  const checkProximity = async (userLocation) => {
    if (!userLocation) return;

    try {
      const nearby = await MagasinService.fetchNearbyMagasins(userLocation, PROXIMITY_RADIUS);
      
      setNearbyMagasins(nearby);

      if (nearby.length > 0) {
        const closest = nearby[0];
        
        console.log(`Magasin le plus proche: ${closest.nom} à ${closest.distance.toFixed(0)}m`);

        if (!nearbyMagasin || nearbyMagasin.id !== closest.id) {
          setNearbyMagasin(closest);
          setSelectedMagasin(closest);
          
          // Calculer itinéraire et afficher modal
          const route = await calculateRoute(userLocation, closest);
          setShowPromoModal(true);
        }
      } else {
        if (nearbyMagasin) {
          setNearbyMagasin(null);
        }
      }
    } catch (error) {
      console.error('Erreur vérification proximité:', error);
    }
  };

  const calculateRoute = async (userLocation, magasin) => {
    try {
      const route = await MagasinService.fetchRoute(userLocation, magasin);
      if (route?.geometry) {
        setRouteGeometry(route.geometry);
        
        
        setRouteInfo({
          distance: route.distance, // en mètres
          duration: route.duration, // en secondes
        });
        
        return route;
      }
    } catch (error) {
      console.error('Erreur itinéraire:', error);
    }
  };

  const showRouteToMagasin = async (magasin) => {
    if (!location) {
      Alert.alert('Localisation requise', 'Veuillez activer la localisation pour voir l\'itinéraire');
      return;
    }

    setSelectedMagasin(magasin);
    await calculateRoute(location, magasin);

    if (cameraRef?.current) {
      cameraRef.current.fitBounds(
        [location.longitude, location.latitude],
        [magasin.longitude, magasin.latitude],
        [50, 50, 50, 50],
        1000
      );
    }
  };

  const clearSelection = () => {
    setSelectedMagasin(null);
    setRouteGeometry(null);
    setRouteInfo(null);
  };

  const filterByCategory = (category) => {
    setSelectedCategory(category);
  };

  const clearCategoryFilter = () => {
    setSelectedCategory(null);
  };

  return {
    location,
    loading,
    permissionStatus,
    magasins,
    categories,
    selectedCategory,
    nearbyMagasins,
    nearbyMagasin,
    routeGeometry,
    routeInfo, 
    selectedMagasin,
    showPromoModal,
    setShowPromoModal,
    requestLocationPermission,
    showRouteToMagasin,
    clearSelection,
    setSelectedMagasin,
    filterByCategory,
    clearCategoryFilter,
    PROXIMITY_RADIUS,
  };
}