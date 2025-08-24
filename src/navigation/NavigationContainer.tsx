import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import BottomTabNavigator from './BottomTabNavigator';
import { Colors } from '../constants';

const AppNavigationContainer: React.FC = () => {
  return (
    <>
      <StatusBar 
        barStyle="dark-content" 
        backgroundColor={Colors.background}
        translucent={false}
      />
      <NavigationContainer>
        <BottomTabNavigator />
      </NavigationContainer>
    </>
  );
};

export default AppNavigationContainer;