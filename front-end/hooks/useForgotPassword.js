import { useState } from "react";
import { Alert } from "react-native";
import PasswordService from "../services/PasswordService";

const useForgotPassword = () => {
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const sendResetEmail = async (email) => {
    setLoading(true);
    setEmailSent(false);

    try {
      if (!email) {
        throw new Error("Please enter your email address");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new Error("Please enter a valid email address");
      }

     
      await PasswordService.sendResetEmail(email);

      setEmailSent(true);
      
      Alert.alert(
        "Email Sent!",
        `A password reset link has been sent to ${email}. Please check your inbox and spam folder.`,
        [{ text: "OK" }]
      );

      return true;

    } catch (error) {
      setEmailSent(false);
      Alert.alert("Error", error.message);
      console.error("Password reset error:", error);
      return false;

    } finally {
      setLoading(false);
    }
  };

  const resetState = () => {
    setEmailSent(false);
    setLoading(false);
  };

  return { 
    sendResetEmail, 
    loading, 
    emailSent,
    resetState 
  };
};

export default useForgotPassword;