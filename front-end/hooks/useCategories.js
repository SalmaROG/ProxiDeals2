import { useState, useEffect } from 'react';
import categorieService from '../services/CategorieService';

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await categorieService.getAllCategories();
      setCategories(data);
      setError(null);
    } catch (err) {
      console.error('Erreur chargement catégories:', err);
      setError(err.message);
      
      
      setCategories([
        { id: '1', nom: 'Électronique' },
        { id: '2', nom: 'Mode' },
        { id: '3', nom: 'Alimentation' },
        { id: '4', nom: 'Maison & Jardin' },
        { id: '5', nom: 'Sport' },
        { id: '6', nom: 'Beauté' },
        { id: '7', nom: 'Livres' },
        { id: '8', nom: 'Jouets' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return {
    categories,
    loading,
    error,
    reload: loadCategories,
  };
};