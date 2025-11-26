import {Slot} from 'expo-router';
import React from 'react'
import { Redirect } from 'expo-router';


const _layout = () => {
    const isAuthenticated = false; 

    if (!isAuthenticated) return <Redirect href="/sign-in" />;
  return (
    <Slot />
  );
}

export default _layout