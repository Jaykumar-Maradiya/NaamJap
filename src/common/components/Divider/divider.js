import React from 'react';
import {View, StyleSheet} from 'react-native';
import { colors } from '../../../utils/colors';
import { scaleHeight } from '../../functions/responsive';

const Divider = () => {
  return <View style={styles?.divider} />;
};

const styles = StyleSheet.create({
  divider: {
    height: scaleHeight(1),
    backgroundColor: colors?.lightGray,
    marginVertical: scaleHeight(8),
  },
});

export default Divider;
