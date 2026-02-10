import loginApi from '../APIs/loginApi';

const PasswordService = {
  sendResetEmail: async (email) => {
    try {
      const response = await loginApi.post("/auth/forgot-password", { email });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to send reset email";
      throw new Error(message);
    }
  },

  resetPassword: async (token, newPassword) => {
    try {
      const response = await loginApi.post("/auth/reset-password", {
        token,
        password: newPassword,
      });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Failed to reset password";
      throw new Error(message);
    }
  },
};

export default PasswordService;