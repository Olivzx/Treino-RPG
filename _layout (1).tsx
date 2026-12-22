import React from 'react';
import {Stack} from 'expo-router';
import {StatusBar} from 'expo-status-bar';
import * as Notifications from 'expo-notifications';
import {AppProvider,useApp} from '../context/AppContext';
Notifications.setNotificationHandler({handleNotification:async()=>({shouldShowBanner:true,shouldShowList:true,shouldPlaySound:true,shouldSetBadge:false})});
function Navigator(){const {data}=useApp();return <><StatusBar style={data.settings.dark?'light':'dark'}/><Stack initialRouteName="splash" screenOptions={{headerShown:false,animation:data.settings.animations?'slide_from_right':'none'}}><Stack.Screen name="splash"/><Stack.Screen name="(tabs)"/><Stack.Screen name="profile"/><Stack.Screen name="exercise/[id]"/></Stack></>;}
export default function Root(){return <AppProvider><Navigator/></AppProvider>;}
