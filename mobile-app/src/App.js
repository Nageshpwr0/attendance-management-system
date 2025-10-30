import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import DailyAttendanceScreen from './screens/DailyAttendanceScreen';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen 
          name="DailyAttendance" 
          component={DailyAttendanceScreen} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;