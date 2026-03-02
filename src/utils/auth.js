import { jwtDecode } from 'jwt-decode';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const checkTokenExpiry = async () => {
  const loginUserData = await AsyncStorage.getItem('authUser');
  const token = JSON.parse(loginUserData)?.token;

  if (!token) {
    return false;
  }

  try {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000; // Current time in seconds

    // Check if the token has expired
    if (decoded.exp < currentTime) {
      return false; // Token expired
    }

    return true; // Token is valid
  } catch (error) {
    console.log('Error decoding token:', error);
    return false;
  }
};
