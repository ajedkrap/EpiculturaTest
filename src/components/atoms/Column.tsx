import React from 'react'
import { View, Animated, ViewProps } from 'react-native'

const keys = 'column-view'

interface IColumnProps extends ViewProps {
  animated?: boolean
}

const Column: React.FC<IColumnProps> = (props) => {
  const { children, animated } = props
  const ColumnComponent = animated ? Animated.View : View

  return (
    <ColumnComponent {...props} >
      {children}
    </ColumnComponent>
  )
}

export default Column
