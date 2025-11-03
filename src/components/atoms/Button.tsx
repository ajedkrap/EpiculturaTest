import React from 'react';
import {
  TouchableOpacity,
  ActivityIndicator,
  TouchableOpacityProps,
  ViewStyle,
  ColorValue,
  TextStyle,
  StyleProp,
  ActivityIndicatorProps,
} from 'react-native';

import Label from './Label';

import { s } from '../../themes/Scale';

import styles, { TButtonSize } from './Button.style';

type TBadge = {
  value: string | number | null;
  color?: ColorValue;
  backgroundColor?: ColorValue;
  style?: StyleProp<ViewStyle>;
};

type TIcon = {
  name: string;
  size?: number;
  color?: ColorValue;
  style?: StyleProp<ViewStyle>;
};

export interface IButtonProps extends TouchableOpacityProps {
  style?: StyleProp<ViewStyle>;
  text?: string;
  size?: TButtonSize;
  loading?: boolean;
  loadingProps?: ActivityIndicatorProps;
  leftIcon?: TIcon;
  rightIcon?: TIcon;
  textStyle?: StyleProp<TextStyle>;
  leftBadge?: TBadge;
  rightBadge?: TBadge;
}

const Button: React.FC<IButtonProps> = (props) => {
  const { text = '', loading, textStyle = {}, ...otherProps } = props;

  return (
    <TouchableOpacity style={[styles.container]} {...otherProps}>
      {loading ? (
        <ActivityIndicator size="small" />
      ) : (
        <>
          <Label style={[{ lineHeight: s(27), fontSize: s(24) }, textStyle]}>
            {text}
          </Label>
        </>
      )}
    </TouchableOpacity>
  );
};

export default Button;
