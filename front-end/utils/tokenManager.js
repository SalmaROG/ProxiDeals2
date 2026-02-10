import * as SecureStore from 'expo-secure-store';

// Sauvegarder les deux tokens
export const saveTokens = async (accessToken, refreshToken) => {
  await SecureStore.setItemAsync("access_token", accessToken);
  await SecureStore.setItemAsync("refresh_token", refreshToken);
};

// Récupérer l'access token
export const getAccessToken = async () => {
  return await SecureStore.getItemAsync("access_token");
};

// Récupérer le refresh token
export const getRefreshToken = async () => {
  return await SecureStore.getItemAsync("refresh_token");
};

// Supprimer les tokens (déconnexion)
export const clearTokens = async () => {
  await SecureStore.deleteItemAsync("access_token");
  await SecureStore.deleteItemAsync("refresh_token");
};