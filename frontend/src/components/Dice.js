import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import Animated, { 
    useSharedValue, 
    useAnimatedStyle, 
    withRepeat, 
    withTiming, 
    withSequence,
    Easing,
    runOnJS
} from 'react-native-reanimated';
import { COLORS, GLASS } from '../constants/Theme';
import * as Haptics from 'expo-haptics';

const Dice = ({ value, onRoll, isMyTurn, disabled }) => {
    const [isRolling, setIsRolling] = useState(false);
    const rotation = useSharedValue(0);
    const scale = useSharedValue(1);

    const handlePress = () => {
        if (!isMyTurn || isRolling || disabled) return;
        
        // Start animation locally
        setIsRolling(true);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        
        rotation.value = withRepeat(
            withSequence(
                withTiming(15, { duration: 50, easing: Easing.linear }),
                withTiming(-15, { duration: 50, easing: Easing.linear })
            ),
            10,
            true,
            () => {
                rotation.value = 0;
                runOnJS(setIsRolling)(false);
                runOnJS(onRoll)();
            }
        );
    };

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { rotate: `${rotation.value}deg` },
                { scale: scale.value }
            ],
        };
    });

    const renderDots = (val) => {
        const dotPositions = {
            1: ['center'],
            2: ['top-right', 'bottom-left'],
            3: ['top-right', 'center', 'bottom-left'],
            4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
            5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
            6: ['top-left', 'top-right', 'center-left', 'center-right', 'bottom-left', 'bottom-right']
        };

        const positions = dotPositions[val] || [];
        
        return (
            <View style={styles.diceFace}>
                {positions.includes('top-left') && <View style={[styles.dot, styles.topLeft]} />}
                {positions.includes('top-right') && <View style={[styles.dot, styles.topRight]} />}
                {positions.includes('center-left') && <View style={[styles.dot, styles.centerLeft]} />}
                {positions.includes('center') && <View style={[styles.dot, styles.centerDot]} />}
                {positions.includes('center-right') && <View style={[styles.dot, styles.centerRight]} />}
                {positions.includes('bottom-left') && <View style={[styles.dot, styles.bottomLeft]} />}
                {positions.includes('bottom-right') && <View style={[styles.dot, styles.bottomRight]} />}
            </View>
        );
    };

    return (
        <TouchableOpacity 
            onPress={handlePress} 
            activeOpacity={0.8}
            disabled={!isMyTurn || isRolling || disabled}
        >
            <Animated.View style={[
                styles.diceContainer, 
                animatedStyle,
                isMyTurn && styles.activeDice,
                (!isMyTurn || disabled) && styles.disabledDice
            ]}>
                {renderDots(isRolling ? Math.floor(Math.random() * 6) + 1 : (value || 1))}
            </Animated.View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    diceContainer: {
        width: 80,
        height: 80,
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderRadius: 16,
        padding: 10,
        ...GLASS,
        borderColor: 'rgba(255,255,255,1)',
        borderWidth: 2,
        shadowColor: COLORS.primary,
        shadowOpacity: 0.4,
        shadowRadius: 15,
        elevation: 10,
    },
    activeDice: {
        borderColor: COLORS.primary,
        shadowOpacity: 0.8,
        shadowRadius: 25,
        backgroundColor: '#fff',
        shadowColor: COLORS.primary,
    },
    disabledDice: {
        opacity: 0.6,
        backgroundColor: '#f0f0f0',
    },
    diceFace: {
        flex: 1,
        position: 'relative',
    },
    dot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: COLORS.primary,
        position: 'absolute',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.5,
        shadowRadius: 3,
        elevation: 2,
    },
    topLeft: { top: 0, left: 0 },
    topRight: { top: 0, right: 0 },
    centerLeft: { top: '50%', left: 0, marginTop: -7 },
    centerDot: { top: '50%', left: '50%', marginTop: -7, marginLeft: -7 },
    centerRight: { top: '50%', right: 0, marginTop: -7 },
    bottomLeft: { bottom: 0, left: 0 },
    bottomRight: { bottom: 0, right: 0 },
});

export default Dice;
