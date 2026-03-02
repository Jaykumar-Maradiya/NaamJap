import {StyleSheet} from 'react-native';
import { colors } from '../../../utils/colors';
import { scaleFont, scaleHeight, scaleWidth } from '../../functions/responsive';
import { fontSizes, fontWeights } from '../../../utils/fonts';

export const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors?.samiTransparent,
  },
  alertContainer: {
    width: '80%',
    height:scaleHeight(200),
    // padding: scaleWidth(20),
    backgroundColor: colors?.white,
    borderRadius: 10,
    alignItems: 'center',
  },
  titleView:{
    backgroundColor:colors?.appColor,
    width: '100%',
    height:'35%',
    alignItems:'center',
    justifyContent:'center',
    borderTopRightRadius:10,
    borderTopLeftRadius:10
  },
  messageView:{
    marginTop:scaleHeight(20),
    marginBottom:scaleHeight(10),
  },
  title: {
    fontSize: scaleFont(fontSizes?.TEXT_20),
    fontWeight: fontWeights?.BOLD,
    marginBottom: scaleHeight(10),
    color: colors?.white
  },
  message: {
    fontSize: scaleFont(fontSizes?.TEXT_18),
    textAlign: 'center',
    marginBottom: scaleHeight(20),
    color: colors?.black
  },
  buttonContainer: {
    flexDirection: 'row',
    marginBottom:scaleHeight(15),
    marginStart:scaleWidth(15),
    marginEnd:scaleWidth(15)
  },
  confirmButton: {
    backgroundColor: colors?.appColor, 
    paddingVertical: scaleHeight(11),
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
    marginRight:scaleWidth(30)
  },
  cancelButton: {
    backgroundColor: colors?.appColor, 
    paddingVertical:  scaleHeight(11),
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
  },
  buttonText: {
    color: colors?.white,
    fontWeight: 'bold',
  },
  disabledButton: {
    backgroundColor:colors?.lightGray
  }
});
