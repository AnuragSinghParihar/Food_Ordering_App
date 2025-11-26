import { View, Text } from 'react-native'
import React from 'react'
import { Button } from '@react-navigation/elements';
import { router } from 'expo-router';


export default function signIn() {
  return (
    <View>
      <Text>signIn</Text>
      <Button title="Sign In"  onPress={() => router.push("/sign-up")} />
    </View>
  )
}

