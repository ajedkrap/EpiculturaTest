import React, { useEffect, useMemo, useState } from 'react';

import Column from '../components/atoms/Column';
import Label from '../components/atoms/Label';
import Button from '../components/atoms/Button';

import { MaterialDesignIcons as Icon } from '@react-native-vector-icons/material-design-icons';
import Row from '../components/atoms/Row';
import { TSchedule } from '../utils/Types';

import styles from './BookingForm.style';
import { s } from '../themes/Scale';
import Header from '../components/molecules/Header';
import Input from '../components/atoms/Input';
import RNDateTimePicker, {
  DateTimePickerAndroid,
} from '@react-native-community/datetimepicker';
import moment from 'moment';
import { Alert, Platform, TouchableOpacity } from 'react-native';
import { TAppParamList } from '../navigator/paramList';
import { StackNavigationProp } from '@react-navigation/stack';
import constans from '../utils/constans';
import { addSchedule } from '../actions/userAction';
import { useAppDispatch } from '../store';

interface IBoookingForm {
  navigation: StackNavigationProp<TAppParamList>;
}

const BookingForm: React.FC<IBoookingForm> = ({ navigation }) => {
  const dispatch = useAppDispatch();

  const [form, setForm] = useState<TSchedule>({
    waktu_mulai: '',
    waktu_selesai: '',
    nama_ruangan: '',
    tanggal: '',
    divisi: '',
    jumlah_peserta: '',
  });

  const [showDepartment, setShowDepartment] = useState(false);
  const [showMeetingRoom, setShowMeetingRoom] = useState(false);
  const [showDate, setShowDate] = useState(false);
  const [showStartTime, setShowStartTime] = useState(false);
  const [showEndTime, setShowEndTime] = useState(false);

  useEffect(() => {}, []);

  const onChangeForm = (text: string, field: keyof TSchedule) => {
    setForm(state => ({ ...state, [field]: text && text !== '' ? text : '' }));
  };

  const renderForm = useMemo(() => {
    return (
      <Column style={{ flex: 1, paddingHorizontal: s(16), paddingTop: s(12) }}>
        <TouchableOpacity onPress={() => setShowDepartment(!showDepartment)}>
          <Row style={styles.inputCont}>
            <Label color={form.divisi !== '' ? '#000000' : 'rgba(0,0,0,0.35)'}>
              {form.divisi === '' ? 'Divisi' : form.divisi}
            </Label>
            <Icon name="chevron-down" color={'#d9d9d9'} size={s(18)} />
          </Row>
        </TouchableOpacity>

        {showDepartment && (
          <Column>
            {constans.DEPARTMENT.map((val, idx) => (
              <TouchableOpacity
                onPress={() => {
                  setShowDepartment(false);
                  onChangeForm(val, 'divisi');
                }}
                key={val + idx}
              >
                <Label>{val}</Label>
              </TouchableOpacity>
            ))}
          </Column>
        )}

        <TouchableOpacity onPress={() => setShowMeetingRoom(!showMeetingRoom)}>
          <Row style={styles.inputCont}>
            <Label
              color={form.nama_ruangan !== '' ? '#000000' : 'rgba(0,0,0,0.35)'}
            >
              {form.nama_ruangan === '' ? 'Ruang Meeting' : form.nama_ruangan}
            </Label>
            <Icon name="chevron-down" color={'#d9d9d9'} size={s(18)} />
          </Row>
        </TouchableOpacity>

        {showMeetingRoom && (
          <Column>
            {constans.MEETING_ROOM.map((val, idx) => (
              <TouchableOpacity
                onPress={() => {
                  setShowMeetingRoom(false);
                  onChangeForm(val, 'nama_ruangan');
                }}
                key={val + idx}
              >
                <Label>{val}</Label>
              </TouchableOpacity>
            ))}
          </Column>
        )}
        <TouchableOpacity
          onPress={() => {
            if (Platform.OS === 'android') {
              DateTimePickerAndroid.open({
                value:
                  form.tanggal === ''
                    ? new Date()
                    : moment(form.tanggal, 'DD-MM-YYYY').toDate(),
                onChange: (_, date: Date | undefined) => {
                  setShowDate(false);
                  onChangeForm(moment(date).format('DD-MM-YYYY'), 'tanggal');
                },
                mode: 'date',
                is24Hour: true,
              });
            } else {
              setShowDate(!showDate);
            }
          }}
        >
          <Row style={styles.inputCont}>
            <Label color={form.tanggal !== '' ? '#000000' : 'rgba(0,0,0,0.35)'}>
              {form.tanggal === ''
                ? 'Tanggal Meeting'
                : moment(form.tanggal, 'DD-MM-YYYY').format('DD MMMM YYYY')}
            </Label>
            <Icon name="calendar" color={'#000000'} size={s(18)} />
          </Row>
        </TouchableOpacity>

        {Platform.OS === 'ios' && showDate && (
          <RNDateTimePicker
            mode="date"
            value={
              form.tanggal === ''
                ? new Date()
                : moment(form.tanggal, 'DD-MM-YYYY').toDate()
            }
            onChange={(_, date: Date | undefined) => {
              setShowDate(false);
              onChangeForm(moment(date).format('DD-MM-YYYY'), 'tanggal');
            }}
          />
        )}

        <TouchableOpacity
          onPress={() => {
            if (Platform.OS === 'android') {
              DateTimePickerAndroid.open({
                display: 'spinner',
                value:
                  form.waktu_mulai === ''
                    ? new Date()
                    : moment(form.waktu_mulai, 'HH:mm').toDate(),
                onChange: (_, date: Date | undefined) => {
                  setShowStartTime(false);
                  onChangeForm(moment(date).format('HH:mm'), 'waktu_mulai');
                },
                mode: 'time',
                is24Hour: true,
              });
            } else {
              setShowStartTime(!showStartTime);
            }
          }}
        >
          <Row style={styles.inputCont}>
            <Label
              color={form.waktu_mulai !== '' ? '#000000' : 'rgba(0,0,0,0.35)'}
            >
              {form.waktu_mulai === ''
                ? 'Waktu Mulai Meeting'
                : form.waktu_mulai}
            </Label>
            <Icon name="clock" color={'#000000'} size={s(18)} />
          </Row>
        </TouchableOpacity>

        {Platform.OS === 'ios' && showStartTime && (
          <RNDateTimePicker
            mode="time"
            is24Hour={true}
            value={
              form.waktu_mulai === ''
                ? new Date()
                : moment(form.waktu_mulai, 'HH:mm').toDate()
            }
            onChange={(_, date: Date | undefined) => {
              onChangeForm(moment(date).format('HH:mm'), 'waktu_mulai');
            }}
          />
        )}
        <TouchableOpacity
          onPress={() => {
            if (Platform.OS === 'android') {
              DateTimePickerAndroid.open({
                display: 'spinner',
                value:
                  form.waktu_selesai === ''
                    ? new Date()
                    : moment(form.waktu_selesai, 'HH:mm').toDate(),
                onChange: (_, date: Date | undefined) => {
                  onChangeForm(moment(date).format('HH:mm'), 'waktu_selesai');
                },
                mode: 'time',
                is24Hour: true,
              });
            } else {
              setShowStartTime(!showStartTime);
            }
          }}
        >
          <Row style={styles.inputCont}>
            <Label
              color={form.waktu_selesai !== '' ? '#000000' : 'rgba(0,0,0,0.35)'}
            >
              {form.waktu_selesai === ''
                ? 'Waktu Selesai Meeting'
                : form.waktu_selesai}
            </Label>
            <Icon name="clock" color={'#000000'} size={s(18)} />
          </Row>
        </TouchableOpacity>

        {Platform.OS === 'ios' && showEndTime && (
          <RNDateTimePicker
            mode="time"
            is24Hour={true}
            value={
              form.waktu_selesai === ''
                ? new Date()
                : moment(form.waktu_selesai, 'HH:mm').toDate()
            }
            onChange={(_, date: Date | undefined) => {
              setShowEndTime(false);
              onChangeForm(moment(date).format('HH:mm'), 'waktu_selesai');
            }}
          />
        )}
        <Row style={styles.inputCont}>
          <Input
            autoCapitalize="none"
            keyboardType="number-pad"
            value={form.jumlah_peserta}
            onChangeText={text => onChangeForm(text, 'jumlah_peserta')}
            placeholder="Jumlah Peserta"
            placeholderTextColor={'rgba(0,0,0,0.35)'}
          />
        </Row>
      </Column>
    );
  }, [
    form,

    showDepartment,
    showMeetingRoom,
    showDate,
    showStartTime,
    showEndTime,
  ]);

  const renderFooter = useMemo(() => {
    const onSubmitForm = () => {
      Alert.alert(
        'Submit Booking Sukses',
        'Meeting telah berhasil didaftarkan',
      );

      addSchedule(form, dispatch);

      navigation.reset({
        index: 1,
        routes: [{ name: 'Home' }, { name: 'BookingSchedule' }],
      });
    };

    const onPressSubmit = () => {
      if (
        form.divisi === '' ||
        form.nama_ruangan === '' ||
        form.tanggal === '' ||
        form.waktu_mulai === '' ||
        form.waktu_selesai === '' ||
        form.jumlah_peserta === ''
      ) {
        Alert.alert(
          'Submit Booking Gagal',
          'Form tidak lengkap coba cek kembali',
        );

        return;
      } else {
        onSubmitForm();
      }
    };

    return (
      <Column style={{ padding: s(16) }}>
        <Button
          onPress={onPressSubmit}
          style={styles.submitButton}
          text={'Submit'}
        />
      </Column>
    );
  }, [form, navigation, dispatch]);

  return (
    <Column style={styles.container}>
      <Header title="Booking Ruang Meeting" />
      {renderForm}
      {renderFooter}
    </Column>
  );
};

export default BookingForm;
