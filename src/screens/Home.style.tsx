import { StyleSheet } from 'react-native';
import { s } from '../themes/Scale';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  avatar: {
    height: s(75),
    aspectRatio: 1,
    alignItems:'center',
    justifyContent: 'center',
    backgroundColor: '#BEC3E6',
    borderRadius: s(75) / 2
  },
  avatarName: {textTransform: 'uppercase'},
  name: {},
  label: {}
});

export default styles;
