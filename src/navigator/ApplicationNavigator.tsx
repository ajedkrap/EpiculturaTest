import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Onboard from '../screens/Onboard';
import Login from '../screens/Login';
import Home from '../screens/Home';
import { useSelector } from 'react-redux';

const { Navigator, Screen } = createStackNavigator();

const ApplicationNavigator: React.FC = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <SafeAreaView style={{ flex: 1 }}>
          <Navigator
            initialRouteName="Onboard"
            screenOptions={{ headerShown: false }}
          >
            <Screen name="Onboard" component={Onboard} />
            <Screen name="Login" component={Login} />
            <Screen name="Home" component={Home} />
            <Screen name="BookingForm" component={Onboard} />
            <Screen name="BookingSchedule" component={Onboard} />
          </Navigator>
        </SafeAreaView>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
};

export default ApplicationNavigator;
