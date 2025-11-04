import { createStackNavigator } from '@react-navigation/stack';
import Onboard from '../screens/Onboard';
import Login from '../screens/Login';

const { Navigator, Screen } = createStackNavigator();

const AuthStack = () => {
  return (
    <Navigator
      initialRouteName="Onboard"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Screen name="Onboard" component={Onboard} />
      <Screen name="Login" component={Login} />
    </Navigator>
  );
};

export default AuthStack;
