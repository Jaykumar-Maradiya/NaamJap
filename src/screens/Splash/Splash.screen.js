import React, { useEffect } from 'react';
import { View, Image } from 'react-native';
import { styles } from './Splash.styles';
import { icons } from '../../utils/icons';

const SplashScreen = ({ navigation }) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('AppStack');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles?.container}>
      <Image
        source={icons?.shreeGopalLogo}
        style={styles?.image}
        resizeMethod="cover"
      />
    </View>
  );
};

export default SplashScreen;
