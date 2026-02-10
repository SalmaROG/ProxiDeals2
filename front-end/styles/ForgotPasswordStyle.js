import { StyleSheet } from "react-native";

export default StyleSheet.create({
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
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#d98f58",
  },

  lockIcon: {
    marginBottom: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#62397d",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 15,
    color: "#9458a1",
    marginBottom: 30,
    textAlign: "center",
    paddingHorizontal: 20,
    lineHeight: 22,
  },

  input: {
    width: "100%",
    height: 55,
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#d9abca",
    fontSize: 16,
    color: "#62397d",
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

  backToLogin: {
    marginTop: 30,
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },

  backToLoginText: {
    color: "#62397d",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 5,
  },
});