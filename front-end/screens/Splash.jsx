import { useState, useEffect, useRef } from "react";
import { View, Text, ImageBackground, Animated } from "react-native";
import styles from "../styles/SplashScreenStyle";

function Splash({ navigation }) {
  const [text, setText] = useState("");
  const fullText = "ProxiDeals";
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const subtitleFade = useRef(new Animated.Value(0)).current;

  useEffect(() => 
  {
    let currentIndex = 0;
    
    const typingInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setText(fullText.substring(0, currentIndex + 1));
        currentIndex += 1;
      } else {
        clearInterval(typingInterval);
        
        Animated.timing(subtitleFade, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }).start();

        setTimeout(() => {
          navigation.navigate("Auth");
        }, 1500);
      }
    }, 200);

    return () => clearInterval(typingInterval);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../assets/ImageLogo.jpeg')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <View style={styles.textContainer}>
            <Text style={styles.title}>{text}</Text>
            {text === fullText && (
              <Animated.Text style={[styles.subtitle, { opacity: subtitleFade }]}>
                Your gateway to exclusive deals!
              </Animated.Text>
            )}
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

export default Splash;