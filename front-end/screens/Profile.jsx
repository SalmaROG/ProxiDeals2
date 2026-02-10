import {View,Text,StyleSheet,TouchableOpacity,ScrollView,Alert} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import Header from "../components/Header";
import * as SecureStore from "expo-secure-store";
import { useNavigation } from "@react-navigation/native";

export default function Profile() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            try {
              await SecureStore.deleteItemAsync("token");
              await SecureStore.deleteItemAsync("user");

              dispatch(logout());

              
            } catch (err) {
              console.log(err);
            }
          },
        },
      ]
    );
  };

  const getRoleDisplay = (role) => {
    switch (role) {
      case "client":
        return "Client";
      case "merchant":
        return "Merchant";
      case "admin":
        return "Administrator";
      default:
        return "User";
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case "merchant":
        return "storefront";
      case "admin":
        return "shield-account";
      default:
        return "account";
    }
  };

  return (
    <View style={styles.container}>
      <Header
        title="My Profile"
        showBackButton={false}
        rightIcon="cog"
        onRightPress={() => console.log("Settings pressed")}
      />

      <ScrollView style={styles.scrollContent}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <MaterialCommunityIcons
              name={getRoleIcon(user?.role)}
              size={80}
              color="#fff"
            />
          </View>

          <Text style={styles.email}>{user?.email}</Text>

          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>
              {getRoleDisplay(user?.role)}
            </Text>
          </View>
        </View>

        <View style={styles.content}>
          <TouchableOpacity style={styles.menuItem}>
            <MaterialCommunityIcons name="account-edit" size={24} color="#62397d" />
            <Text style={styles.menuText}>Edit Profile</Text>
            <MaterialCommunityIcons name="chevron-right" size={24} color="#9458a1" />
          </TouchableOpacity>

          {user?.role === "merchant" && (
            <TouchableOpacity style={styles.menuItem}>
              <MaterialCommunityIcons name="store-edit" size={24} color="#62397d" />
              <Text style={styles.menuText}>Business Information</Text>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#9458a1" />
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.menuItem}>
            <MaterialCommunityIcons name="history" size={24} color="#62397d" />
            <Text style={styles.menuText}>Activity History</Text>
            <MaterialCommunityIcons name="chevron-right" size={24} color="#9458a1" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <MaterialCommunityIcons name="help-circle" size={24} color="#62397d" />
            <Text style={styles.menuText}>Help & Support</Text>
            <MaterialCommunityIcons name="chevron-right" size={24} color="#9458a1" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, styles.logoutButton]}
            onPress={handleLogout}
          >
            <MaterialCommunityIcons name="logout" size={24} color="#d98f58" />
            <Text style={[styles.menuText, styles.logoutText]}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f4f9",
  },
  scrollContent: {
    flex: 1,
  },
  profileHeader: {
    backgroundColor: "#62397d",
    padding: 30,
    alignItems: "center",
  },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#9458a1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    borderWidth: 4,
    borderColor: "#d9abca",
  },
  email: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
    marginBottom: 10,
  },
  roleBadge: {
    backgroundColor: "#d98f58",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  roleText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  content: {
    padding: 15,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 18,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#d9abca",
  },
  menuText: {
    flex: 1,
    fontSize: 16,
    color: "#62397d",
    marginLeft: 15,
    fontWeight: "600",
  },
  logoutButton: {
    marginTop: 20,
    borderColor: "#d98f58",
  },
  logoutText: {
    color: "#d98f58",
  },
});
