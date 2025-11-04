import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, TouchableOpacity } from 'react-native';
import { MaterialDesignIcons as Icon } from '@react-native-vector-icons/material-design-icons';

import styles from './BookingSchedule.style';
import Column from '../components/atoms/Column';
import Label from '../components/atoms/Label';
import Header from '../components/molecules/Header';
import { useAppSelector } from '../store';
import { shallowEqual } from 'react-redux';
import Row from '../components/atoms/Row';
import RNDateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import { s } from '../themes/Scale';
import constans from '../utils/constans';
import MeetingCard from '../components/molecules/MeetingCard';

interface IBoookingSchedule {}

const BookingSchedule: React.FC<IBoookingSchedule> = () => {
  const { schedule } = useAppSelector(state => state.userReducer, shallowEqual);

  const [date, setDate] = useState<string | null>(null);
  const [room, setRoom] = useState<string | null>(null);

  const [showDate, setShowDate] = useState(false);
  const [showRoom, setShowRoom] = useState(false);

  const filteredSchedule = useMemo(() => {
    let tempSchedule = schedule;

    if (date) {
      tempSchedule = tempSchedule.filter(val => val.tanggal === date);
    }

    if (room) {
      tempSchedule = tempSchedule.filter(val => val.nama_ruangan === room);
    }

    return tempSchedule;
  }, [schedule, date, room]);

  useEffect(() => {}, []);

  const renderHeader = useMemo(() => {
    return (
      <Header title="Jadwal Ruang Meeting">
        <Column style={{ paddingVertical: s(12) }}>
          <TouchableOpacity onPress={() => setShowRoom(!showRoom)}>
            <Row style={styles.inputCont}>
              <Label color={room ? '#000000' : 'rgba(0,0,0,0.35)'}>
                {!room ? 'Ruang Meeting' : room}
              </Label>

              <Icon name="chevron-down" color={'#d9d9d9'} size={s(18)} />
            </Row>
          </TouchableOpacity>

          {showRoom && (
            <Column>
              {constans.MEETING_ROOM.map((val, idx) => (
                <TouchableOpacity
                  onPress={() => {
                    setShowRoom(false);
                    setRoom(val);
                  }}
                  key={val + idx}
                >
                  <Label>{val}</Label>
                </TouchableOpacity>
              ))}
            </Column>
          )}
        </Column>
        <TouchableOpacity onPress={() => setShowDate(!showDate)}>
          <Row style={styles.inputCont}>
            <Label color={date ? '#000000' : 'rgba(0,0,0,0.35)'}>
              {!date
                ? 'Tanggal Meeting'
                : moment(date, 'DD-MM-YYYY').format('DD MMMM YYYY')}
            </Label>
            <Icon name="calendar" color={'#000000'} size={s(18)} />
          </Row>
        </TouchableOpacity>

        {showDate && (
          <RNDateTimePicker
            mode="date"
            value={!date ? new Date() : moment(date, 'DD-MM-YYYY').toDate()}
            onChange={(_, newDate: Date | undefined) => {
              setShowDate(false);
              setDate(moment(newDate).format('DD-MM-YYYY'));
            }}
          />
        )}
      </Header>
    );
  }, [date, showDate, room, showRoom]);

  const renderList = useMemo(() => {
    return (
      <FlatList
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: s(16) }}
        data={filteredSchedule}
        ItemSeparatorComponent={() => <Column style={{ height: s(18) }} />}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => <MeetingCard {...item} />}
      />
    );
  }, [filteredSchedule]);

  return (
    <Column style={styles.container}>
      {renderHeader}
      {renderList}
      {/* {renderFooter} */}
    </Column>
  );
};

export default BookingSchedule;
