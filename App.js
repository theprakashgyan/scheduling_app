// App.js
import React from 'react';
import { AuthProvider } from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';
import { AppointmentProvider } from './src/context/AppointmentContext';

export default function App() {
  return (
    <AuthProvider>
      <AppointmentProvider>
        <AppNavigator />
      </AppointmentProvider>
    </AuthProvider>
  );
}