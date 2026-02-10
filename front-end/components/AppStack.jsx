import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DynamicTabs from "./DynamicTabs";


const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen 
        name="MainTabs" 
        component={DynamicTabs} 
        options={{
          headerShown: true,  
          headerShown: false,
        }} 
      />
    </Stack.Navigator>
  );
}