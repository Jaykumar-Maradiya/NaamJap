import { StyleSheet } from 'react-native';
import { colors } from '../../../utils/colors';
import { scaleFont,scaleHeight,scaleWidth } from '../../functions/responsive';
import { fontSizes } from '../../../utils/fonts';

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors?.appColor,
    height: scaleHeight(65),
    borderBottomLeftRadius: 40,
    paddingHorizontal: scaleWidth(15),
  },
  backButton: {
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingRight: scaleWidth(10),
  },
  backIcon: {
    height: scaleHeight(25),
    width: scaleWidth(25),
    tintColor: colors?.white,
    resizeMode: 'contain',
  },
  titleView: {
    flex: 1, 
    alignItems: 'center', 
  },
  titleText: {
    fontSize: scaleFont(fontSizes?.H4),
    color: colors?.white,
  },
});

export default styles;
