import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AppointmentContext = createContext();

export const AppointmentProvider = ({ children }) => {
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        loadAppointments();
    }, []);

    const loadAppointments = async () => {
        try {
            const stored = await AsyncStorage.getItem('@my_appointments');
            if (stored) setAppointments(JSON.parse(stored));
        } catch (e) {
            console.error("Failed to load appointments", e);
        }
    };

    const bookAppointment = async (appointment) => {
        const updated = [...appointments, appointment];
        setAppointments(updated);
        await AsyncStorage.setItem('@my_appointments', JSON.stringify(updated));
    };

    const cancelAppointment = async (id) => {
        const updated = appointments.filter(app => app.id !== id);
        setAppointments(updated);
        await AsyncStorage.setItem('@my_appointments', JSON.stringify(updated));
    };

    return (
        <AppointmentContext.Provider value={{ appointments, bookAppointment, cancelAppointment }}>
            {children}
        </AppointmentContext.Provider>
    );
};