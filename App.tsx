/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { appStorage, appPersistor } from './src/store';
import { Provider } from 'react-redux';
import ApplicationNavigator from './src/navigator/ApplicationNavigator';
import { PersistGate } from 'redux-persist/integration/react';

const App = () => {
  return (
    <Provider store={appStorage}>
      <PersistGate persistor={appPersistor}>
        <ApplicationNavigator />
      </PersistGate>
    </Provider>
  );
};

export default App;
