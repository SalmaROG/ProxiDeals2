import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import promotionService from '../services/PromotionService'; 

export const useMyPromotions = () => {
  const userId = useSelector(state => state.auth.user?.id);
  
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (userId) {
      loadPromotions();
    }
  }, [userId]);

  const loadPromotions = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      console.log('Chargement des promotions pour userId:', userId);
      
      const data = await promotionService.getMyPromotions(userId);
      
      console.log('Promotions chargées:', data.length);
      setPromotions(data);
    } catch (error) {
      console.error('Erreur chargement promotions:', error);
      setPromotions([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadPromotions();
  };

  const deletePromotion = async (id) => {
    try {
      await promotionService.deletePromotion(id);
      console.log('Promotion supprimée:', id);
      
      // Retirer de la liste locale
      setPromotions(prev => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error('Erreur suppression promotion:', error);
      throw error;
    }
  };

  const togglePromotion = async (id, isActive) => {
    try {
      await promotionService.togglePromotion(id, isActive);
      console.log('Promotion basculée:', id, isActive);
   
      setPromotions(prev => 
        prev.map(p => 
          p.id === id ? { ...p, isActive } : p
        )
      );
    } catch (error) {
      console.error('Erreur toggle promotion:', error);
      throw error;
    }
  };

  return {
    promotions,
    loading,
    refreshing,
    loadPromotions,
    handleRefresh,
    deletePromotion,
    togglePromotion, 
  };
};