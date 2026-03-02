export const registerFields = {
  first_name: {
    name: 'first_name',
    label: 'First Name',
    placeholder: 'Enter your first name',
    keyboardType: 'default',
    autoCapitalize: 'words',
    required: true,
    validation: {
      minLength: 2,
      maxLength: 50,
      pattern: /^[a-zA-Z\s]+$/,
      errorMessage: 'First name should contain only letters and be 2-50 characters long',
    },
  },
  
  last_name: {
    name: 'last_name',
    label: 'Last Name',
    placeholder: 'Enter your last name',
    keyboardType: 'default',
    autoCapitalize: 'words',
    required: true,
    validation: {
      minLength: 2,
      maxLength: 50,
      pattern: /^[a-zA-Z\s]+$/,
      errorMessage: 'Last name should contain only letters and be 2-50 characters long',
    },
  },
  
  mobile_number: {
    name: 'mobile_number',
    label: 'Mobile Number',
    placeholder: 'Enter your mobile number',
    keyboardType: 'phone-pad',
    autoCapitalize: 'none',
    required: true,
    validation: {
      minLength: 10,
      maxLength: 15,
      pattern: /^[0-9+\s-]+$/,
      errorMessage: 'Please enter a valid mobile number (10-15 digits)',
    },
  },
  
  email: {
    name: 'email',
    label: 'Email Address',
    placeholder: 'Enter your email address',
    keyboardType: 'email-address',
    autoCapitalize: 'none',
    required: true,
    validation: {
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      errorMessage: 'Please enter a valid email address',
    },
  },
  
  password: {
    name: 'password',
    label: 'Password',
    placeholder: 'Enter your password',
    keyboardType: 'default',
    autoCapitalize: 'none',
    required: true,
    secureTextEntry: true,
    validation: {
      minLength: 8,
      maxLength: 20,
      pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/,
      errorMessage: 'Password must be 8-20 characters with at least one uppercase, one lowercase, and one number',
    },
  },
};

export const initialFormData = {
  first_name: '',
  last_name: '',
  mobile_number: '',
  email: '',
  password: '',
};

export const initialFormErrors = {
  first_name: '',
  last_name: '',
  mobile_number: '',
  email: '',
  password: '',
};

export const validateField = (fieldName, value) => {
  const field = registerFields[fieldName];
  if (!field || !field.validation) return '';
  
  const { validation } = field;
  
  // Required field validation
  if (field.required && (!value || value.trim() === '')) {
    return `${field.label} is required`;
  }
  
  // If field is not required and empty, skip other validations
  if (!value || value.trim() === '') {
    return '';
  }
  
  // Pattern validation
  if (validation.pattern && !validation.pattern.test(value)) {
    return validation.errorMessage;
  }
  
  // Length validation
  if (validation.minLength && value.length < validation.minLength) {
    return `${field.label} must be at least ${validation.minLength} characters long`;
  }
  
  if (validation.maxLength && value.length > validation.maxLength) {
    return `${field.label} must not exceed ${validation.maxLength} characters`;
  }
  
  return '';
};

export const validateForm = (formData) => {
  const errors = { ...initialFormErrors };
  let isValid = true;
  
  Object.keys(registerFields).forEach(fieldName => {
    const error = validateField(fieldName, formData[fieldName]);
    errors[fieldName] = error;
    if (error) {
      isValid = false;
    }
  });
  
  return { errors, isValid };
};