import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView } from 'react-native';
import GlassView from '../components/GlassView';
import GlassButton from '../components/GlassButton';
import BackButton from '../components/BackButton';
import { COLORS, GRADIENTS } from '../constants/Theme';
import api from '../services/api';
import { LinearGradient } from 'expo-linear-gradient';

const SignupScreen = ({ navigation }) => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSignup = async () => {
        if (!username || !email || !password) return alert('Please fill all fields');
        setLoading(true);
        try {
            await api.post('/auth/register', { username, email, password });
            alert('Registration successful! Please login.');
            navigation.navigate('Login');
        } catch (err) {
            alert(err.response?.data?.message || 'Signup failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <LinearGradient colors={GRADIENTS.background} style={{ flex: 1 }}>
            <BackButton />
            <ScrollView contentContainerStyle={styles.container}>
                <GlassView style={styles.glassCard}>
                    <Text style={styles.title}>Create Account</Text>
                    <Text style={styles.subtitle}>Join the Ludo community!</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Username"
                        placeholderTextColor={COLORS.textSecondary}
                        value={username}
                        onChangeText={setUsername}
                    />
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
                        title={loading ? "Creating..." : "Sign Up"} 
                        onPress={handleSignup}
                        disabled={loading}
                        colors={GRADIENTS.loginButton}
                    />

                    <Text 
                        style={styles.footerText}
                        onPress={() => navigation.navigate('Login')}
                    >
                        Already have an account? <Text style={styles.link}>Login</Text>
                    </Text>
                </GlassView>
            </ScrollView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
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

export default SignupScreen;
