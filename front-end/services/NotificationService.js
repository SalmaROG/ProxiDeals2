import loginApi from '../APIs/loginApi';

export async function registerPushToken(expoPushToken, jwt) {
  try {
    console.log('JWT envoyé:', jwt);
    const response = await loginApi.post(
      '/notifications/register-token',
      { expoPushToken },
      { headers: { Authorization: `Bearer ${jwt}` } }
    );
    return response.data;
  } catch (error) {
    console.error('Error registering push token:', error);
    throw error;
  }
}

