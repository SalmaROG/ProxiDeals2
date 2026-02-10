import { Alert } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/AuthThunk";

export default function useAuth() {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  const login = async (email, password) => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs");
      return;
    }

    const result = await dispatch(
      loginUser({ email: email.trim(), password: password.trim() })
    );

    if (loginUser.fulfilled.match(result)) {
      Alert.alert("Succès", "Connexion réussie !");
      console.log("JWT envoyé:", result.payload.token);
    } else {
      Alert.alert("Erreur", result.payload || "Échec de la connexion");
    }
  };

  return { login, loading };
}
