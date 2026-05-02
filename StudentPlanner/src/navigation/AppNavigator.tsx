import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import CategoryScreen from '../screens/CategoryScreen';
import CategoryDetailScreen from '../screens/CategoryDetailScreen';
import DetailScreen from '../screens/DetailScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AnimationDemoScreen from '../screens/AnimationDemoScreen';

// Define the param list for TypeScript
export type RootStackParamList = {
  MainTabs: undefined;
  CategoryDetail: {
    categoryName: string;
    categoryColor: string;
    categoryIcon: string;
  };
  Detail: {
    task: any;
  };
  AnimationDemo: {
    tasks: any[];
  };
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Categories" component={CategoryScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MainTabs" component={TabNavigator} options={{ headerShown: false }} />
      <Stack.Screen 
        name="CategoryDetail" 
        component={CategoryDetailScreen} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="Detail" 
        component={DetailScreen} 
        options={{ 
          title: 'Task Details', 
          headerStyle: { backgroundColor: '#6366f1' }, 
          headerTintColor: '#fff' 
        }} 
      />
      <Stack.Screen 
        name="AnimationDemo" 
        component={AnimationDemoScreen} 
        options={{ 
          title: 'Animation Playground', 
          headerStyle: { backgroundColor: '#6366f1' }, 
          headerTintColor: '#fff' 
        }} 
      />
    </Stack.Navigator>
  );
}