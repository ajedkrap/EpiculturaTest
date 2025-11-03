import React, {useEffect, useMemo} from 'react';
import {View, Text} from 'react-native';

import styles from './BookingSchedule.style';
import Column from '../components/atoms/Column';
import Label from '../components/atoms/Label';

interface IBoookingForm {
  
}


const BookingSchedule = () => {
  useEffect(() => {}, []);

  const renderHeader = useMemo(() => {
    return (<Column></Column>)
  }, [])

  return (
    <Column style={styles.container}>
      {renderHeader}
      <Label>BookingSchedule</Label>
      {/* {renderFooter} */}
    </Column>
  );
};

export default BookingSchedule;
