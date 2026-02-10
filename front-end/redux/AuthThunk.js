import { createAsyncThunk } from "@reduxjs/toolkit";
import AuthService from "../services/AuthService";
import { saveTokens } from "../utils/tokenManager";

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const data = await AuthService.login({ email, password });

      if (!data?.access_token) {
        return rejectWithValue("Identifiants invalides");
      }

      await saveTokens(data.access_token, data.refresh_token);

      
      return {
        token: data.access_token,
        refreshToken: data.refresh_token,
        user: data.user  
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Erreur de connexion"
      );
    }
  }
);