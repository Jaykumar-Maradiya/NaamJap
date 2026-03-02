import React from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { styles } from './alertBox.styles';
import { constant } from '../../appConstant/constant';

const AlertBox = ({
  visible,
  onConfirm,
  onCancel,
  title,
  message,
  button1Text,
  button2Text,
  customStyles,
  button1Disabled,
  button2Disabled
}) => {

  const getButtonStyle = (disabled, defaultStyle) => {
    return disabled ? [defaultStyle, styles.disabledButton] : defaultStyle;
  };
  
  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
      onRequestClose={onCancel}>
      <View style={[styles?.modalBackground, customStyles?.modalBackground]}>
        <View style={[styles?.alertContainer, customStyles?.alertContainer]}>
          <View style={styles?.titleView}>
            <Text style={styles?.title}>{title}</Text>
          </View>
          <View style={styles?.messageView}>
            <Text style={styles?.message}>{message}</Text>
          </View>
          <View style={styles?.buttonContainer}>
            <TouchableOpacity
              style={getButtonStyle(button1Disabled,styles?.confirmButton)}
              // style={styles?.confirmButton}
              onPress={onConfirm}
              disabled={button1Disabled ? button1Disabled : false}
            >
              <Text style={styles?.buttonText}>{button1Text ? button1Text : constant?.confirm}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={getButtonStyle(button2Disabled,styles?.cancelButton)}
              // style={styles?.cancelButton}
              onPress={onCancel}
              disabled={button2Disabled ? button2Disabled : false}
            >
              <Text style={styles.buttonText}>{button2Text ? button2Text : constant?.cancel}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default AlertBox;
