import React, { ReactNode } from 'react';
import { MaterialDesignIcons as Icon } from '@react-native-vector-icons/material-design-icons';

import styles from './Header.style';
import Row from '../atoms/Row';
import Label from '../atoms/Label';
import { s } from '../../themes/Scale';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { TAppParamList } from '../../navigator/paramList';
import Column from '../atoms/Column';

interface IHeader {
  title: string;
  children?: ReactNode;
}

const Header: React.FC<IHeader> = ({ title, children }) => {
  const navigation = useNavigation<StackNavigationProp<TAppParamList>>();

  return (
    <Column style={styles.container}>
      <Row style={styles.title}>
        <Icon
          name="arrow-left"
          style={{ marginRight: s(18) }}
          size={s(20)}
          onPress={() => navigation.goBack()}
        />
        <Label size={s(16)}>{title}</Label>
      </Row>
      {children}
    </Column>
  );
};

export default Header;
