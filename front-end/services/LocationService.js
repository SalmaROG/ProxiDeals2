import loginApi from '../APIs/loginApi';

class LocationService {
  async sendLocation(locationData) {
    try {
      const payload = {
        latitude: locationData.latitude,
        longitude: locationData.longitude,
        accuracy: locationData.accuracy,
        altitude: locationData.altitude,
        speed: locationData.speed,
        timestamp: new Date().toISOString(),
      };

      console.log('Envoi position:', {
        lat: payload.latitude.toFixed(6),
        lng: payload.longitude.toFixed(6),
        accuracy: payload.accuracy?.toFixed(1) + 'm',
      });

      const response = await loginApi.post('/tracking/location', payload);

      console.log('Position envoyée avec succès');
      return response.data;

    } catch (error) {
      console.error('Erreur sendLocation:', error.message);
      throw error;
    }
  }
}

export default new LocationService();