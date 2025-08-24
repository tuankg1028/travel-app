import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Colors, Typography } from '../constants';
import { RootStackParamList } from '../types';

// Import screens (we'll create these)
import HomeScreen from '../screens/Home/HomeScreen';
import PropertyDetailsScreen from '../screens/Property/PropertyDetailsScreen';
import BookingScreen from '../screens/Booking/BookingScreen';
import BookingConfirmationScreen from '../screens/Booking/BookingConfirmationScreen';

const Stack = createStackNavigator<RootStackParamList>();

const HomeStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.background,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border,
        },
        headerTitleStyle: {
          fontSize: Typography.sizes.lg,
          fontWeight: Typography.weights.semibold,
          color: Colors.text,
        },
        headerTintColor: Colors.primary,
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false, // Home screen will have custom header
        }}
      />
      <Stack.Screen
        name="PropertyDetails"
        component={PropertyDetailsScreen}
        options={{
          title: 'Chi tiết',
          headerTransparent: true,
          headerStyle: {
            backgroundColor: 'transparent',
          },
          headerTitleStyle: {
            color: Colors.background,
          },
          headerTintColor: Colors.background,
        }}
      />
      <Stack.Screen
        name="Booking"
        component={BookingScreen}
        options={{
          title: 'Đặt phòng',
          presentation: 'modal',
        }}
      />
      <Stack.Screen
        name="BookingConfirmation"
        component={BookingConfirmationScreen}
        options={{
          title: 'Xác nhận đặt phòng',
          headerLeft: () => null, // Remove back button
          gestureEnabled: false, // Disable swipe back
        }}
      />
    </Stack.Navigator>
  );
};

export default HomeStackNavigator;