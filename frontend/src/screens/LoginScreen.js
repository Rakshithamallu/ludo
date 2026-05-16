import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ImageBackground } from 'react-native';
import GlassView from '../components/GlassView';
import GlassButton from '../components/GlassButton';
import { COLORS, GRADIENTS } from '../constants/Theme';
import api from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        setLoading(true);
        try {
            const response = await api.post('/auth/login', { email, password });
            await AsyncStorage.setItem('token', response.data.token);
            await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
            navigation.replace('Home');
        } catch (err) {
            alert(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <LinearGradient colors={GRADIENTS.background} style={styles.container}>
            <GlassView style={styles.glassCard}>
                <Text style={styles.title}>Ludo Multiplayer</Text>
                <Text style={styles.subtitle}>Welcome Back!</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor={COLORS.textSecondary}
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    placeholderTextColor={COLORS.textSecondary}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <GlassButton 
                    title={loading ? "Logging in..." : "Login"} 
                    onPress={handleLogin}
                    disabled={loading}
                    colors={GRADIENTS.loginButton}
                />

                <Text 
                    style={styles.footerText}
                    onPress={() => navigation.navigate('Signup')}
                >
                    Don't have an account? <Text style={styles.link}>Sign Up</Text>
                </Text>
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
    glassCard: {
        width: '100%',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.text,
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: 32,
    },
    input: {
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        borderRadius: 15,
        padding: 16,
        color: COLORS.text,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.8)',
    },
    footerText: {
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginTop: 20,
    },
    link: {
        color: COLORS.primary,
        fontWeight: 'bold',
    }
});

export default LoginScreen;
