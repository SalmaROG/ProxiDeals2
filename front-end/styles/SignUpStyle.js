import { StyleSheet } from "react-native";

export default StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: "#f8f4f9",
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8f4f9",
  },

  logo: {
    width: 150,
    height: 150,
    resizeMode: "contain",
    borderRadius: 75,
    marginBottom: 30,
    borderWidth: 3,
    borderColor: "#d98f58",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#62397d",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: "#9458a1",
    marginBottom: 30,
    textAlign: "center",
  },

  input: {
    width: "100%",
    height: 55,
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 20,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: "#d9abca",
    fontSize: 16,
    color: "#62397d",
  },

  passwordContainer: {
    width: "100%",
    height: 55,
    backgroundColor: "white",
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: "#d9abca",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: "#62397d",
  },

  eyeIcon: {
    padding: 5,
  },

  roleLabel: {
    alignSelf: "flex-start",
    fontSize: 18,
    fontWeight: "600",
    color: "#62397d",
    marginBottom: 15,
    marginTop: 10,
  },

  roleContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  roleButton: {
    flex: 1,
    height: 100,
    backgroundColor: "white",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#d9abca",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 5,
  },

  roleButtonActive: {
    backgroundColor: "#62397d",
    borderColor: "#62397d",
    shadowColor: "#62397d",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },

  roleText: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "600",
    color: "#62397d",
  },

  roleTextActive: {
    color: "white",
  },

  button: {
    width: "100%",
    backgroundColor: "#62397d",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#62397d",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },

  buttonDisabled: {
    backgroundColor: "#9458a1",
    opacity: 0.6,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  signupContainer: {
    flexDirection: "row",
    marginTop: 30,
    alignItems: "center",
  },

  signupText: {
    color: "#6f374b",
    fontSize: 16,
  },

  signupLink: {
    color: "#d98f58",
    fontSize: 16,
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});