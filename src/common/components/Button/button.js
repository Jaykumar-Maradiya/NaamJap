import React from 'react';
import {TouchableOpacity, Text, View} from 'react-native';
import {styles} from './button.styles';

const Button = ({
  onPress,
  buttonText,
  isDisabled = false,
  customStyles = {},
  iconComponent = null,
}) => {
  return (
    <View style={[styles?.buttonContainer, customStyles?.container]}>
      <TouchableOpacity
        style={[
          styles?.button,
          isDisabled ? styles?.disabledButton : null,
          customStyles?.button,
        ]}
        onPress={onPress}
        disabled={isDisabled}>
        <View style={styles?.iconAndTextContainer}>
          {iconComponent && (
            <View style={styles?.iconWrapper}>{iconComponent}</View>
          )}
          <Text style={[styles?.buttonText, customStyles?.text]}>
            {buttonText}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Button;

//use

{
  /* <Button 
  onPress={() => alert('Clicked!')} 
  buttonText="Submit" 
  customStyles={{ 
    button: { backgroundColor: '#6200EE' }, 
    text: { color: 'white' } 
  }} 
/> */
}
