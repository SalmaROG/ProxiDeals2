import { StyleSheet } from "react-native";


export const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface, 
  },
  headerContainer: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: colors.card, 
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary, 
    marginTop: 10,
  },
  section: {
    marginTop: 20,
    backgroundColor: colors.card, 
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textSecondary, 
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border, 
  },
  settingItemTouchable: {
    backgroundColor: colors.card, 
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    alignItems: 'center',
  },
  settingTextContainer: {
    marginLeft: 10,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    color: colors.text, 
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 13,
    color: colors.textSecondary, 
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  footerText: {
    fontSize: 12,
    color: colors.textSecondary, 
  },
});