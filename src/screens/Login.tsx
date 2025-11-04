import React, { useCallback, useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

import styles from './Login.style';
import Column from '../components/atoms/Column';
import Label from '../components/atoms/Label';
import { s } from '../themes/Scale';
import Input from '../components/atoms/Input';
import Button from '../components/atoms/Button';
import Row from '../components/atoms/Row';

import { MaterialDesignIcons as Icon } from '@react-native-vector-icons/material-design-icons';
import { useAppDispatch } from '../store';
import { login } from '../actions/authAction';
import { StackNavigationProp } from '@react-navigation/stack';
import { TAppParamList } from '../navigator/paramList';

interface ILoginProps {
  navigation: StackNavigationProp<TAppParamList>;
}

const Login: React.FC<ILoginProps> = ({ navigation }) => {
  const dispatch = useAppDispatch();

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {}, []);

  const onChangeText = (
    text: string,
    callback: React.Dispatch<React.SetStateAction<string>>,
  ) => {
    callback(text && text !== '' ? text : '');
  };

  const onPressSubmit = () => {
    if (email === '' || password === '') {
      Alert.alert('Email atau Password kosong');
      return;
    } else {
      onLoggingIn();
    }
  };

  const onLoggingIn = useCallback(async () => {
    setLoading(true);

    try {
      await login({ email, password }, dispatch);

      Alert.alert('Login Berhasil', "Selamat anda berhasil login");

      navigation.reset({ routes: [{ name: 'MainStack' }] });
    } catch {
      Alert.alert('Login Gagal');
    } finally {
      setLoading(false);
    }
  }, [email, password, navigation, dispatch]);

  return (
    <Column style={styles.container}>
      <KeyboardAvoidingView
        keyboardVerticalOffset={0}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={[{ flexGrow: 1 }]}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            style={{ flexGrow: 1 }}
            contentContainerStyle={{ padding: s(16) }}
          >
            <Column style={styles.headerContainer}>
              <Label weight="bold" size={s(32)}>
                Ruangan Meeting
              </Label>
            </Column>
            <Column style={styles.signInForm}>
              <Column style={styles.formTitleCont}>
                <Label size={s(24)}>Sign In</Label>
              </Column>

              <Column style={styles.inputContainer}>
                <Input
                  autoCapitalize='none'
                  editable={!loading}
                  keyboardType="email-address"
                  value={email}
                  style={styles.input}
                  onChangeText={text => onChangeText(text, setEmail)}
                  placeholder="Email..."
                />
              </Column>
              <Row style={styles.inputContainer}>
                <Input
                  autoCapitalize='none'
                  editable={!loading}
                  secureTextEntry={!showPassword}
                  style={styles.input}
                  value={password}
                  placeholder="Password..."
                  onChangeText={text => onChangeText(text, setPassword)}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Icon
                    name={showPassword ? 'eye' : 'eye-off-outline'}
                    size={s(20)}
                  />
                </TouchableOpacity>
              </Row>
              <Column style={styles.signInButtonCont}>
                <Button
                  loading={loading}
                  onPress={() => onPressSubmit()}
                  style={styles.signInButton}
                  text="Sign in"
                  textStyle={{ fontSize: s(15), lineHeight: s(16) }}
                />
              </Column>
            </Column>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Column>
  );
};

export default Login;
