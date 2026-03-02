import {StyleSheet} from 'react-native';
import { colors } from '../../utils/colors';
import { scaleHeight, scaleWidth ,scaleFont } from '../../common/functions/responsive';
import { fontSizes, fontWeights } from '../../utils/fonts';

const styles = StyleSheet.create({
  headerContainer: {
    // flex: 1,
    backgroundColor:colors?.appColor,
    borderBottomLeftRadius:30,
    height:scaleHeight(280)
  },
  designView:{
    color:colors.lightGray,
    // alignItems:'center',
    justifyContent:'space-between',
    flexDirection:'row',
    padding:scaleWidth(30),
    paddingTop:scaleHeight(40),
  },
  b2bView:{
    alignItems:'flex-start',
    // paddingTop:scaleHeight(5)
  },
  b2bText:{
    color:colors?.white,
    fontSize:scaleWidth(fontSizes?.TEXT_20),
    fontWeight:fontWeights?.SEMIBOLD
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: scaleHeight(30), 
  },
  ProfileView:{
    // justifyContent:'center',
    // alignItems:'center'
  },
  userProfileIcon:{
    height:scaleHeight(30),
    width:scaleWidth(30),
    resizeMode: 'contain'
  },
  image: {
    width: scaleHeight(270),
    height: scaleHeight(31),
    opacity: 0.3,
    resizeMode: 'contain'
  },
  bodyContainer:{
    // flex: 2,
    padding:scaleWidth(15),
    // backgroundColor:'green',
    top:scaleHeight(35)
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: scaleWidth(168),
    height:scaleHeight(185),
    marginBottom: scaleHeight(10),
    borderRadius: 10,
    backgroundColor: colors?.white,
    elevation: 10, 
    shadowColor: colors?.black, 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
  cardContent: {
    alignItems: 'center',
    paddingVertical: scaleHeight(50),
    justifyContent:'center'
  },
  cardText: {
    marginTop: scaleHeight(10),
    fontSize: scaleFont(fontSizes?.TEXT_20),
    textAlign: 'center',
    color: colors?.black,
  },
  cardIcon:{
    height:scaleHeight(60),
    width:scaleWidth(60),
    resizeMode: 'contain'
  },
  noPermissionText: {
    color: colors?.red,
    fontSize: scaleFont(fontSizes?.TEXT_12),
    marginTop: scaleHeight(5),
    textAlign: 'center',
  },
});

export default styles;
