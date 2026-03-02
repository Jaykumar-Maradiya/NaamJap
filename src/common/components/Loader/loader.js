import React from 'react';
import { View, ActivityIndicator, StyleSheet, Image } from 'react-native';
import { colors } from '../../../utils/colors';
import { icons } from '../../../utils/icons';
import { scaleWidth,scaleHeight } from '../../functions/responsive';

const Loader = ({ visible = false, size = 'large', color = colors?.white }) => {
  if (!visible) return null;

  return (
    <View style={styles?.loaderContainer}>
      <ActivityIndicator size={size} color={color} />
      <Image source={icons?.Advait_logo} style={styles?.image} />
    </View>
  );
};

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: colors?.samiTransparent,
    zIndex: 10,
  },
  image: {
    width: scaleWidth(150),
    height: scaleHeight(30),
    resizeMode: 'contain',
    tintColor:colors?.white,
  },
});

export default Loader;
