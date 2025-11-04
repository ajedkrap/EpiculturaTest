import React, { useEffect, useMemo, useState } from 'react';

import moment from 'moment';

import styles from './Home.style';
import Column from '../components/atoms/Column';
import Label from '../components/atoms/Label';
import { useAppDispatch, useAppSelector } from '../store';
import { TSchedule } from '../utils/Types';
import Row from '../components/atoms/Row';
import { getSchedule } from '../actions/userAction';
import { shallowEqual } from 'react-redux';
import { s } from '../themes/Scale';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { MaterialDesignIcons as Icon } from '@react-native-vector-icons/material-design-icons';
import MeetingCard from '../components/molecules/MeetingCard';
import { StackNavigationProp } from '@react-navigation/stack';
import { TAppParamList } from '../navigator/paramList';
import { logout } from '../actions/authAction';

interface IHomeProps {
  navigation: StackNavigationProp<TAppParamList>;
}

const Home: React.FC<IHomeProps> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const { schedule } = useAppSelector(state => state.userReducer, shallowEqual);

  const [getScheduleLoading, setScheduleLoading] = useState(false);
  const [scheduleFromApi, setScheduleFromApi] = useState<TSchedule[]>([]);

  const allSchedule = useMemo(() => {
    return [...scheduleFromApi, ...schedule.filter((val) => val.tanggal === moment().format('DD-MM-YYYY'))]
  }, [schedule, scheduleFromApi])

  const profile = useMemo(
    () => ({
      name: 'Yosi',
      occupation: 'Web Developer',
    }),
    [],
  );

  useEffect(() => {
    getScheduleFromApi();
  }, []);

  const getScheduleFromApi = async () => {
    setScheduleLoading(true);

    try {
      const response = await getSchedule();

      setScheduleFromApi(response);
    } catch {
    } finally {
      setScheduleLoading(false);
    }
  };

  const renderHeader = useMemo(() => {
    const onLogout = async () => {
      await logout(dispatch);
      navigation.reset({ routes: [{ name: 'AuthStack' }] });
    };

    const onPressLogout = () => {
      Alert.alert('Logout', 'Anda yakin ingin logout?', [
        { text: 'Tidak', style: 'cancel' },
        { text: 'Ya', style: 'destructive', onPress: onLogout },
      ]);
    };

    return (
      <Column style={{ paddingHorizontal: s(24) }}>
        <Row style={{ alignItems: 'center' }}>
          <Column style={styles.avatar}>
            <Label color={'#FFFFFF'} size={s(58)} style={styles.avatarName}>
              {profile.name.charAt(0)}
            </Label>
          </Column>
          <Column style={{ marginLeft: s(16), flexGrow: 1 }}>
            <Label size={s(24)} weight="bold">
              Yosi
            </Label>
            <Label size={s(10)} style={{ marginTop: s(4) }}>
              Web Developer
            </Label>
          </Column>
          <Icon
            name="logout"
            size={s(36)}
            color={'#d00'}
            onPress={onPressLogout}
          />
        </Row>
      </Column>
    );
  }, [profile, navigation, dispatch]);

  const renderList = useMemo(() => {
    if (getScheduleLoading) {
      return (
        <Column
          style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
        >
          <ActivityIndicator size={'large'} />
        </Column>
      );
    }

    return (
      <Column style={{ flex: 1, paddingHorizontal: s(24), marginTop: s(16) }}>
        <Label style={{ marginBottom: s(8) }} size={s(13)} weight="bold">
          Jadwal Ruang Meeting Hari ini
        </Label>
        <FlatList
          ItemSeparatorComponent={() => <Column style={{ height: s(18) }} />}
          data={allSchedule}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => <MeetingCard {...item} />}
        />
      </Column>
    );
  }, [allSchedule, getScheduleLoading]);

  const renderFooter = useMemo(() => {
    return (
      <Column style={{ backgroundColor: '#d9d9d9', paddingVertical: s(24) }}>
        <Row style={{ alignItems: 'center', justifyContent: 'space-around' }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('BookingSchedule')}
          >
            <Row style={{ alignItems: 'center', maxWidth: s(118) }}>
              <Icon name="clipboard-list-outline" size={s(38)} />
              <Label style={{ marginLeft: s(4) }}>
                {'Jadwal\nRuang Meeting'}
              </Label>
            </Row>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('BookingForm')}>
            <Row style={{ alignItems: 'center', maxWidth: s(118) }}>
              <Icon name="file-edit-outline" size={s(38)} />
              <Label style={{ marginLeft: s(4) }}>
                {'Booking\nRuang Meeting'}
              </Label>
            </Row>
          </TouchableOpacity>
        </Row>
      </Column>
    );
  }, [navigation]);

  return (
    <Column style={styles.container}>
      {renderHeader}
      <Column style={{ flex: 1 }}>{renderList}</Column>
      {renderFooter}
    </Column>
  );
};

export default Home;
