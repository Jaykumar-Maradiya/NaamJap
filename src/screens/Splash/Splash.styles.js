import {StyleSheet} from 'react-native';
import { colors } from '../../utils/colors';
import { scaleHeight, scaleWidth } from '../../common/functions/responsive';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: scaleWidth(320),
    height: scaleHeight(300),
    color: colors?.black,
    resizeMode: 'cover'
  },
});
