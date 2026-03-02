import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {showToast} from '../Toast/toaster';
import {styles} from './Register.styles';
import {
  registerFields,
  initialFormData,
  initialFormErrors,
  validateField,
  validateForm,
} from './Register.model';
import {registerUser} from '../../../api/register.api';

const Register = ({onSubmit, onLoginPress}) => {
  const navigation = useNavigation();
  const [formData, setFormData] = useState(initialFormData);
  const [formErrors, setFormErrors] = useState(initialFormErrors);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleInputChange = (fieldName, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value,
    }));

    if (formErrors[fieldName]) {
      const error = validateField(fieldName, value);
      setFormErrors(prev => ({
        ...prev,
        [fieldName]: error,
      }));
    }
  };

  const handleInputFocus = fieldName => {
    setFocusedField(fieldName);
  };

  const handleInputBlur = fieldName => {
    setFocusedField(null);
    const error = validateField(fieldName, formData[fieldName]);
    setFormErrors(prev => ({
      ...prev,
      [fieldName]: error,
    }));
  };

  const handleSubmit = async () => {
    const {errors, isValid} = validateForm(formData);
    setFormErrors(errors);

    if (!isValid) {
      Alert.alert('Validation Error', 'Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);

    try {
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        const result = await registerUser(formData);
        console.log('Registration successful:', result);

        // Navigate to Counter screen after successful registration
        if (result?.success) {
          showToast(
            'custom',
            'success',
            'Registration Successful!',
            'Your account has been created successfully',
          );

          await AsyncStorage.setItem('userData', JSON.stringify(result));
          await AsyncStorage.setItem('register', 'true');

          setFormData(initialFormData);
          setFormErrors(initialFormErrors);
          navigation.navigate('Counter');
        }
      }
    } catch (error) {
      console.error('Registration error:', error);

      // Show error toast
      showToast(
        'custom',
        'error',
        'Registration Failed',
        error.message || 'Registration failed. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const getInputStyle = fieldName => {
    const baseStyle = [styles.input];
    if (focusedField === fieldName) {
      baseStyle.push(styles.inputFocused);
    }
    if (formErrors[fieldName]) {
      baseStyle.push(styles.inputError);
    }
    return baseStyle;
  };

  const renderInput = fieldConfig => {
    const {
      name,
      label,
      placeholder,
      keyboardType,
      autoCapitalize,
      secureTextEntry,
    } = fieldConfig;

    return (
      <View key={name} style={styles.inputContainer}>
        <Text style={styles.label}>{label}</Text>
        <TextInput
          style={getInputStyle(name)}
          placeholder={placeholder}
          value={formData[name]}
          onChangeText={value => handleInputChange(name, value)}
          onFocus={() => handleInputFocus(name)}
          onBlur={() => handleInputBlur(name)}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          secureTextEntry={secureTextEntry}
          editable={!isSubmitting}
        />
        {formErrors[name] ? (
          <Text style={styles.errorText}>{formErrors[name]}</Text>
        ) : null}
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Register Your Self</Text>
        <Text style={styles.subtitle}>Join us today and get started</Text>
      </View>

      <View style={styles.form}>
        {Object.values(registerFields).map(renderInput)}

        <TouchableOpacity
          style={[styles.button, isSubmitting && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={isSubmitting}
          activeOpacity={0.8}>
          <Text style={styles.buttonText}>
            {isSubmitting ? 'Creating Account...' : 'Register'}
          </Text>
        </TouchableOpacity>

        {onLoginPress && (
          <View style={styles.loginLink}>
            <Text style={styles.loginText}>
              Already have an account?{' '}
              <TouchableOpacity onPress={onLoginPress} activeOpacity={0.7}>
                <Text style={styles.loginLinkText}>Sign In</Text>
              </TouchableOpacity>
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

export default Register;
