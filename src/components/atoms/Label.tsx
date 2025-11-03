import React from 'react'
import { Animated, Text, TextProps, ColorValue, StyleSheet } from 'react-native'
import Fonts, { TFontWeight } from '../../themes/Fonts'

export interface ILabelProps extends TextProps {
  weight?: TFontWeight
  size?: number
  underline?: boolean
  italic?: boolean
  animated?: boolean
  color?: ColorValue | string | any
  align?: 'left' | 'center' | 'right' | 'auto' | 'justify'
}

const Label: React.FC<ILabelProps> = (props) => {
  const {
    children,
    weight = 'regular',
    italic,
    color,
    animated,
    align = null,
    underline = false,
    size = null,
    ...labelProps
  } = props

  const LabelComponent = animated ? Animated.Text : Text

  return (
    <LabelComponent
      {...labelProps}
      style={StyleSheet.flatten([
        {
          color: color || "#000000",
          textAlign: align || undefined,
          textDecorationLine: underline ? 'underline' : 'none',
        },
        Fonts(weight, italic ? 'italic' : '', StyleSheet.flatten(labelProps?.style) ?? {}),
        {
          ...(size ? { fontSize: size } : {}),
        },
      ])}
    >
      {children}
    </LabelComponent>
  )
}

export default Label
