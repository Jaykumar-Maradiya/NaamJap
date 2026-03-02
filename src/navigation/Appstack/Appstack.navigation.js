import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import DashboardScreen from '../../screens/Dashboard/Dashbord.screen';
import CounterScreen from '../../screens/Counter/Counter.screen';
import Register from '../../common/components/Register/Register';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator initialRouteName="DashBoard">
      <Stack.Screen
        name="DashBoard"
        component={DashboardScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Register"
        component={Register}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Counter"
        component={CounterScreen}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
}


