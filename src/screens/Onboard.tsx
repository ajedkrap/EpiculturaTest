import React, { useEffect } from 'react';

import styles from './Onboard.style';
import Label from '../components/atoms/Label';
import Column from '../components/atoms/Column';
import Button from '../components/atoms/Button';
import { s } from '../themes/Scale';
import { StackNavigationProp } from '@react-navigation/stack';
import { TAppParamList } from '../navigator/paramList';

interface IOnboardProps {
  navigation: StackNavigationProp<TAppParamList>;
}

const Onboard: React.FC<IOnboardProps> = ({ navigation }) => {
  useEffect(() => {}, []);

  return (
    <Column style={styles.container}>
      <Column
        style={{
          gap: s(12),
          flex: 1,
          justifyContent: 'center',
          paddingHorizontal: s(48),
        }}
      >
        <Label size={s(36)} weight="bold">
          Selamat Datang
        </Label>
        <Label size={s(24)} weight="bold">
          Di Aplikasi
        </Label>
        <Label size={s(32)} weight="bold">
          Ruang Meeting
        </Label>
      </Column>
      <Column
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          paddingBottom: s(32),
        }}
      >
        <Button
          onPress={() => {
            navigation.reset({ routes: [{ name: 'Login' }] });
          }}
          style={{
            backgroundColor: '#D9D9D9',
            width: s(178),
            height: s(50),
            borderRadius: s(25),
            alignItems: 'center',
            justifyContent: 'center',
          }}
          text={'Next'}
          textStyle={{
            fontWeight: '400',
            fontSize: s(24),
          }}
        />
      </Column>
    </Column>
  );
};

export default Onboard;
