import { View, Text, StyleSheet, FlatList } from "react-native";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Header from "../components/Header";

export default function EditPromotion() {
  return (
    <View style={styles.container}>
      <Header title="Edit Promotion" /> 
      <View style={styles.content}>
        <MaterialCommunityIcons name="pencil" size={100} color="#d98f58" />
        <Text style={styles.title}>Edit Promotion</Text>
        <Text style={styles.subtitle}>This feature is coming soon!</Text>
      </View>
    </View>
  );

}