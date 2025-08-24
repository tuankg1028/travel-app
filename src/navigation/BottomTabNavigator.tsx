import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { Colors, Typography } from '../constants';
import { BottomTabParamList } from '../types';

// Import screens (we'll create these next)
import HomeStackNavigator from './HomeStackNavigator';
import SearchStackNavigator from './SearchStackNavigator';
import FavoritesScreen from '../screens/Favorites/FavoritesScreen';
import BookingsScreen from '../screens/Booking/BookingsScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';

const Tab = createBottomTabNavigator<BottomTabParamList>();

const BottomTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'HomeTab':
              iconName = focused ? 'home' : 'home';
              break;
            case 'SearchTab':
              iconName = focused ? 'search' : 'search';
              break;
            case 'FavoritesTab':
              iconName = focused ? 'heart' : 'heart';
              break;
            case 'BookingsTab':
              iconName = focused ? 'calendar-check' : 'calendar-check';
              break;
            case 'ProfileTab':
              iconName = focused ? 'user' : 'user';
              break;
            default:
              iconName = 'home';
          }

          return (
            <Icon 
              name={iconName} 
              size={size} 
              color={color}
              solid={focused && route.name === 'FavoritesTab'}
            />
          );
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textLight,
        tabBarStyle: {
          backgroundColor: Colors.background,
          borderTopColor: Colors.divider,
          borderTopWidth: 0.5,
          paddingBottom: 10,
          paddingTop: 10,
          height: 70,
          elevation: 12,
          shadowColor: Colors.text,
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.15,
          shadowRadius: 12,
        },
        tabBarLabelStyle: {
          fontSize: Typography.sizes.xs,
          fontWeight: Typography.weights.medium,
          marginTop: -5,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          tabBarLabel: 'Trang chủ',
        }}
      />
      <Tab.Screen
        name="SearchTab"
        component={SearchStackNavigator}
        options={{
          tabBarLabel: 'Tìm kiếm',
        }}
      />
      <Tab.Screen
        name="FavoritesTab"
        component={FavoritesScreen}
        options={{
          tabBarLabel: 'Yêu thích',
        }}
      />
      <Tab.Screen
        name="BookingsTab"
        component={BookingsScreen}
        options={{
          tabBarLabel: 'Đặt phòng',
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Cá nhân',
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;