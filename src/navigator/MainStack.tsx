import { createStackNavigator } from '@react-navigation/stack';
import Home from '../screens/Home';
import BookingForm from '../screens/BookingForm';
import BookingSchedule from '../screens/BookingSchedule';

const { Navigator, Screen } = createStackNavigator();

const MainStack = () => {
  return (
    <Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Screen name="Home" component={Home} />
      <Screen name="BookingForm" component={BookingForm} />
      <Screen name="BookingSchedule" component={BookingSchedule} />
    </Navigator>
  );
};

export default MainStack;
