import { Stack } from 'expo-router'
import React from 'react'
import './global.css'

const rootLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name='(tabs)'
        options={{headerShown:false}}
      />

    </Stack>
  )
}

export default rootLayout