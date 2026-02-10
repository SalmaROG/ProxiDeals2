import loginApi from '../APIs/loginApi';

class CategorieService {
  async getAllCategories() {
    const response = await loginApi.get('/categories');
    return response.data;
  }

  async getCategorieById(id) {
    const response = await loginApi.get(`/categories/${id}`);
    return response.data;
  }

  async createCategorie(categorieData) {
    const response = await loginApi.post('/categories', categorieData);
    return response.data;
  }


  async updateCategorie(id, categorieData) {
    const response = await loginApi.put(`/categories/${id}`, categorieData);
    return response.data;
  }


  async deleteCategorie(id) {
    const response = await loginApi.delete(`/categories/${id}`);
    return response.data;
  }
}

export default new CategorieService();