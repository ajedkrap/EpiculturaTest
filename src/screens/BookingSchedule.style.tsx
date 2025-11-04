import { StyleSheet } from 'react-native';
import { s } from '../themes/Scale';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  inputCont: {
    padding: s(16),
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FAF5F5',
    borderRadius: s(8),
    borderWidth: 1,
    borderColor: '#FAE1E1',
    marginBottom: s(4),
  },
});

export default styles;
