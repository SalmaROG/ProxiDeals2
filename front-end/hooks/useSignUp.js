import { useState } from "react";
import { Alert } from "react-native";
import SignupService from "../services/SignupService";

const useSignup = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const signup = async (email, password, role) => {
    setLoading(true);
    setError(null);

    try {
     
      if (!email || !password || !role) {
        throw new Error("All fields are required");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new Error("Invalid email format");
      }

      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters");
      }

     
      await SignupService.register({ email, password, role });

      Alert.alert(
        "Success",
        "Your account has been created successfully"
      );

      return true;

    } catch (error) {
      setError(error.message);
      Alert.alert("Registration Failed", error.message);
      return false;

    } finally {
      setLoading(false);
    }
  };

  return { signup, loading, error };
};

export default useSignup;