import loginApi from '../APIs/loginApi';

class PromotionService {
  async createPromotion(promotionData) {
    const response = await loginApi.post('/promotions', promotionData);
    return response.data;
  }

  async getAllPromotions() {
    const response = await loginApi.get('/promotions');
    return response.data;
  }

 
  async getMyPromotions(userId) {
    const response = await loginApi.get(`/promotions/user/${userId}`);
    return response.data;
  }

  
  async getPromotionById(id) {
    const response = await loginApi.get(`/promotions/${id}`);
    return response.data;
  }

 
  async updatePromotion(id, promotionData) {
    const response = await loginApi.put(`/promotions/${id}`, promotionData);
    return response.data;
  }


  async deletePromotion(id) {
    const response = await loginApi.delete(`/promotions/${id}`);
    return response.data;
  }

 
  async getNearbyPromotions(latitude, longitude, radius = 500) {
    const response = await loginApi.get('/promotions/nearby', {
      params: { lat: latitude, lng: longitude, radius }
    });
    return response.data;
  }

 
  async getActivePromotions() {
    const response = await loginApi.get('/promotions', {
      params: { isActive: true }
    });
    return response.data;
  }
}

export default new PromotionService();