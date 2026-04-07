import React, { useContext } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    Alert
} from 'react-native';
import { AppointmentContext } from '../context/AppointmentContext';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

export default function AppointmentsScreen() {
    const { appointments, cancelAppointment } = useContext(AppointmentContext);

    const handleCancel = (id) => {
        Alert.alert(
            "Cancel Appointment",
            "Are you sure you want to cancel this booking?",
            [
                { text: "No", style: "cancel" },
                { text: "Yes, Cancel", onPress: () => cancelAppointment(id), style: "destructive" }
            ]
        );
    };

    // Modern card for each booked appointment
    const renderAppointmentItem = ({ item }) => (
        <View style={styles.appointmentCard}>
            <View style={styles.cardHeader}>
                <View>
                    <Text style={styles.providerName}>{item.providerName}</Text>
                    <Text style={styles.categoryText}>{item.category}</Text>
                </View>
                <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>Upcoming</Text>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailsRow}>
                <View style={styles.infoItem}>
                    <Ionicons name="calendar-outline" size={16} color={COLORS.primary} />
                    <Text style={styles.infoText}>{item.date}</Text>
                </View>
                <View style={styles.infoItem}>
                    <Ionicons name="time-outline" size={16} color={COLORS.primary} />
                    <Text style={styles.infoText}>{item.time}</Text>
                </View>
            </View>

            <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => handleCancel(item.id)}
            >
                <Text style={styles.cancelButtonText}>Cancel Booking</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            {appointments.length > 0 ? (
                <FlatList
                    data={appointments}
                    keyExtractor={(item) => item.id}
                    renderItem={renderAppointmentItem}
                    contentContainerStyle={styles.listContent}
                />
            ) : (
                <View style={styles.emptyContainer}>
                    <Ionicons name="calendar-outline" size={80} color={COLORS.border} />
                    <Text style={styles.emptyText}>No upcoming appointments</Text>
                    <Text style={styles.emptySubText}>Your booked slots will appear here.</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    listContent: {
        padding: SIZES.medium,
    },
    appointmentCard: {
        backgroundColor: COLORS.card,
        borderRadius: SIZES.small,
        padding: SIZES.medium,
        marginBottom: SIZES.medium,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    providerName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    categoryText: {
        color: COLORS.textLight,
        fontSize: 14,
    },
    statusBadge: {
        backgroundColor: COLORS.primaryLight,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    statusText: {
        color: COLORS.primary,
        fontSize: 12,
        fontWeight: 'bold',
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: SIZES.medium,
    },
    detailsRow: {
        flexDirection: 'row',
        justifyContent: 'flex-start',
        marginBottom: SIZES.medium,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: SIZES.large,
    },
    infoText: {
        marginLeft: 6,
        color: COLORS.text,
        fontSize: 14,
    },
    cancelButton: {
        borderWidth: 1,
        borderColor: COLORS.danger,
        padding: 10,
        borderRadius: 6,
        alignItems: 'center',
    },
    cancelButtonText: {
        color: COLORS.danger,
        fontWeight: '600',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SIZES.xlarge,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
        marginTop: SIZES.medium,
    },
    emptySubText: {
        color: COLORS.textLight,
        textAlign: 'center',
        marginTop: 8,
    },
});