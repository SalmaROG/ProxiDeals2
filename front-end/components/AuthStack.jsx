import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Auth from '../screens/Auth';
import Home from '../screens/Splash';
import SignUp from '../screens/SignUp';
import ForgotPassword from '../screens/ForgotPassword';
import Header from "./Header";

const Stack = createNativeStackNavigator();

export default function AuthStack() {  
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Splash" 
        component={Home}
        options={{ headerShown: false }}
      />
      
      <Stack.Screen 
        name="Auth" 
        component={Auth}
        options={{ headerShown: false }}
      />
      
      <Stack.Screen 
        name="SignUp" 
        component={SignUp}
        options={{
          header: () => <Header title="Create Account"  showBackButton={true} />
        }}
      />
      
      <Stack.Screen 
        name="ForgotPassword" 
        component={ForgotPassword}
        options={{
          header: () => <Header title="Reset Password" />
        }}
      />
    </Stack.Navigator>
  );
}