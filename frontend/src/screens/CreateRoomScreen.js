import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import GlassView from '../components/GlassView';
import GlassButton from '../components/GlassButton';
import BackButton from '../components/BackButton';
import { COLORS, GRADIENTS } from '../constants/Theme';
import api from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';

const CreateRoomScreen = ({ navigation }) => {
    const [loading, setLoading] = useState(false);

    const handleCreateRoom = async (maxPlayers) => {
        setLoading(true);
        try {
            const response = await api.post('/game/create-room', { maxPlayers });
            const userStr = await AsyncStorage.getItem('user');
            const user = JSON.parse(userStr);
            
            navigation.navigate('Game', { 
                roomCode: response.data.roomCode,
                user: user
            });
        } catch (err) {
            alert('Failed to create room');
        } finally {
            setLoading(false);
        }
    };

    return (
        <LinearGradient colors={GRADIENTS.background} style={styles.container}>
            <BackButton />
            <GlassView style={styles.card}>
                <Text style={styles.title}>Create New Game</Text>
                <Text style={styles.subtitle}>Select number of players</Text>

                <View style={styles.buttonRow}>
                    <GlassButton 
                        title="2 Players" 
                        onPress={() => handleCreateRoom(2)}
                        style={styles.roomButton}
                        colors={GRADIENTS.cardBlue}
                        disabled={loading}
                    />
                    <GlassButton 
                        title="4 Players" 
                        onPress={() => handleCreateRoom(4)}
                        style={styles.roomButton}
                        colors={GRADIENTS.cardOrange}
                        disabled={loading}
                    />
                </View>
            </GlassView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    card: {
        alignItems: 'center',
    },
    title: {
        color: COLORS.text,
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        color: COLORS.textSecondary,
        marginBottom: 30,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 20,
    },
    roomButton: {
        width: '48%',
    }
});

export default CreateRoomScreen;
