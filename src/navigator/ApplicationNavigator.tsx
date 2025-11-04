import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useAppSelector } from '../store';
import AuthStack from './AuthStack';
import MainStack from './MainStack';

const { Navigator, Screen } = createStackNavigator();

const ApplicationNavigator: React.FC = () => {
  const { isLogin } = useAppSelector(state => state.userReducer);

  const initialRouteName = (() => {
    if (isLogin) {
      return 'MainStack';
    }
    return 'AuthStack';
  })();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <SafeAreaProvider>
          <SafeAreaView style={{ flex: 1 }}>
            <Navigator
              initialRouteName={initialRouteName}
              screenOptions={{ headerShown: false }}
            >
              <Screen name="AuthStack" component={AuthStack} />
              <Screen name="MainStack" component={MainStack} />
            </Navigator>
          </SafeAreaView>
        </SafeAreaProvider>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
};

export default ApplicationNavigator;
