import React, { useEffect, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as Notifications from 'expo-notifications';
import { Ionicons } from '@expo/vector-icons';
import { PostProvider } from './src/context/PostContext';

import HomeScreen from './src/screens/HomeScreen';
import MapScreen from './src/screens/MapScreen';
import CreateScreen from './src/screens/CreateScreen';
import ContactScreen from './src/screens/ContactScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const linking = {
  prefixes: ['namaapp://'],
  config: {
    screens: {
      Home: 'home',
      Map: 'map',
      Create: 'create',
      Contact: 'contact',
      Profile: 'profile',
    },
  },
};

// Konfigurasi bagaimana notifikasi ditampilkan
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true, // tampilkan banner
    shouldPlaySound: true, // bunyikan suara
    shouldSetBadge: true, // update badge di ikon app
  }),
});

export default function App() {
  const notifListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    // Notifikasi diterima saat app aktif (foreground)
    notifListener.current = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log('Notif diterima:', notification.request.content.title);
      }
    );

    // User tap notifikasi (foreground/background/killed)
    responseListener.current = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const data = response.notification.request.content.data;
        if (data?.screen) {
          console.log('Navigate to:', data.screen);
          // you would need a navigation ref here to navigate deep links globally
        }
      }
    );

    return () => {
      notifListener.current?.remove();
      responseListener.current?.remove();
    };
  }, []);

  return (
    <PostProvider>
      <NavigationContainer linking={linking}>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
              else if (route.name === 'Map') iconName = focused ? 'map' : 'map-outline';
              else if (route.name === 'Create') iconName = focused ? 'add-circle' : 'add-circle-outline';
              else if (route.name === 'Contact') iconName = focused ? 'people' : 'people-outline';
              else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: 'black',
            tabBarInactiveTintColor: '#ccc',
            tabBarStyle: { 
              backgroundColor: '#fff', 
              borderTopColor: '#000', 
              borderTopWidth: 1 
            },
            headerStyle: { 
              backgroundColor: '#000' 
            },
            headerTintColor: '#fff',
            headerTitleStyle: { 
              fontWeight: 'bold' 
            },
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Map" component={MapScreen} />
          <Tab.Screen name="Create" component={CreateScreen} />
          <Tab.Screen name="Contact" component={ContactScreen} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </PostProvider>
  );
}