import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import GlassView from '../components/GlassView';
import BackButton from '../components/BackButton';
import { COLORS, GRADIENTS } from '../constants/Theme';
import { LinearGradient } from 'expo-linear-gradient';

const LobbyScreen = () => {
    return (
        <LinearGradient colors={GRADIENTS.background} style={styles.container}>
            <BackButton />
            <GlassView>
                <Text style={styles.text}>Waiting for players...</Text>
            </GlassView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: COLORS.text,
        fontSize: 18,
    }
});

export default LobbyScreen;
