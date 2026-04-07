import React, { useState, useContext } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { AppointmentContext } from '../context/AppointmentContext'; // Ensure this path is correct
import { COLORS, SIZES } from '../constants/theme';

export default function ProviderDetailsScreen({ route, navigation }) {
    const { provider } = route.params;
    const [selectedSlot, setSelectedSlot] = useState(null);
    const { appointments, bookAppointment } = useContext(AppointmentContext);

    // Check which slots for THIS provider are already in our appointments list
    const bookedSlotsForThisProvider = appointments
        .filter(app => app.providerId === provider.id)
        .map(app => app.time);

    const handleBook = () => {
        if (!selectedSlot) {
            Alert.alert("Wait!", "Please select a time slot first.");
            return;
        }

        // Double check logic: Prevent booking if already exists
        const isAlreadyBooked = appointments.some(
            app => app.providerId === provider.id && app.time === selectedSlot
        );

        if (isAlreadyBooked) {
            Alert.alert("Error", "This slot has already been booked!");
            return;
        }

        const newAppointment = {
            id: Date.now().toString(),
            providerId: provider.id,
            providerName: provider.name,
            category: provider.category,
            time: selectedSlot,
            date: 'Oct 24, 2026',
        };

        bookAppointment(newAppointment);

        Alert.alert("Success!", "Your appointment has been booked.", [
            { text: "OK", onPress: () => navigation.navigate('Main', { screen: 'Home' }) }
        ]);
    };

    return (
        <ScrollView style={styles.container}>
            <Image source={{ uri: provider.image }} style={styles.image} />

            <View style={styles.content}>
                <Text style={styles.name}>{provider.name}</Text>
                <Text style={styles.category}>{provider.category}</Text>

                <Text style={styles.sectionTitle}>About</Text>
                <Text style={styles.aboutText}>{provider.about}</Text>

                <Text style={styles.sectionTitle}>Available Slots</Text>
                <View style={styles.slotsContainer}>
                    {provider.availableSlots.map((slot) => {
                        const isBooked = bookedSlotsForThisProvider.includes(slot);

                        return (
                            <TouchableOpacity
                                key={slot}
                                disabled={isBooked} // Disable button if already booked
                                style={[
                                    styles.slotCard,
                                    selectedSlot === slot && styles.selectedSlotCard,
                                    isBooked && styles.bookedSlotCard // Add grey style if booked
                                ]}
                                onPress={() => setSelectedSlot(slot)}
                            >
                                <Text style={[
                                    styles.slotText,
                                    selectedSlot === slot && styles.selectedText,
                                    isBooked && styles.bookedText
                                ]}>
                                    {slot} {isBooked ? "(Booked)" : ""}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                <TouchableOpacity
                    style={[styles.bookButton, bookedSlotsForThisProvider.includes(selectedSlot) && { opacity: 0.5 }]}
                    onPress={handleBook}
                    disabled={bookedSlotsForThisProvider.includes(selectedSlot)}
                >
                    <Text style={styles.bookButtonText}>Confirm Booking</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    image: { width: '100%', height: 250 },
    content: { padding: SIZES.medium, borderTopLeftRadius: 20, borderTopRightRadius: 20, marginTop: -20, backgroundColor: COLORS.background },
    name: { fontSize: 24, fontWeight: 'bold', color: COLORS.text },
    category: { fontSize: 16, color: COLORS.textLight, marginBottom: SIZES.medium },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: SIZES.medium, marginBottom: SIZES.small },
    aboutText: { color: COLORS.textLight, lineHeight: 22 },
    slotsContainer: { flexDirection: 'row', flexWrap: 'wrap' },
    slotCard: { padding: 12, borderWidth: 1, borderColor: COLORS.border, borderRadius: 8, marginRight: 8, marginBottom: 8 },
    selectedSlotCard: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
    bookedSlotCard: { backgroundColor: '#E2E8F0', borderColor: '#CBD5E1' }, // Greyed out style
    slotText: { color: COLORS.text },
    selectedText: { color: '#fff', fontWeight: 'bold' },
    bookedText: { color: '#94A3B8', textDecorationLine: 'line-through' },
    bookButton: { backgroundColor: COLORS.primary, padding: SIZES.medium, borderRadius: 8, alignItems: 'center', marginTop: SIZES.large, marginBottom: SIZES.xlarge },
    bookButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});