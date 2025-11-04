import {StyleSheet} from 'react-native';
import { s } from '../themes/Scale';

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: '#ffffff'
  },
  inputCont: {
    padding: s(16),
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FAF5F5',
    borderRadius: s(8),
    borderWidth: 1,
    borderColor: '#FAE1E1',
    marginBottom: s(12),
  },
  inputLabel: {
    color: '#ffffff'
  },
  submitButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#d9d9d9',
    paddingVertical: s(12),
    borderRadius: s(12),
  }
});

export default styles;
