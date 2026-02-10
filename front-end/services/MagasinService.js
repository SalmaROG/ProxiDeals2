import loginApi from '../APIs/loginApi';
import { MAPBOX_TOKEN } from "../config/mapbox";
import * as Sentry from 'sentry-expo';

class MagasinService {
  async createMagasin(magasinData) {
    try {
      const isFormData = magasinData instanceof FormData;

      const response = await loginApi.post('/magasins', magasinData, {
        headers: {
          'Content-Type': isFormData
            ? 'multipart/form-data'
            : 'application/json',
        },
        ...(isFormData && {
          transformRequest: (data) => data,
        }),
      });

      return response.data;
    } catch (error) {
      console.error('Erreur createMagasin:', error.response?.data);
      throw error;
    }
  }

  async getAllMagasins() {
    try {
      const response = await loginApi.get('/magasins');
      return response.data;
    } catch (error) {
      console.error('Erreur getAllMagasins:', error.response?.data);
      throw error;
    }
  }

  async getMyMagasins(userId) {
    try {
      const response = await loginApi.get(`/magasins/user/${userId}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) return [];
      throw error;
    }
  }

  async getMagasinById(id) {
    try {
      const response = await loginApi.get(`/magasins/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async updateMagasin(id, magasinData) {
    try {
      const isFormData = magasinData instanceof FormData;

      const response = await loginApi.put(`/magasins/${id}`, magasinData, {
        headers: {
          'Content-Type': isFormData
            ? 'multipart/form-data'
            : 'application/json',
        },
        ...(isFormData && {
          transformRequest: (data) => data,
        }),
      });

      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async deleteMagasin(id) {
    try {
      const response = await loginApi.delete(`/magasins/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getMagasinPromotions(magasinId) {
    try {
      const response = await loginApi.get(
        `/magasins/${magasinId}/promotions`
      );
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async fetchAllMagasinsWithPromotions() {
    try {
      const response = await loginApi.get(
        '/magasins/with-promotions'
      );
      return response.data;
    } catch (error) {
      console.error('Erreur fetchAllMagasinsWithPromotions', error);
      throw error;
    }
  }

  
  async fetchNearbyMagasins(userLocation, maxDistance = 5000) {
    try {
      const response = await loginApi.get(
        '/magasins/nearby-with-distance',
        {
          params: {
            longitude: userLocation.longitude,
            latitude: userLocation.latitude,
            maxDistance,
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error('Erreur fetchNearbyMagasins', error);
      throw error;
    }
  }

 
  async fetchRoute(userLocation, magasin) {
    try {
      const url = `https://api.mapbox.com/directions/v5/mapbox/walking/${userLocation.longitude},${userLocation.latitude};${magasin.longitude},${magasin.latitude}?geometries=geojson&access_token=${MAPBOX_TOKEN}`;

      const response = await fetch(url);
      const data = await response.json();

      return data.routes?.[0] || null;
    } catch (error) {
      Sentry.Native.captureException(error, {
        tags: { error_type: 'route_calculation_failed' },
      });
      throw error;
    }
  }
}

export default new MagasinService();
