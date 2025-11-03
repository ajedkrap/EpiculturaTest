/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { userStore } from './src/store';
import { Provider } from 'react-redux';
import ApplicationNavigator from './src/navigator/ApplicationNavigator';

const App = () => {
  return (
    <Provider store={userStore}>
      <ApplicationNavigator />
    </Provider>
  );
};

export default App;
