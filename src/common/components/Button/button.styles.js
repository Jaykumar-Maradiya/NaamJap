import {StyleSheet} from 'react-native';
import {fontSizes} from '../../../utils/fonts';
import {colors} from '../../../utils/colors';
import {scaleFont, scaleHeight, scaleWidth} from '../../functions/responsive';

export const styles = StyleSheet.create({
  buttonContainer: {
    paddingVertical: scaleHeight(30),
  },
  button: {
    backgroundColor: colors?.appColor,
    padding: scaleWidth(12),
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: scaleFont(fontSizes?.TEXT_19),
    color: colors?.white,
    textAlign: 'center',
  },
  disabledButton: {
    backgroundColor: colors?.lightGray,
  },
  iconAndTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    marginRight: scaleWidth(5),
  },
});
