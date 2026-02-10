import { useState, useRef, useEffect, useContext } from "react";
import { View, Text, TouchableOpacity, Switch, ScrollView, Alert, Animated,} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { createStyles } from "../styles/settingsStyles"; 
import { useThemedStyles } from "../hooks/useThemedStyles"; 
import { ThemeContext } from "../context/ThemeContext"; 
import Header from "../components/Header";

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [locationTracking, setLocationTracking] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);


  const { isDarkMode, toggleTheme, colors } = useContext(ThemeContext);
  
 
  const settingsStyles = useThemedStyles(createStyles);

 
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);


  const AnimatedSettingItem = ({
    icon,
    title,
    subtitle,
    rightComponent,
    delay = 0,
  }) => {
    const itemFade = useRef(new Animated.Value(0)).current;
    const itemSlide = useRef(new Animated.Value(30)).current;

    useEffect(() => {
      Animated.sequence([
        Animated.delay(delay),
        Animated.parallel([
          Animated.timing(itemFade, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.timing(itemSlide, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    }, []);

    return (
      <Animated.View
        style={[
          settingsStyles.settingItem,
          {
            opacity: itemFade,
            transform: [{ translateX: itemSlide }],
          },
        ]}
      >
        <View style={settingsStyles.settingItemLeft}>
          <View style={settingsStyles.iconContainer}>
            <MaterialCommunityIcons 
              name={icon} 
              size={24} 
              color={colors.primary} 
            />
          </View>
          <View>
            <Text style={settingsStyles.settingTitle}>{title}</Text>
            {subtitle && (
              <Text style={settingsStyles.settingSubtitle}>{subtitle}</Text>
            )}
          </View>
        </View>
        {rightComponent}
      </Animated.View>
    );
  };

  // Section animée
  const AnimatedSettingSection = ({ title, children }) => (
    <View style={settingsStyles.section}>
      <Text style={settingsStyles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );

  const handleAbout = () => {
    Alert.alert(
      "À propos",
      "ProxiDeals v1.0.0\n\nApplication de promotions en temps réel\n\n© 2024 ProxiDeals"
    );
  };

  return (
    <ScrollView style={settingsStyles.container}>
      <Header
        title="Settings"
        showBackButton={false}
        backgroundColor={colors.primary} 
      />

      <Animated.View style={{ opacity: fadeAnim }}>
        <AnimatedSettingSection title="Notifications">
          <AnimatedSettingItem
            icon="bell"
            title="Activer les notifications"
            subtitle="Recevoir des alertes"
            rightComponent={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#767577', true: colors.primary }}
                thumbColor={notifications ? '#fff' : '#f4f3f4'}
              />
            }
          />

          <AnimatedSettingItem
            icon="volume-high"
            title="Sons"
            subtitle="Activer les sons"
            rightComponent={
              <Switch 
                value={soundEnabled} 
                onValueChange={setSoundEnabled}
                trackColor={{ false: '#767577', true: colors.primary }}
                thumbColor={soundEnabled ? '#fff' : '#f4f3f4'}
              />
            }
          />
        </AnimatedSettingSection>

        <AnimatedSettingSection title="Localisation">
          <AnimatedSettingItem
            icon="map-marker"
            title="Suivi de position"
            subtitle="Localisation en temps réel"
            rightComponent={
              <Switch
                value={locationTracking}
                onValueChange={setLocationTracking}
                trackColor={{ false: '#767577', true: colors.primary }}
                thumbColor={locationTracking ? '#fff' : '#f4f3f4'}
              />
            }
          />
        </AnimatedSettingSection>

        <AnimatedSettingSection title="Apparence">
          <AnimatedSettingItem
            icon="theme-light-dark"
            title="Mode sombre"
            subtitle={isDarkMode ? "Activé" : "Désactivé"} 
            rightComponent={
              <Switch 
                value={isDarkMode}  
                onValueChange={toggleTheme}  
                trackColor={{ false: '#767577', true: colors.primary }}
                thumbColor={isDarkMode ? '#fff' : '#f4f3f4'}
              />
            }
          />
        </AnimatedSettingSection>

        <AnimatedSettingSection title="Support">
          <TouchableOpacity onPress={handleAbout}>
            <AnimatedSettingItem
              icon="information"
              title="À propos"
              subtitle="Version 1.0.0"
              rightComponent={
                <MaterialCommunityIcons
                  name="chevron-right"
                  size={24}
                  color={colors.textSecondary} 
                />
              }
            />
          </TouchableOpacity>
        </AnimatedSettingSection>

        <View style={settingsStyles.footer}>
          <Text style={settingsStyles.footerText}>
            ProxiDeals © 2024
          </Text>
        </View>
      </Animated.View>
    </ScrollView>
  );
}
