import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import socketService from '../socket/socketService';
import GameBoard from '../components/GameBoard';
import GlassView from '../components/GlassView';
import BackButton from '../components/BackButton';
import { COLORS, GRADIENTS } from '../constants/Theme';
import Dice from '../components/Dice';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const GameBoardScreen = ({ route }) => {
    const { roomCode, user } = route.params;
    const navigation = useNavigation();
    const [gameState, setGameState] = useState(null);
    const [diceValue, setDiceValue] = useState(null);
    const [winners, setWinners] = useState([]);
    const [winnerModal, setWinnerModal] = useState(null);
    const [isRolling, setIsRolling] = useState(false);

    useEffect(() => {
        socketService.connect();
        socketService.emit('joinRoom', { roomCode, user });

        socketService.on('roomData', (data) => {
            setGameState(data);
            if (data.winners) setWinners(data.winners);
            // If server says a dice value is already rolled, disable local dice
            if (data.diceValue) setIsRolling(false);
        });

        socketService.on('gameStarted', (data) => {
            setGameState(data);
        });

        socketService.on('diceRolled', ({ roll, turn }) => {
            setDiceValue(roll);
            setIsRolling(false); // Stop local rolling state
        });

        socketService.on('pawnMoved', (data) => {
            setGameState(prev => ({ ...prev, pawnPositions: data.pawnPositions }));
        });

        socketService.on('playerWon', ({ userId, rank }) => {
            setWinners(prev => [...prev, userId]);
            if (userId === user.id) {
                setWinnerModal(rank);
            }
        });

        socketService.on('nextTurn', ({ turn }) => {
            setGameState(prev => ({ ...prev, turn, diceValue: null }));
            setDiceValue(null); // Reset local dice value
            setIsRolling(false);
        });

        return () => socketService.disconnect();
    }, []);

    const rollDice = () => {
        if (isRolling || !isMyTurn || diceValue) return;
        setIsRolling(true);
        socketService.emit('rollDice', roomCode);
    };

    const startGame = () => {
        socketService.emit('startGame', roomCode);
    };

    const isHost = gameState?.players?.[0]?.id === user.id;
    const canStart = gameState?.status === 'WAITING' && isHost;
    const isMyTurn = gameState?.players?.[gameState?.turn]?.id === user.id;

    // Dice is disabled if:
    // 1. Not my turn
    // 2. Already rolling
    // 3. Already have a dice value (waiting for move)
    const canRoll = isMyTurn && !isRolling && (diceValue === null || diceValue === undefined);

    const handlePawnPress = (pawnIndex) => {
        socketService.emit('movePawn', { roomCode, pawnIndex });
    };

    const handleExitGame = () => {
        Alert.alert(
            "Exit Game",
            "Are you sure you want to exit the game?",
            [
                { text: "Continue Playing", style: "cancel" },
                { text: "Exit Game", style: "destructive", onPress: () => navigation.goBack() }
            ],
            { cancelable: true }
        );
    };

    return (
        <LinearGradient colors={GRADIENTS.background} style={styles.container}>
            <BackButton onPress={handleExitGame} />
            <View style={styles.header}>
                <Text style={styles.roomText}>Room: {roomCode}</Text>
                {canStart && (
                    <TouchableOpacity style={styles.startButton} onPress={startGame}>
                        <LinearGradient colors={GRADIENTS.roomCreate} style={styles.startButtonInner}>
                            <Text style={styles.startText}>Start Game</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                )}
            </View>

            <View style={styles.boardContainer}>
                <GameBoard 
                    pawnPositions={gameState?.pawnPositions} 
                    players={gameState?.players} 
                    onPawnPress={handlePawnPress}
                    diceValue={diceValue}
                    currentTurn={gameState?.turn}
                    currentUserId={user.id}
                />
            </View>

            <View style={styles.controls}>
                {gameState?.status === 'IN_PROGRESS' ? (
                    <View style={styles.diceSection}>
                        <Dice 
                            value={diceValue} 
                            onRoll={rollDice} 
                            isMyTurn={isMyTurn}
                            disabled={!canRoll}
                        />
                        <View style={styles.turnIndicator}>
                            <Text style={[styles.turnText, { color: isMyTurn ? COLORS.success : COLORS.textSecondary }]}>
                                {isMyTurn 
                                    ? (diceValue ? "MOVE A PAWN" : "YOUR TURN - ROLL!") 
                                    : `${gameState?.players[gameState?.turn]?.username}'s Turn`}
                            </Text>
                        </View>
                    </View>
                ) : (
                    <GlassView style={styles.waitingCard}>
                        <Text style={styles.waitingText}>
                            {gameState?.status === 'WAITING' ? 'Waiting for players...' : 'Game Finished'}
                        </Text>
                    </GlassView>
                )}
                
                <View style={styles.playersInfo}>
                    {gameState?.players.map((p, i) => (
                        <View key={i} style={[
                            styles.playerTag, 
                            { backgroundColor: p.color },
                            gameState?.turn === i && styles.activePlayer,
                            winners.includes(p.id) && styles.winnerTag
                        ]}>
                            <Text style={styles.playerText}>{p.username} {winners.includes(p.id) ? `(#${winners.indexOf(p.id)+1})` : ''}</Text>
                        </View>
                    ))}
                </View>
            </View>

            {winnerModal && (
                <LinearGradient colors={['rgba(255, 255, 255, 0.9)', 'rgba(255, 255, 255, 0.95)', 'rgba(255, 255, 255, 1)']} style={styles.modalOverlay}>
                    <GlassView style={styles.modalContent}>
                        <Text style={styles.congrats}>🎉 YOU WIN! 🎉</Text>
                        <Text style={styles.rankText}>You finished #{winnerModal}!</Text>
                        <TouchableOpacity style={styles.closeBtn} onPress={() => setWinnerModal(null)}>
                            <LinearGradient colors={GRADIENTS.roomJoin} style={styles.closeBtnInner}>
                                <Text style={styles.closeBtnText}>Continue Watching</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </GlassView>
                </LinearGradient>
            )}
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50,
    },
    header: {
        padding: 20,
        alignItems: 'center',
    },
    roomText: {
        color: COLORS.text,
        fontSize: 18,
        fontWeight: 'bold',
    },
    boardContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 20,
    },
    controls: {
        flex: 1,
        padding: 20,
        justifyContent: 'flex-start',
    },
    diceSection: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        marginBottom: 20,
    },
    turnIndicator: {
        marginTop: 10,
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 20,
    },
    turnText: {
        fontSize: 14,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    diceText: {
        color: COLORS.text,
        fontSize: 32,
        fontWeight: 'bold',
        marginLeft: 20,
    },
    playersInfo: {
        flexDirection: 'row',
        justifyContent: 'center',
        flexWrap: 'wrap',
    },
    startButton: {
        marginTop: 10,
        overflow: 'hidden',
        borderRadius: 12,
    },
    startButtonInner: {
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    startText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
        textAlign: 'center',
    },
    waitingCard: {
        padding: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    waitingText: {
        color: COLORS.text,
        fontSize: 18,
        fontWeight: 'bold',
    },
    activePlayer: {
        borderWidth: 3,
        borderColor: '#fff',
        transform: [{ scale: 1.1 }],
    },
    winnerTag: {
        opacity: 0.7,
        borderWidth: 1,
        borderColor: COLORS.success,
    },
    modalOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    modalContent: {
        width: '85%',
        padding: 40,
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.8)',
        borderColor: COLORS.primary,
        borderWidth: 2,
        shadowColor: COLORS.primary,
        shadowRadius: 30,
        shadowOpacity: 0.5,
    },
    congrats: {
        color: COLORS.primary,
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    rankText: {
        color: COLORS.success,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 30,
    },
    closeBtn: {
        marginTop: 10,
        overflow: 'hidden',
        borderRadius: 12,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    closeBtnInner: {
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    closeBtnText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    playerTag: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        margin: 5,
    },
    playerText: {
        color: '#fff',
        fontWeight: 'bold',
    }
});

export default GameBoardScreen;
