import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useSelector } from "react-redux";
import { Platform } from "react-native";

import ClientHome from "../screens/ClientHome";
import MerchantHomeStack from "./MerchantHomeStack"; 
import Profile from "../screens/Profile";
import Notifications from "../screens/Notifications";
import Settings from "../screens/Settings";

const Tab = createBottomTabNavigator();

const tabsConfig = {
  client: [
    {
      name: "Home",
      component: ClientHome,
      icon: "home",
      label: "Home",
    },
    {
      name: "Notifications",
      component: Notifications,
      icon: "bell",
      label: "Notifications",
    },
    {
      name: "Profile",
      component: Profile,
      icon: "account",
      label: "Profile",
    },
    {
      name: "Settings",
      component: Settings,
      icon: "cog",
      label: "Settings",
    },
  ],

  merchant: [
    {
      name: "Home",
      component: MerchantHomeStack, 
      icon: "storefront",
      label: "Home",
    },
    {
      name: "Profile",
      component: Profile,
      icon: "account",
      label: "Profile",
    },
    {
      name: "Settings",
      component: Settings,
      icon: "cog",
      label: "Settings",
    },
  ],
};

export default function DynamicTabs() {
  const user = useSelector((state) => state.auth.user);
  const userRole = user?.role || "client";

  const tabs = tabsConfig[userRole] || tabsConfig.client;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,

        tabBarStyle: {
          height: Platform.OS === "android" ? 80 : 80,
          paddingBottom: 6,
          paddingTop: 6,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 4,
        },

        tabBarActiveTintColor: "#62397d",
        tabBarInactiveTintColor: "#999",

        animationEnabled: false,
      }}
    >
      {tabs.map((tab) => (
        <Tab.Screen
          key={tab.name}
          name={tab.name}
          component={tab.component}
          options={{
            tabBarLabel: tab.label,
            tabBarIcon: ({ color, focused }) => (
              <MaterialCommunityIcons
                name={tab.icon}
                size={focused ? 26 : 22}
                color={color}
              />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}
