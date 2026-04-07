import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { SERVICE_PROVIDERS } from '../utils/mockData';
import ProviderCard from '../components/ProviderCard';
import { COLORS, SIZES } from '../constants/theme';

export default function HomeScreen({ navigation }) {

    // This function decides what happens when a card is clicked
    const handleProviderPress = (provider) => {
        // We will create the ProviderDetails screen next!
        console.log("Clicked on:", provider.name);
        navigation.navigate('ProviderDetails', { provider });
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={SERVICE_PROVIDERS}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                renderItem={({ item }) => (
                    <ProviderCard
                        provider={item}
                        onPress={() => handleProviderPress(item)}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    listContainer: {
        paddingVertical: SIZES.medium,
    },
});