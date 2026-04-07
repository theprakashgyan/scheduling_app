import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

export default function ProviderCard({ provider, onPress }) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
            <Image source={{ uri: provider.image }} style={styles.image} />

            <View style={styles.infoContainer}>
                <Text style={styles.name}>{provider.name}</Text>
                <Text style={styles.category}>{provider.category}</Text>

                <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={16} color="#FBBF24" />
                    <Text style={styles.ratingText}>{provider.rating}</Text>
                </View>
            </View>

            <Ionicons name="chevron-forward" size={24} color={COLORS.textLight} />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.card,
        padding: SIZES.medium,
        marginHorizontal: SIZES.medium,
        marginBottom: SIZES.small,
        borderRadius: SIZES.small,
        // Add a soft shadow for modern UI
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2, // Shadow for Android
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 30, // Makes the image a perfect circle
        marginRight: SIZES.medium,
    },
    infoContainer: {
        flex: 1, // Takes up remaining space
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 2,
    },
    category: {
        fontSize: 14,
        color: COLORS.textLight,
        marginBottom: 4,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        fontSize: 14,
        color: COLORS.textLight,
        marginLeft: 4,
    },
});