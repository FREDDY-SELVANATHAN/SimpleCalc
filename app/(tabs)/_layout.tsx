import {Tabs} from 'expo-router';
import React from 'react';
import Calculator from '.';
export default function Layout(){
  return (
    <Tabs screenOptions={{headerShown:false}}>
      <Tabs.Screen name='index' options={{title:'Calculator'}}></Tabs.Screen>
    </Tabs>
  );
}