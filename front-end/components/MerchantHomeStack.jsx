import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MerchantHomeScreen from "../screens/MerchantHome";
import CreatePromotionScreen from "../screens/CreatePromotion";
import EditPromotionScreen from "../screens/EditPromotion";
import Header from "./Header";

const Stack = createNativeStackNavigator();

export default function MerchantHomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#62397d',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="MerchantHomeMain" 
        component={MerchantHomeScreen}
        options={{
          title: 'Mes Promotions',
          header: () => <Header  showBackButton={false}/>,
        }}
      />
      
      <Stack.Screen 
        name="CreatePromotion" 
        component={CreatePromotionScreen}
        options={{
           header: () => <Header title={'Créer une Promotion'} showBackButton={true}/>,
        }}
      />
      
      <Stack.Screen 
        name="EditPromotion" 
        component={EditPromotionScreen}
        options={{
         header: () => <Header title={'Modifier la Promotion'} showBackButton={true}/>,
        }}
      />
    </Stack.Navigator>
  );
}