import { StyleSheet } from "react-native";


export const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background, 
  },
  scrollContent: {
    flex: 1,
  },
  welcomeSection: {
    backgroundColor: colors.primary, 
    padding: 20,
  },
  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: "#d9abca",
  },
  mapPreviewSection: {
    margin: 15,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.border, 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mapContainer: {
    height: 250,
  },
  expandMapButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: colors.primary, 
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  expandMapText: {
    color: '#fff',
    marginLeft: 5,
    fontWeight: 'bold',
    fontSize: 12,
  },
  content: {
    padding: 15,
  },
  card: {
    backgroundColor: colors.card, 
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    alignItems: "center",
    borderWidth: 2,
    borderColor: colors.border, 
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text, // ← au lieu de "#62397d"
    marginTop: 10,
  },
  cardSubtitle: {
    fontSize: 14,
    color: colors.textSecondary, // ← au lieu de "#9458a1"
    marginTop: 5,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.background, // ← au lieu de "#fff"
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.primary, // ← au lieu de "#62397d"
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 15,
  },
  closeButton: {
    padding: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  placeholder: {
    width: 44,
  },
});