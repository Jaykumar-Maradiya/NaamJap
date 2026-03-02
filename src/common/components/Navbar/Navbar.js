import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { styles } from './Navbar.styles';
import { NAVBAR_CONSTANTS } from './Navbar.constant';

const Navbar = ({ title = "App", menuItems = [], navigation }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [slideAnimation] = useState(new Animated.Value(-NAVBAR_CONSTANTS.SIDEBAR_WIDTH));

  const toggleSidebar = () => {
    if (isSidebarOpen) {
      closeSidebar();
    } else {
      openSidebar();
    }
  };

  const openSidebar = () => {
    setIsSidebarOpen(true);
    Animated.timing(slideAnimation, {
      toValue: 0,
      duration: NAVBAR_CONSTANTS.ANIMATION_DURATION,
      useNativeDriver: false,
    }).start();
  };

  const closeSidebar = () => {
    Animated.timing(slideAnimation, {
      toValue: -NAVBAR_CONSTANTS.SIDEBAR_WIDTH,
      duration: NAVBAR_CONSTANTS.ANIMATION_DURATION,
      useNativeDriver: false,
    }).start(() => {
      setIsSidebarOpen(false);
    });
  };

  const handleMenuItemPress = (item) => {
    if (item.onPress) {
      item.onPress();
    }
    closeSidebar();
  };

  const handleCounterNavigation = async () => {
    try {
      const isRegistered = await AsyncStorage.getItem('register') === 'true';
      console.log('isRegistered', isRegistered);
      if (isRegistered) {
        navigation?.navigate('Counter');
      } else {
        navigation?.navigate('Register');
      }
    } catch (error) {
      console.error('Error checking registration status:', error);
      // Fallback to Register if there's an error
      navigation?.navigate('Register');
    }
  };

  const defaultMenuItems = [
    { id: 1, title: 'Home', onPress: () => console.log('Home pressed') },
    { id: 2, title: 'માળા (Counter)', onPress: handleCounterNavigation },
    { id: 3, title: 'Profile', onPress: () => console.log('Profile pressed') },
    { id: 4, title: 'Settings', onPress: () => console.log('Settings pressed') },
    { id: 5, title: 'About', onPress: () => console.log('About pressed') },
  ];

  const itemsToRender = menuItems.length > 0 ? menuItems : defaultMenuItems;

  return (
    <View style={styles.navbar}>
      <TouchableOpacity 
        style={styles.hamburgerContainer} 
        onPress={toggleSidebar}
        activeOpacity={0.7}
      >
        <View style={styles.hamburgerLine} />
        <View style={styles.hamburgerLine} />
        <View style={styles.hamburgerLine} />
      </TouchableOpacity>

      <Text style={styles.logo}>{title}</Text>

      {isSidebarOpen && (
        <TouchableOpacity 
          style={styles.overlay} 
          onPress={closeSidebar}
          activeOpacity={1}
        />
      )}

      <Animated.View 
        style={[
          styles.sidebar,
          { transform: [{ translateX: slideAnimation }] }
        ]}
      >
        <View style={styles.sidebarHeader}>
          <Text style={styles.sidebarTitle}>Menu</Text>
          <TouchableOpacity 
            style={styles.sidebarClose} 
            onPress={closeSidebar}
            activeOpacity={0.7}
          >
            <View style={[styles.closeLine, styles.closeLineFirst]} />
            <View style={[styles.closeLine, styles.closeLineSecond]} />
          </TouchableOpacity>
        </View>

        {itemsToRender.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.menuItem}
            onPress={() => handleMenuItemPress(item)}
            activeOpacity={0.7}
          >
            <Text style={styles.menuItemText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </Animated.View>
    </View>
  );
};

export default Navbar;