// src/hooks/usePromotionForm.js
import { useState } from 'react';
import { Alert } from 'react-native';
import promotionService from '../services/PromotionService';

export const usePromotionForm = (navigation) => {

  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');
  const [tauxReduction, setTauxReduction] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    if (!titre || !description || !dateDebut || !dateFin || !tauxReduction) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return false;
    }

    if (selectedCategories.length === 0) {
      Alert.alert('Erreur', 'Veuillez sélectionner au moins une catégorie');
      return false;
    }

    const tauxNum = parseFloat(tauxReduction);
    if (isNaN(tauxNum) || tauxNum <= 0 || tauxNum > 100) {
      Alert.alert('Erreur', 'Le taux de réduction doit être entre 0 et 100');
      return false;
    }

    return true;
  };


  const toggleCategory = (categoryId) => {
    if (selectedCategories.includes(categoryId)) {
      setSelectedCategories(selectedCategories.filter(id => id !== categoryId));
    } else {
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  };

 
  const handleCreatePromotion = async (magasinId) => {
    if (!validateForm()) return;

    if (!magasinId) {
      Alert.alert('Erreur', 'Veuillez d\'abord créer un magasin');
      return;
    }

    setLoading(true);

    try {
      const promotionData = {
        titre,
        description,
        dateDebut,
        dateFin,
        isActive: true,
        tauxReduction: parseFloat(tauxReduction),
        magasinId,
        categories: selectedCategories,
      };

     
      const result = await promotionService.createPromotion(promotionData);

      Alert.alert('Succès', 'Promotion créée avec succès!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);

      
      resetForm();

      return result;
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Impossible de créer la promotion';
      Alert.alert('Erreur', errorMessage);
      console.error('Erreur création promotion:', error);
    } finally {
      setLoading(false);
    }
  };

  
  const resetForm = () => {
    setTitre('');
    setDescription('');
    setDateDebut('');
    setDateFin('');
    setTauxReduction('');
    setSelectedCategories([]);
  };

  return {
  
    titre,
    description,
    dateDebut,
    dateFin,
    tauxReduction,
    selectedCategories,
    loading,

    
    setTitre,
    setDescription,
    setDateDebut,
    setDateFin,
    setTauxReduction,
    
   
    toggleCategory,
    handleCreatePromotion,
    resetForm,
  };
};