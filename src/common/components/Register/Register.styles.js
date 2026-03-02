import { StyleSheet } from 'react-native';
import { colors } from '../../../utils/colors';
import { scaleWidth, scaleHeight, scaleFont } from '../../functions/responsive';
import { REGISTER_CONSTANTS } from './Register.constant';
import { fontWeights } from '../../../utils/fonts';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundPrimary,
    padding: scaleWidth(REGISTER_CONSTANTS.PADDING_HORIZONTAL),
  },
  
  header: {
    alignItems: 'center',
    marginTop: scaleHeight(40),
    marginBottom: scaleHeight(30),
  },
  
  title: {
    fontSize: scaleFont(32),
    fontWeight: fontWeights.BOLD,
    color: colors.primary,
    marginBottom: scaleHeight(10),
  },
  
  subtitle: {
    fontSize: scaleFont(16),
    color: colors.textSecondary,
    textAlign: 'center',
  },
  
  form: {
    marginTop: scaleHeight(20),
  },
  
  inputContainer: {
    marginBottom: scaleHeight(REGISTER_CONSTANTS.MARGIN_VERTICAL),
  },
  
  label: {
    fontSize: scaleFont(14),
    fontWeight: fontWeights.MEDIUM,
    color: colors.textPrimary,
    marginBottom: scaleHeight(5),
  },
  
  input: {
    height: scaleHeight(REGISTER_CONSTANTS.INPUT_HEIGHT),
    borderWidth: 1,
    borderColor: colors.borderColor,
    borderRadius: scaleWidth(REGISTER_CONSTANTS.BORDER_RADIUS),
    paddingHorizontal: scaleWidth(15),
    fontSize: scaleFont(REGISTER_CONSTANTS.FONT_SIZE),
    color: colors.textPrimary,
    backgroundColor: colors.white,
  },
  
  inputFocused: {
    borderColor: colors.primary,
  },
  
  inputError: {
    borderColor: colors.danger,
  },
  
  errorText: {
    fontSize: scaleFont(12),
    color: colors.danger,
    marginTop: scaleHeight(5),
  },
  
  button: {
    height: scaleHeight(REGISTER_CONSTANTS.BUTTON_HEIGHT),
    backgroundColor: colors.primary,
    borderRadius: scaleWidth(REGISTER_CONSTANTS.BORDER_RADIUS),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: scaleHeight(20),
    marginBottom: scaleHeight(10),
  },
  
  buttonText: {
    fontSize: scaleFont(18),
    fontWeight: fontWeights.BOLD,
    color: colors.white,
  },
  
  buttonDisabled: {
    backgroundColor: colors.muted,
  },
  
  loginLink: {
    textAlign: 'center',
    marginTop: scaleHeight(20),
  },
  
  loginText: {
    fontSize: scaleFont(14),
    color: colors.textSecondary,
  },
  
  loginLinkText: {
    fontSize: scaleFont(14),
    color: colors.primary,
    fontWeight: fontWeights.MEDIUM,
  },
});