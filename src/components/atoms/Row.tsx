import React from 'react';
import { View, Animated, StyleSheet, ViewProps } from 'react-native';

export interface IRowProps extends ViewProps {
  animated?: boolean;
}

const Row: React.FC<IRowProps> = props => {
  const { children, animated = false, style = {} } = props;

  const RowComponent = animated ? Animated.View : View;

  return (
    <RowComponent
      {...props}
      style={StyleSheet.flatten([{ flexDirection: 'row' }, style])}
    >
      {children}
    </RowComponent>
  );
};

export default Row;
