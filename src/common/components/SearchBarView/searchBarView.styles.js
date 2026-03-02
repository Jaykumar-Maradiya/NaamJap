import { StyleSheet } from 'react-native';
import { colors } from '../../../utils/colors';
import { scaleFont, scaleHeight, scaleWidth } from '../../functions/responsive';
import { fontSizes } from '../../../utils/fonts';

// const styles = StyleSheet.create({
//   container: {
//     paddingHorizontal: scaleWidth(20),
//     paddingVertical: scaleHeight(5),
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   searchInputContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     position: 'relative',
//     width: scaleWidth(225),
//     height: scaleHeight(45),
//     borderColor: colors?.appColor,
//     borderWidth: 1,
//     borderRadius: 10,
//     backgroundColor: colors?.white,
//   },
//   searchBar: {
//     flex: 1,
//     color: colors?.black,
//     paddingHorizontal: scaleWidth(30),
//     paddingVertical:scaleHeight(5),
//     justifyContent:'center',
//     fontSize: scaleFont(fontSizes?.TEXT_14)
//   },
//   picker: {
//     width: scaleWidth(100),
//     height: scaleHeight(45),
//     backgroundColor: colors?.appColor,
//     color: colors?.white,
//   },
//   pickerView: {
//     borderColor: colors?.appColor,
//     overflow: 'hidden',
//     borderRadius: 10,
//     marginRight: scaleWidth(10),
//     height: scaleHeight(45),
//     alignItems:'center',
//     justifyContent:'center'
//   },
//   item: {
//     color: colors?.white,
//     backgroundColor: colors?.appColor,
//     fontSize:scaleFont(fontSizes?.TEXT_14),
//   },
//   searchIcon: {
//     position: 'absolute',
//     left: scaleWidth(3),
//     width: scaleWidth(20),
//     height: scaleHeight(20),
//     tintColor: colors?.appColor,
//   },
//   close1Icon: {
//     position: 'absolute',
//     right: scaleWidth(5),
//     width: scaleWidth(20),
//     height: scaleHeight(20),
//     tintColor: colors?.appColor,
//   },
// });

// export default styles;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: scaleWidth(20), 
    paddingVertical: scaleHeight(5),   
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownContainer: {
    width: scaleWidth(100),   
    marginRight: scaleWidth(10),
  },
  dropdown: {
    borderRadius: scaleWidth(10), 
    borderColor: colors?.white,
    backgroundColor: colors?.appColor,
    alignItems:'center',
    justifyContent:'center',
    objectFit:'contain',
    // height:scaleHeight(45)
  },
  dropDownContainer: {
    borderRadius: scaleWidth(10), 
    borderColor: colors?.white,
    backgroundColor: colors?.appColor,
    justifyContent: 'center',
  },
  dropdownText: {
    color: colors?.white,
    fontSize: scaleFont(fontSizes?.TEXT_13), 
  },
  arrowIcon: {
    tintColor: colors?.white,
  },
  tickIcon: {
    tintColor: colors?.white,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    width: scaleWidth(225),    
    height: scaleHeight(55),  
    borderColor: colors?.appColor,
    borderWidth: 1,
    borderRadius: scaleWidth(10), 
    backgroundColor: colors?.white,
  },
  searchBar: {
    flex: 1,
    color: colors?.black,
    paddingHorizontal: scaleWidth(30), 
    paddingVertical: scaleHeight(5),   
    justifyContent: 'center',
    fontSize: scaleFont(fontSizes?.TEXT_16),
  },
  searchIcon: {
    position: 'absolute',
    left: scaleWidth(3),       
    width: scaleWidth(20),     
    height: scaleHeight(20),   
    tintColor: colors?.appColor,
  },
  close1Icon: {
    position: 'absolute',
    right: scaleWidth(5),      
    width: scaleWidth(20),     
    height: scaleHeight(20),
    tintColor: colors?.appColor,
  },
});

export default styles;

