import { StyleSheet } from 'react-native';
import { s } from '../themes/Scale';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: s(24),
  },
  formTitleCont: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: s(24),
  },
  inputContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: s(8),
    overflow: 'hidden',
    padding: s(12),
    marginBottom: s(18),
  },
  input: { flex: 1, fontFamily: 'Lato-Reguler', fontSize: s(13) },
  signInForm: {
    marginTop: s(72),
    backgroundColor: '#d9d9d9',
    borderRadius: s(16),
    paddingVertical: s(18),
    paddingHorizontal: s(48),
  },
  signInButtonCont: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: s(24),
  },
  signInButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: s(126),
    height: s(47),
    paddingHorizontal: s(8),
    paddingVertical: s(16),
    backgroundColor: '#FFFFFF',
    borderRadius: s(8)
  },
});

export default styles;
