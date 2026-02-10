import { useState, useEffect, useCallback, useMemo } from 'react';
import { Alert, Platform } from 'react-native';
import { useSelector } from 'react-redux';
import * as ImagePicker from 'expo-image-picker';
import magasinService from '../services/MagasinService';
import { DEFAULT_LOCATION } from '../config/mapbox';

export const useMagasinForm = () => {
  const userId = useSelector(state => state.auth.user?.id);
  const [magasinNom, setMagasinNom] = useState('');
  const [magasinDescription, setMagasinDescription] = useState('');
  const [telephone, setTelephone] = useState('');
  const [logo, setLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [myMagasins, setMyMagasins] = useState([]);
  const [selectedMagasin, setSelectedMagasin] = useState(null);
  const [latitude, setLatitude] = useState(DEFAULT_LOCATION.latitude);
  const [longitude, setLongitude] = useState(DEFAULT_LOCATION.longitude);

  
  const requestImagePermissions = useCallback(async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission requise',
          'Nous avons besoin d\'accéder à vos photos pour le logo du magasin.'
        );
      }
    }
  }, []);

  
  const pickImage = useCallback(async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const image = result.assets[0];
        
        setLogoPreview(image.uri);
        setLogo({
          uri: image.uri,
          type: image.type || 'image/jpeg',
          name: `logo_${Date.now()}.jpg`,
        });

        console.log('Logo sélectionné:', image.uri);
      }
    } catch (error) {
      console.error('Erreur sélection image:', error);
      Alert.alert('Erreur', 'Impossible de sélectionner l\'image');
    }
  }, []);

  
  const removeLogo = useCallback(() => {
    setLogo(null);
    setLogoPreview(null);
  }, []);

  
  const loadMyMagasins = useCallback(async () => {
    if (!userId) {
      console.warn('userId manquant, impossible de charger les magasins');
      return;
    }

    try {
      setLoading(true);
      console.log('Chargement des magasins pour userId:', userId);
      
      const magasins = await magasinService.getMyMagasins(userId);
      
      console.log('Magasins chargés:', magasins.length);
      setMyMagasins(magasins);
      
      if (magasins.length > 0 && !selectedMagasin) {
        setSelectedMagasin(magasins[0]);
        console.log('Magasin sélectionné:', magasins[0].nom);
      }
    } catch (error) {
      console.error('Erreur chargement magasins:', error);
    } finally {
      setLoading(false);
    }
  }, [userId, selectedMagasin]);

  
  const validateForm = useCallback(() => {
    if (!magasinNom.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer le nom du magasin');
      return false;
    }
    
    if (telephone && telephone.trim()) {
      const phoneRegex = /^[0-9\s\-\+]{10,15}$/;
      if (!phoneRegex.test(telephone.trim())) {
        Alert.alert('Erreur', 'Le numéro de téléphone n\'est pas valide (10-15 chiffres)');
        return false;
      }
    }

    if (!latitude || !longitude) {
      Alert.alert('Erreur', 'Veuillez sélectionner une position sur la carte');
      return false;
    }

    if (latitude === DEFAULT_LOCATION.latitude && longitude === DEFAULT_LOCATION.longitude) {
      Alert.alert(
        'Position par défaut',
        'Veuillez sélectionner l\'emplacement exact de votre magasin sur la carte'
      );
      return false;
    }

    return true;
  }, [magasinNom, telephone, latitude, longitude]);

  
  const resetForm = useCallback(() => {
    setMagasinNom('');
    setMagasinDescription('');
    setTelephone('');
    setLogo(null);
    setLogoPreview(null);
    setLatitude(DEFAULT_LOCATION.latitude);
    setLongitude(DEFAULT_LOCATION.longitude);
  }, []);


  const handleCreateMagasin = useCallback(async () => {
    if (!validateForm()) return false;

    if (!userId) {
      Alert.alert('Erreur', 'User non connecté');
      return false;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      
      formData.append('nom', magasinNom);
      formData.append('description', magasinDescription || '');
      formData.append('telephone', telephone || '');
      formData.append('proposeurId', userId.toString());
      formData.append('latitude', latitude.toString());
      formData.append('longitude', longitude.toString());

      if (logo) {
        const uriParts = logo.uri.split('.');
        const fileType = uriParts[uriParts.length - 1];

        formData.append('logo', {
          uri: logo.uri,
          type: `image/${fileType}`,
          name: logo.name || `logo_${Date.now()}.${fileType}`,
        });
      
        console.log('Logo ajouté au FormData');
      }

      console.log('Création magasin avec FormData:', {
        nom: magasinNom,
        hasLogo: !!logo,
        latitude,
        longitude
      });

      const result = await magasinService.createMagasin(formData);

      console.log('Magasin créé:', result);

      Alert.alert(
        'Succès', 
        `Magasin "${magasinNom}" créé avec succès!\n\nPosition: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
      );
      
      resetForm();
      await loadMyMagasins();
      setSelectedMagasin(result);

      return result;
    } catch (error) {
      console.error('Erreur création magasin:', error);
      
      const errorMessage = error.response?.data?.message || error.message || 'Impossible de créer le magasin';
      Alert.alert('Erreur', errorMessage);
      return false;
    } finally {
      setLoading(false);
    }
  }, [
    validateForm,
    userId,
    magasinNom,
    magasinDescription,
    telephone,
    latitude,
    longitude,
    logo,
    resetForm,
    loadMyMagasins
  ]);

 
  const isFormValid = useMemo(() => {
    return (
      magasinNom.trim() !== '' &&
      latitude !== DEFAULT_LOCATION.latitude &&
      longitude !== DEFAULT_LOCATION.longitude
    );
  }, [magasinNom, latitude, longitude]);


  useEffect(() => {
    let isMounted = true;

    const init = async () => {
      if (userId && isMounted) {
        await loadMyMagasins();
        await requestImagePermissions();
      }
    };

    init();

    
    return () => {
      isMounted = false;
    };
  }, [userId, loadMyMagasins, requestImagePermissions]);

  return {
    magasinNom,
    magasinDescription,
    telephone,
    logo,
    logoPreview,
    latitude,
    longitude,
    loading,
    myMagasins,
    selectedMagasin,
    userId,
    isFormValid,

  
    setMagasinNom,
    setMagasinDescription,
    setTelephone,
    setLatitude,
    setLongitude,
    setSelectedMagasin,

    
    handleCreateMagasin,
    loadMyMagasins,
    resetForm,
    pickImage,
    removeLogo,
  };
};