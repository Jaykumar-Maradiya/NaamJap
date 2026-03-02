import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from './common.api';

// Register API function
const registerUser = async (userData) => {
  const { first_name, last_name, mobile_number, email, password } = userData;
  
  try {
    const response = await apiClient.post('/authentication/register', {
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      mobile_number: mobile_number.trim(),
      email: email.trim().toLowerCase(),
      password: password,
    });
    
    return response.data;
  } catch (error) {
    if (error.response) {
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          throw new Error(data.message || 'Invalid registration data provided');
        case 409:
          throw new Error(data.message || 'User with this email or mobile number already exists');
        case 422:
          throw new Error(data.message || 'Validation failed. Please check your input');
        case 500:
          throw new Error('Server error. Please try again later');
        default:
          throw new Error(data.message || 'Registration failed. Please try again');
      }
    } else if (error.request) {
      // Network error
      throw new Error('Network error. Please check your internet connection');
    } else {
      // Other error
      throw new Error('An unexpected error occurred. Please try again');
    }
  }
};

// Custom hook for registration mutation
export const useRegisterMutation = (options = {}) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: registerUser,
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries(['user']);
      
      if (options.onSuccess) {
        options.onSuccess(data, variables, context);
      }
    },
    onError: (error, variables, context) => {
      if (options.onError) {
        options.onError(error, variables, context);
      }
    },
    onSettled: (data, error, variables, context) => {
      // Call custom settled callback
      if (options.onSettled) {
        options.onSettled(data, error, variables, context);
      }
    },
    ...options,
  });
};

export { registerUser };