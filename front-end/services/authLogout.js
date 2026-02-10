import loginApi from "../APIs/loginApi";
import { clearTokens } from "../utils/tokenManager";

export const logoutUser = async (userId) => {
  try {

    const response = await loginApi.post("/auth/logout", { userId });
    
    if (response.data.success) {
      console.log("Logout réussi - Refresh token supprimé de la BDD");
    }
  } catch (error) {
    console.log("Erreur logout backend:", error?.response?.data || error.message);
  } finally {
    await clearTokens();
    console.log("Tokens locaux supprimés");
  }
};