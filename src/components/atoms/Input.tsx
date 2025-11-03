import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import { StyleSheet, TextInput, TextInputProps } from 'react-native'
// import constans from '@k3i/utils/constans'
// import testProps from '@k3i/utils/testProps'

const keys = 'input'

export interface IInputProps extends TextInputProps {}
export interface IInputHandler {
  focus: () => void
  blur: () => void
  clear: () => void
}

const Input = forwardRef<IInputHandler, IInputProps>((props, ref) => {
  const inputRef = useRef<TextInput>(null)

  useImperativeHandle(
    ref,
    () => ({
      focus: () => {
        if (inputRef?.current) {
          inputRef?.current?.focus()
        }
      },
      blur: () => {
        if (inputRef?.current) {
          inputRef?.current?.blur()
        }
      },
      clear: () => {
        if (inputRef?.current) {
          inputRef?.current?.clear()
        }
      },
    }),
    []
  )

  return (
    <TextInput
      ref={inputRef}
      {...props}
      // {...testProps(`${keys}-${props?.testID}`)}
      style={StyleSheet.flatten([{ fontFamily: 'Lato_Regular' }, props?.style])}
    />
  )
})

export default Input
