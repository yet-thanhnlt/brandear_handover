/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './src/features/auth/screens/Login';
import LoadingForgotPass from './src/features/auth/screens/LoadingForgotPass';
import SendEmailPassword from './src/features/auth/screens/SendEmailPassword';
import SendEmailPasswordComplete from './src/features/auth/screens/SendEmailPasswordComplete';
import ResetPassword from './src/features/auth/screens/ResetPassword';
import Register from './src/features/auth/screens/Register';
import Favorite from './src/features/auth/screens/Favorite';

const Stack = createStackNavigator();

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="LoadingForgotPass"
            component={LoadingForgotPass}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SendEmailPassword"
            component={SendEmailPassword}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SendEmailPasswordComplete"
            component={SendEmailPasswordComplete}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ResetPassword"
            component={ResetPassword}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Register"
            component={Register}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Favorite"
            component={Favorite}
            options={{ headerShown: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
