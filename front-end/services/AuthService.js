import loginApi from '../APIs/loginApi';

const AuthService = {
  login: async ({ email, password }) => {
    const response = await loginApi.post("/auth/login", {
      email,
      password,
    });
    return response.data;
  },
};

export default AuthService;
