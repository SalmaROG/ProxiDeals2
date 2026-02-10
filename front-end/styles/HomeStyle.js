import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
  },
  
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(98, 57, 125, 0.7)', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  textContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'rgba(111, 55, 75, 0.8)', 
    borderRadius: 15,
    borderWidth: 3,
    borderColor: '#d98f58',
  },
  
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#d9abca',
    letterSpacing: 4,
    textShadowColor: '#9458a1',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
    marginBottom: 20,
  },
  
  subtitle: {
    fontSize: 18,
    color: '#d98f58',
    fontWeight: '600',
    textAlign: 'center',
    textShadowColor: '#62397d',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});