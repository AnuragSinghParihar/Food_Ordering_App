import { View, Text } from 'react-native'
import React from 'react'
import { Button } from '@react-navigation/elements';
import { router } from 'expo-router';

const signUp = () => {
  return (
    <View>
      <Text>Sign Up</Text>
      <Button title="Sign Up"  onPress={() => router.push("/sign-up")} />
    </View>
  )
}

export default signUp;