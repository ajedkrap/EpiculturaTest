import React, { useEffect } from 'react';
import { View, Text } from 'react-native';

import styles from './Onboard.style';
import Label from '../components/atoms/Label';
import Column from '../components/atoms/Column';
import Button from '../components/atoms/Button';
import { s } from '../themes/Scale';

interface IOnboardProps {}

const Onboard: React.FC<IOnboardProps> = props => {
  useEffect(() => {}, []);

  return (
    <Column style={styles.container}>
      <Column style={{ flex: 1, justifyContent: 'center' }}>
        <Label style={{ fontWeight: '700', fontSize: s(36) }}>
          Selamat Datang
        </Label>
        <Label style={{ fontWeight: '700', fontSize: s(24) }}>
          Di Aplikasi
        </Label>
        <Label style={{ fontWeight: '700', fontSize: s(32) }}>Tes</Label>
      </Column>
      <Column style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Button
          style={{
            backgroundColor: '#D9D9D9',
            width: s(178),
            height: s(80),
            borderRadius: s(25),
          }}
          text={'Next'}
          textStyle={{ fontWeight: '400', fontSize: s(24) }}
        />
      </Column>
    </Column>
  );
};

export default Onboard;
