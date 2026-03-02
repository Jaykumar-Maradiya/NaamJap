import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { icons } from '../../../utils/icons';
import styles from './header.styles';

const Header = ({ title, onBackPress }) => {
  const navigation = useNavigation();

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress(); 
    }
    navigation.goBack(); // Navigate back
  };

  return (
    <View style={styles?.headerContainer}>
      <TouchableOpacity onPress={handleBackPress} style={styles?.backButton}>
        <Image source={icons?.backButton} style={styles?.backIcon} />
      </TouchableOpacity>

      <View style={styles?.titleView}>
        <Text style={styles?.titleText}>{title}</Text>
      </View>
    </View>
  );
};

export default Header;
