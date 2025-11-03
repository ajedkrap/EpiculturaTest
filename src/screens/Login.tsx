import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
} from 'react-native';

import styles from './Login.style';
import Column from '../components/atoms/Column';
import Label from '../components/atoms/Label';
import { s } from '../themes/Scale';
import Input from '../components/atoms/Input';
import Button from '../components/atoms/Button';

interface ILoginProps {}

const Login: React.FC<ILoginProps> = props => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {}, []);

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
            <Label>ruangan meeting</Label>
            <Column>
              <Label>Sign In</Label>

              <Input placeholder="Email..." />
              <Input placeholder="Password" />
              <Button text="Sign in" />
            </Column>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </Column>
  );
};

export default Login;
