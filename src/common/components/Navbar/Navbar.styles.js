import { StyleSheet } from 'react-native';
import { colors } from '../../../utils/colors';
import { scaleWidth, scaleHeight, scaleFont } from '../../functions/responsive';
import { NAVBAR_CONSTANTS } from './Navbar.constant';

export const styles = StyleSheet.create({
  navbar: {
    height: scaleHeight(60),
    backgroundColor: colors.orange,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scaleWidth(20),
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 100,
  },
  
  hamburgerContainer: {
    width: scaleWidth(30),
    height: scaleHeight(30),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scaleWidth(15),
  },
  
  hamburgerLine: {
    width: scaleWidth(20),
    height: scaleHeight(2),
    backgroundColor: colors.primary,
    marginVertical: scaleHeight(2),
  },
  
  logo: {
    flex: 1,
    fontSize: scaleFont(20),
    fontWeight: 'bold',
    color: colors.primary,
  },
  
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: `rgba(0, 0, 0, ${NAVBAR_CONSTANTS.OVERLAYOpacity})`,
    zIndex: 99,
  },
  
  sidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: scaleWidth(NAVBAR_CONSTANTS.SIDEBAR_WIDTH),
    height: '100%',
    backgroundColor: colors.white,
    shadowColor: colors.black,
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 101,
  },
  
  sidebarHeader: {
    height: scaleHeight(60),
    backgroundColor: colors.orange,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  sidebarTitle: {
    fontSize: scaleFont(18),
    fontWeight: 'bold',
    color: colors.white,
  },
  
  sidebarClose: {
    position: 'absolute',
    right: scaleWidth(20),
    width: scaleWidth(30),
    height: scaleHeight(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  closeLine: {
    width: scaleWidth(20),
    height: scaleHeight(2),
    backgroundColor: colors.white,
    position: 'absolute',
  },
  
  closeLineFirst: {
    transform: [{ rotate: '45deg' }],
  },
  
  closeLineSecond: {
    transform: [{ rotate: '-45deg' }],
  },
  
  menuItem: {
    paddingVertical: scaleHeight(15),
    paddingHorizontal: scaleWidth(20),
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  
  menuItemText: {
    fontSize: scaleFont(16),
    color: colors.primary,
  },
});