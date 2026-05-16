import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import GlassView from '../components/GlassView';
import GlassButton from '../components/GlassButton';
import BackButton from '../components/BackButton';
import { COLORS, GRADIENTS } from '../constants/Theme';
import api from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';

const JoinRoomScreen = ({ navigation }) => {
    const [roomCode, setRoomCode] = useState('');
    const [loading, setLoading] = useState(false);

    const handleJoin = async () => {
        if (!roomCode) return alert('Enter room code');
        setLoading(true);
        try {
            const response = await api.post('/game/join-room', { roomCode: roomCode.toUpperCase() });
            const userStr = await AsyncStorage.getItem('user');
            const user = JSON.parse(userStr);

            navigation.navigate('Game', { 
                roomCode: response.data.roomCode,
                user: user
            });
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to join room');
        } finally {
            setLoading(false);
        }
    };

    return (
        <LinearGradient colors={GRADIENTS.background} style={styles.container}>
            <BackButton />
            <GlassView style={styles.card}>
                <Text style={styles.title}>Join Game</Text>
                <Text style={styles.subtitle}>Enter the 6-digit room code</Text>

                <TextInput
                    style={styles.input}
                    placeholder="E.G. AB1234"
                    placeholderTextColor={COLORS.textSecondary}
                    value={roomCode}
                    onChangeText={setRoomCode}
                    autoCapitalize="characters"
                    maxLength={6}
                />

                <GlassButton 
                    title={loading ? "Joining..." : "Join Now"} 
                    onPress={handleJoin}
                    style={styles.joinButton}
                    colors={GRADIENTS.roomJoin}
                    disabled={loading}
                />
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
    input: {
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        borderRadius: 15,
        padding: 16,
        color: COLORS.text,
        marginBottom: 20,
        width: '100%',
        textAlign: 'center',
        fontSize: 24,
        letterSpacing: 4,
        fontWeight: 'bold',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.8)',
    },
    joinButton: {
        width: '100%',
    }
});

export default JoinRoomScreen;
