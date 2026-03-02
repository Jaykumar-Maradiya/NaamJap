import React from 'react';
import { View, Text, Image } from 'react-native';
import Toast from 'react-native-toast-message';
import { icons } from '../../../utils/icons';
import styles from './toaster.styles';

const CustomToast = ({ text1, text2, props }) => {
  const action = props?.action;

  return (
    <View
      style={[
        styles.toastContainer,
        action === 'success' && styles.successToast,
        action === 'error' && styles.errorToast,
      ]}
    >
      <Image source={icons?.Advait_logo} style={styles.logo} />
      <View style={styles.messageContainer}>
        <Text style={styles.text1}>{text1}</Text>
        {text2 && <Text style={styles.text2}>{text2}</Text>}
      </View>
    </View>
  );
};

const ToastComponent = () => {
  return (
    <Toast
      config={{
        custom: (props) => <CustomToast {...props} />,
      }}
    />
  );
};

export const showToast = (type, action, text1, text2) => {
  Toast.show({
    type: type || 'custom',
    text1,
    text2,
    visibilityTime: 2000,
    props: { action },
  });
};

export default ToastComponent;
