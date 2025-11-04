import React, { useEffect } from 'react';
import { StyleProp, ViewStyle } from 'react-native';

import { TSchedule } from '../../utils/Types';
import Column from '../atoms/Column';
import Row from '../atoms/Row';
import Label from '../atoms/Label';

import styles from './MeetingCard.style';
import { s } from '../../themes/Scale';

interface IMeetingCard extends TSchedule {
  style?: StyleProp<ViewStyle>;
}

const MeetingCard: React.FC<IMeetingCard> = ({
  waktu_mulai,
  waktu_selesai,
  nama_ruangan,
}) => {
  useEffect(() => {}, []);

  return (
    <Column style={styles.container}>
      <Row style={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <Label size={s(16)} color={'#ffffff'}>
          {waktu_mulai} - {waktu_selesai}
        </Label>
        <Label size={s(16)} color={'#ffffff'}>
          {nama_ruangan}
        </Label>
      </Row>
    </Column>
  );
};

export default MeetingCard;
