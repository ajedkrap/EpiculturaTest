import React, { useCallback, useEffect, useMemo } from 'react';
import { View, Text } from 'react-native';

import styles from './Home.style';
import Column from '../components/atoms/Column';

interface IHomeForm {}

const Home: React.FC<IHomeForm> = () => {
  useEffect(() => {}, []);

  const renderHeader = useMemo(() => {
    return <Column></Column>;
  }, []);

  const renderList = useMemo(() => {
    return <Column></Column>;
  }, []);

  const renderFooter = useMemo(() => {
    return <Column></Column>;
  }, []);

  return (
    <Column style={styles.container}>
      {renderHeader}
      <Column style={{ flex: 1 }}>{renderList}</Column>
      {renderFooter}
    </Column>
  );
};

export default Home;
