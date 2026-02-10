import loginApi from '../APIs/loginApi';

const SignupService = {
  register: async ({ email, password, role }) => {
    try {
      const response = await loginApi.post("/auth/signup", {
        email,
        password,
        role,
      });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Registration failed";
      throw new Error(message);
    }
  },

 
  verifyEmail: async (token) => {
    try {
      const response = await loginApi.post("/auth/verify-email", { token });
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Verification failed";
      throw new Error(message);
    }
  },
};

export default SignupService;