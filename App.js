import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ScannerScreen from './screens/ScannerScreen';
import ProductResultScreen from './screens/ProductResultScreen';
import AllergiesScreen from './screens/AllergiesScreen';
import HistoryScreen from './screens/HistoryScreen';
import GuideScreen from './screens/GuideScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ScannerStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Scanner" 
        component={ScannerScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="ProductResult" 
        component={ProductResultScreen}
        options={{ 
          title: 'Résultat',
          headerStyle: { backgroundColor: '#4CAF50' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#4CAF50',
          tabBarInactiveTintColor: '#999',
          tabBarStyle: {
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
        }}
      >
        <Tab.Screen 
          name="ScannerTab" 
          component={ScannerStack}
          options={{
            headerShown: false,
            tabBarLabel: 'Scanner',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size, color }}>📷</Text>
            ),
          }}
        />
        <Tab.Screen 
          name="Allergies" 
          component={AllergiesScreen}
          options={{
            headerShown: false,
            tabBarLabel: 'Allergies',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size, color }}>🏥</Text>
            ),
          }}
        />
        <Tab.Screen 
          name="History" 
          component={HistoryScreen}
          options={{
            headerShown: false,
            tabBarLabel: 'Historique',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size, color }}>📋</Text>
            ),
          }}
        />
        <Tab.Screen 
          name="Guide" 
          component={GuideScreen}
          options={{
            headerShown: false,
            tabBarLabel: 'Guide',
            tabBarIcon: ({ color, size }) => (
              <Text style={{ fontSize: size, color }}>🚨</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
