import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import AuthStack from "./AuthStack";
import AppStack from "./AppStack";
import { Provider, useSelector } from "react-redux";
import store from "../redux/store";

export default function AppNavigation() 
{
    const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
return (
    <Provider store={store}>
      <NavigationContainer>
        {isLoggedIn ? <AppStack /> : <AuthStack />}
        <StatusBar style="auto" />
      </NavigationContainer>
    </Provider>
  );
}