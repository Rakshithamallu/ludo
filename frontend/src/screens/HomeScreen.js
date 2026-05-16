import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import GlassView from '../components/GlassView';
import GlassButton from '../components/GlassButton';
import { COLORS, GRADIENTS } from '../constants/Theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Trophy, Wallet, Settings, Play } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const HomeScreen = ({ navigation }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const loadUser = async () => {
            const userData = await AsyncStorage.getItem('user');
            if (userData) setUser(JSON.parse(userData));
        };
        loadUser();
    }, []);

    return (
        <LinearGradient colors={GRADIENTS.background} style={styles.container}>
            <ScrollView style={{ flex: 1 }}>
                <View style={styles.header}>
                    <GlassView style={styles.profileCard}>
                        <User color={COLORS.primary} size={32} />
                        <View style={styles.profileInfo}>
                            <Text style={styles.username}>{user?.username || 'Guest'}</Text>
                            <View style={styles.statsRow}>
                                <Wallet size={16} color={COLORS.warning} />
                                <Text style={styles.statText}>{user?.coins || 1000}</Text>
                                <Trophy size={16} color={COLORS.success} style={{ marginLeft: 12 }} />
                                <Text style={styles.statText}>{user?.wins || 0}</Text>
                            </View>
                        </View>
                    </GlassView>
                </View>

                <View style={styles.menuGrid}>
                    <GlassButton 
                        title="2 Players" 
                        onPress={() => navigation.navigate('CreateRoom')}
                        style={styles.menuButton}
                        colors={GRADIENTS.cardBlue}
                    />
                    <GlassButton 
                        title="3 Players" 
                        onPress={() => {}}
                        style={styles.menuButton}
                        colors={GRADIENTS.cardGreen}
                    />
                    <GlassButton 
                        title="4 Players" 
                        onPress={() => {}}
                        style={styles.menuButton}
                        colors={GRADIENTS.cardOrange}
                    />
                    <GlassButton 
                        title="Play vs AI" 
                        onPress={() => {}}
                        style={styles.menuButton}
                        colors={GRADIENTS.cardPurple}
                    />
                </View>
                
                <View style={styles.joinRow}>
                    <GlassButton 
                        title="Join Room" 
                        onPress={() => navigation.navigate('JoinRoom')}
                        style={{ width: '100%' }}
                        colors={GRADIENTS.roomJoin}
                    />
                </View>

                <GlassView style={styles.dailyRewardCard}>
                    <Text style={styles.cardTitle}>Daily Reward</Text>
                    <Text style={styles.cardSubtitle}>Collect your 100 coins today!</Text>
                    <GlassButton title="Collect" onPress={() => {}} style={styles.collectButton} colors={GRADIENTS.roomCreate} />
                </GlassView>
            </ScrollView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 20,
        paddingTop: 60,
    },
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    profileInfo: {
        marginLeft: 16,
    },
    username: {
        color: COLORS.text,
        fontSize: 20,
        fontWeight: 'bold',
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    statText: {
        color: COLORS.textSecondary,
        marginLeft: 4,
        fontSize: 14,
    },
    menuGrid: {
        padding: 20,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    menuButton: {
        width: '48%',
        marginBottom: 16,
        height: 120,
    },
    joinRow: {
        paddingHorizontal: 20,
        marginBottom: 10,
    },
    dailyRewardCard: {
        margin: 20,
        alignItems: 'center',
    },
    cardTitle: {
        color: COLORS.text,
        fontSize: 18,
        fontWeight: 'bold',
    },
    cardSubtitle: {
        color: COLORS.textSecondary,
        marginVertical: 8,
    },
    collectButton: {
        marginTop: 10,
        width: '100%',
    }
});

export default HomeScreen;
