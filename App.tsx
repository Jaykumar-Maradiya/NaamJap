import React from 'react';
import { store } from './src/redux/store';
import { Provider as ReduxProvider } from 'react-redux'; 
import { Provider as JotaiProvider } from 'jotai'; 
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppStack from './src/navigation/Appstack/Appstack.navigation';
import SplashScreen from './src/screens/Splash/Splash.screen';
import AuthStack from './src/navigation/AuthStack/AuthStack.navigation';
import ToastComponent from './src/common/components/Toast/toaster';

const Stack = createNativeStackNavigator();
const queryClient = new QueryClient();

export default function App() {
  return (
    <SafeAreaProvider>
      {/* <StatusBar backgroundColor="#fff" barStyle="dark-content" /> */}
      <QueryClientProvider client={queryClient}>
        <ReduxProvider store={store}> 
          <JotaiProvider>
            <NavigationContainer>
              <Stack.Navigator initialRouteName="SplashScreen">
                <Stack.Screen
                  name="SplashScreen"
                  component={SplashScreen}
                  options={{ headerShown: false }}
                />
                <Stack.Screen
                  name="AppStack"
                  component={AppStack}
                  options={{ headerShown: false }}
                />
                <Stack.Screen
                  name="AuthStack"
                  component={AuthStack}
                  options={{ headerShown: false }}
                />
              </Stack.Navigator>
            </NavigationContainer>
            <ToastComponent />
          </JotaiProvider>
        </ReduxProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
