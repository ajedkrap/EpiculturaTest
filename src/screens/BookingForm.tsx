import React, { useEffect, useMemo, useState } from 'react';
import { View, Text } from 'react-native';

import styles from './BookingForm.style';
import Column from '../components/atoms/Column';
import Label from '../components/atoms/Label';
import Button from '../components/atoms/Button';

import Icon from "@react-native-vector-icons/fontawesome6"
import Row from '../components/atoms/Row';

interface IBoookingForm {}

const DEPARTMENT = ['IT', 'MARKETING'];
const MEETING_ROOM = ['ROOM', 'MARKETING'];

const BookingForm = () => {
  const [showDepartment, setShowDepartment] = useState(false);
  const [showMeeting, setShowMeeting] = useState(false);

  useEffect(() => {}, []);

  const renderHeader = useMemo(() => {
    return <Row>

      
    </Row>;
  }, []);

  const renderFooter = useMemo(() => {
    return <Button text={'Submit'} />;
  }, []);

  return (
    <Column style={styles.container}>
      {renderHeader}
      <Column style={{ flex: 1 }}>
        <Label>Divisi</Label>
        <Label>RuangMeeting</Label>
        <Label>Tanggal Meeting</Label>
        <Label>Waktu Mulai Meeting</Label>
        <Label>Waktu Selesai Meeting</Label>
        <Label>Jumlah Peserta</Label>
      </Column>

      {renderFooter}
    </Column>
  );
};

export default BookingForm;
